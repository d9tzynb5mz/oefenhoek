"use strict";
{
// ═════════════════════════ Contenu ═════════════════════════
const LESSONS = window.LESSONS || [];
const GROUPS = [
  { id: "Livre", label: "Le livre", sub: "Zo gezegd 2.2 — chapitres vus en classe" },
  { id: "Cours", label: "Notes de cours", sub: "Le vocabulaire travaillé en classe" },
  { id: "Grammaire", label: "Grammaire", sub: "Règles, ordre des mots, verbes irréguliers" },
  { id: "Pièges", label: "Pièges", sub: "Les erreurs typiques, pour ne plus tomber dedans" }
];
const groupOf = l => l.groupe || "Livre";
const PIEGES = "pieges", VERBES = "gram-verbes";

// ═════════════════════════ État & sauvegarde ═════════════════════════
const LS_KEY = "nl-revisions-v1";
const readLocal = () => { try { return JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch { return null; } };
const state = readLocal() || {};
state.srs ??= {};            // clé d'élément -> { box, due, lapses, last }
state.history ??= [];        // { date, ok, total }
state.newLog ??= {};         // date -> nouveautés introduites
state.newPerDay ??= 20;         // plus utilisé depuis le 13 décembre (la séance mêle elle-même questions jamais posées et à revoir)
state.goal ??= 20;           // réponses par jour pour arroser la plante
state.xp ??= 0;
state.mode ??= "sun";        // sun (lever / coucher du soleil) | auto (comme l'appareil) | light | dark
// Déc. 2026 : le soleil devient le réglage pour tout le monde, une fois (avant, la lune / le soleil en haut fixait le mode pour toujours)
if (!state.modeSun) { state.mode = "sun"; state.modeSun = 1; }
state.seenLessons ??= state.seen || []; delete state.seen;
state.selected ??= [];
state.feest ??= { n: 0, voor: "", tijd: "" };   // la fête du jour de cours : combien de fois (pour l'ordre des messages), et le dernier jour vu avant / pendant le cours
state.les ??= {};            // jeudi -> présent au cours (true / false)
state.exams ??= {};          // date -> score à l'examen du watertoren
state.teksten ??= {};        // Het examen : texte lu ou écouté -> { ok, n, t } (son dernier résultat)
state.schrijf ??= {};        // Het examen, Schrijven : sujet -> { t, n, tekst } (le dernier texte écrit)
state.gifts ??= [];          // « jour|plante » : engrais donnés
state.pots ??= [];           // les tulipes rempotées (Mijn tuin)
state.seeds ??= [];          // les graines de couleur en réserve
state.quests ??= [];         // les demandes des tulipes de la maison, faites : { p, d, kind, r }
state.later ??= {};          // plante -> jour où le rempotage a été remis à plus tard
state.updated ??= 0;
delete state.quizFilter;
function addNewLessons() {
  for (const l of LESSONS) if (!state.seenLessons.includes(l.id)) { state.seenLessons.push(l.id); state.selected.push(l.id); }
  state.selected = state.selected.filter(id => LESSONS.some(l => l.id === id));
}
addNewLessons();

// Synchronisation avec le compte Claude (une copie par personne), sinon ce navigateur uniquement
let cloud = null, syncState = "local", flushing = false, flushTimer = 0;
const dirty = new Set();
const PROFILE = ["teksten", "schrijf", "selected", "seenLessons", "history", "newLog", "newPerDay", "goal", "xp", "mode", "updated", "plants", "since", "les", "exams", "gifts", "engSeen", "itemCount", "counts", "news", "pots", "seeds", "quests", "later", "seedN", "seedEver"];
const lessonOfKey = k => k.split(":")[1];
function docData(name) {
  if (name === "profil") {
    const o = { _id: name };
    for (const f of PROFILE) o[f] = state[f];
    o.history = state.history.slice(-200);
    return o;
  }
  const lid = name.slice(4);
  return { _id: name, items: Object.entries(state.srs).filter(([k]) => lessonOfKey(k) === lid).map(([k, s]) => [k, s.box, s.due, s.lapses || 0, s.last || 0]) };
}
function save(...names) {
  state.updated = Math.max(Date.now(), (state.updated || 0) + 1);   // toujours croissant : deux sauvegardes dans la même milliseconde restent distinctes
  try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
  if (!cloud) return;
  names.forEach(n => dirty.add(n));
  clearTimeout(flushTimer); flushTimer = setTimeout(flush, 700);
}
async function flush() {
  if (flushing || !cloud) return;
  flushing = true;
  let current = null;
  try {
    while (dirty.size) {
      current = dirty.values().next().value; dirty.delete(current);
      await cloud.db.doc(cloud.base + "/" + current).set(docData(current));
      current = null;
    }
    setSync("cloud");
  } catch {
    if (current) dirty.add(current);
    setSync("error");
    setTimeout(flush, 30000);
  } finally { flushing = false; }
}
function mergeDoc(d, localUpdated) {
  if (!d || !d._id) return;
  if (d._id === "profil") {
    state.xp = Math.max(state.xp, d.xp || 0);
    for (const h of d.history || []) {
      const m = state.history.find(x => x.date === h.date);
      if (!m) state.history.push({ date: h.date, ok: h.ok, total: h.total, goal: h.goal });
      else if (h.total > m.total) { m.ok = h.ok; m.total = h.total; m.goal ??= h.goal; }
    }
    state.history.sort((a, b) => a.date < b.date ? -1 : 1);
    for (const [k, v] of Object.entries(d.newLog || {})) state.newLog[k] = Math.max(state.newLog[k] || 0, v);
    for (const [k, v] of Object.entries(d.les || {})) state.les[k] ??= v;
    for (const [k, v] of Object.entries(d.exams || {})) state.exams[k] = Math.max(state.exams[k] ?? 0, v);
    if ((d.gifts || []).length > state.gifts.length) state.gifts = d.gifts;
    if ((d.updated || 0) > localUpdated)
      for (const f of ["teksten", "schrijf", "selected", "seenLessons", "newPerDay", "goal", "mode", "plants", "since", "engSeen", "itemCount", "counts", "news", "pots", "seeds", "quests", "later", "seedN", "seedEver"]) if (d[f] !== undefined) state[f] = d[f];
  } else if (d._id.startsWith("srs-")) {
    for (const [k, box, due, lapses, last] of d.items || []) {
      const s = state.srs[k];
      if (!s || (last || 0) > (s.last || 0)) state.srs[k] = { box, due, lapses, last };
    }
  }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);
const inClaude = !!(window.claude && typeof window.claude.use === "function");
async function connect() {
  if (!inClaude) return setSync("local");
  try {
    const [db, user] = await Promise.all([window.claude.use("db"), window.claude.use("user")]);
    if (!db || !user) return setSync("local");
    const uid = await user.id();
    if (!uid) return setSync("local");
    const base = "data/users/" + uid;
    let snap = await withTimeout(db.collection(base).get(), 10000);
    if (snap.metadata?.fromCache && !snap.docs.length) {
      await sleep(3000);
      snap = await withTimeout(db.collection(base).get(), 10000);
      if (snap.metadata?.fromCache && !snap.docs.length) return setSync("local");
    }
    const remote = {};
    for (const ds of snap.docs) { const d = ds.data(); const id = d?._id || ds.id; if (id) remote[id] = d; }
    const localUpdated = state.updated;
    Object.values(remote).forEach(d => mergeDoc(d, localUpdated));
    addNewLessons(); lifeMemo = null; initPlant();
    cloud = { db, base };
    const names = new Set(["profil", ...Object.keys(remote), ...new Set(Object.keys(state.srs).map(k => "srs-" + lessonOfKey(k)))]);
    for (const n of names) if (JSON.stringify(docData(n)) !== JSON.stringify(remote[n] ?? null)) dirty.add(n);
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch {}
    setSync("cloud");
    flush();
    applyMode();
    if (!inSession) render();
  } catch { setSync("local"); }
}
function setSync(s) {
  syncState = s;
  const el = document.getElementById("sync");
  if (el) el.outerHTML = syncHTML();
}
const syncHTML = () => ({
  cloud: `<span class="sync cloud" id="sync"><i></i>Progression enregistrée sur ton compte Claude</span>`,
  error: `<span class="sync error" id="sync"><i></i>Synchronisation en pause, nouvel essai bientôt</span>`,
  local: `<span class="sync" id="sync"><i></i>Progression enregistrée dans ce navigateur</span>`
}[syncState]);

// ═════════════════════════ Éléments & répétition espacée ═════════════════════════
const DAY = 86400000;
const INTERVALS = [0, 1, 3, 7, 14, 30, 60];
const MASTERED = 4;
const dayKey = (t = nu()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const startOfToday = () => new Date(new Date().toDateString()).getTime();

function items(lessonIds = state.selected) {
  const out = [];
  for (const l of LESSONS.filter(l => lessonIds.includes(l.id))) {
    (l.vocab || []).forEach(v => out.push({ kind: "vocab", key: `v:${l.id}:${v.nl}`, lesson: l, ...v }));
    (l.phrases || []).forEach(p => out.push({ kind: "phrase", key: `p:${l.id}:${p.nl}`, lesson: l, ...p }));
    (l.trous || []).forEach(t => out.push({ kind: "trou", key: `t:${l.id}:${t.phrase}`, lesson: l, ...t }));
    (l.qcm || []).forEach(q => out.push({ kind: "qcm", key: `q:${l.id}:${q.question}`, lesson: l, ...q }));
    (l.verbes || []).forEach(v => out.push({ kind: "verbe", key: `vb:${l.id}:${v.inf}`, lesson: l, ...v }));
  }
  return out;
}
const srsOf = it => state.srs[it.key];
const isNew = it => !srsOf(it);
const isDue = it => !!srsOf(it) && srsOf(it).due <= Date.now();
const isMastered = it => (srsOf(it)?.box || 0) >= MASTERED;
const isWeak = it => { const s = srsOf(it); return !!s && (s.lapses >= 2 || (s.box <= 1 && s.lapses >= 1)); };
const newToday = () => state.newLog[dayKey()] || 0;
const todayH = () => state.history.find(h => h.date === dayKey()) || { ok: 0, total: 0 };

// XP et niveaux : chaque niveau demande 50 XP de plus que le précédent
function levelOf(xp) {
  let lvl = 1, need = 100, floor = 0;
  while (xp >= floor + need) { floor += need; lvl++; need += 50; }
  return { lvl, into: xp - floor, need };
}

function grade(it, result) {
  const first = !state.srs[it.key];
  const s = state.srs[it.key] || { box: 0, lapses: 0 };
  // Tout a déjà été vu en cours : réussie dès la première fois, elle est connue et revient dans 3 jours
  if (result === true) s.box = first ? 2 : Math.min(s.box + 1, INTERVALS.length - 1);
  else if (result === false) { s.box = Math.max(0, s.box - 2); s.lapses = (s.lapses || 0) + 1; }
  s.due = startOfToday() + Math.max(1, INTERVALS[s.box]) * DAY;   // ratée : reprise dans la séance, puis demain (pas dans la séance d'après)
  s.last = Date.now();
  state.srs[it.key] = s;
  if (first) state.newLog[dayKey()] = newToday() + 1;
  let h = state.history.find(h => h.date === dayKey());
  if (!h) state.history.push(h = { date: dayKey(), ok: 0, total: 0, goal: state.goal });
  h.total++; if (result === true) h.ok++;
  save("profil", "srs-" + it.lesson.id);
}

// ═════════════════════════ Utilitaires ═════════════════════════
const $app = document.getElementById("app");
// Pendant une séance, la barre du bas se cache. Le style le fait avec :has(), que les vieux iPhone (avant iOS 15.4) ne connaissent pas :
// on pose donc aussi une classe sur <body> dès qu'une séance est à l'écran.
new MutationObserver(() => { document.body.classList.toggle("in-sess", !!$app.querySelector(".sess-top:not(.done-top)")); syncBack(); }).observe($app, { childList: true });
const root = document.documentElement;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[.,!?;:¿¡"'’«»()]/g, "").replace(/\s+/g, " ").trim();
const withArt = v => v.article ? `${v.article} ${v.nl}` : v.nl;
// Le français d'une question, sans les notes des leçons : une parenthèse avec « = », « ≠ » ou « : »
// (« record (een record breken = battre un record) »), ou une suite « ; … = … » (« verser ; het giet = il pleut à verse »).
// La note complète s'affiche après la réponse. Les petites précisions en français restent : « talon (de chaussure) ».
// Les nationalités : « un Belge · une Belge : een Belgische · adj. Belgisch » → « un Belge » (le reste après « · » est une note).
const frQ = fr => String(fr || "").replace(/\s+·\s.*$/, "").replace(/\s*\([^()]*[=≠:][^()]*\)/g, "").replace(/\s*;[^;]*[=≠][^;]*/g, "").replace(/\s+/g, " ").trim();
const withNote = (nl, it) => frQ(it.fr) !== it.fr ? `${nl} = ${it.fr}` : nl;   // après la réponse : le mot, et la note s'il y en a une
const auxWord = a => a === "z" ? "is" : a === "hz" ? "heeft / is" : "heeft";
// Participe : « — » quand le verbe n'en a pas (zullen)
const noPP = v => v.pp === "—";
const ppLine = v => noPP(v) ? "(pas de participe)" : `${auxWord(v.aux)} ${v.pp}`;
const bare = v => v.inf.replace(/\s*\(.*?\)/g, "");
const verbSpeech = v => `${bare(v)}, ${v.sg[0]}${noPP(v) ? "" : ", " + v.pp}`;
const verbLine = v => `${v.inf} – ${v.sg.join("/")} – ${v.pl.join("/")} – ${ppLine(v)}`;
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const ICON = {
  gear: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>`,
  speak: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2c1 4 5.5 5.5 5.5 11.2A5.5 5.5 0 0 1 6.5 13.2c0-2.6 1.3-4.3 2.7-5.3.2 1.9 1.1 3 2.1 3.4C10.9 8.6 11 5 12 2z" fill="#f2a35e"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z" fill="#7fbf8f"/><path d="M5 19 13 11" stroke="#4f8a62" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  ok: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ko: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  almost: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M12 6.5v7M12 17v.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="#f6c453"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="#f6c453" stroke-width="2" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.5A7 7 0 0 1 15.5 3.5z" fill="#7d8fb3"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11c.6 0 1 .4 1 1v15c-.4-.7-1.1-1-2-1H5.5c-.8 0-1.5-.7-1.5-1.5z" fill="#9ad3a6"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13c-.6 0-1 .4-1 1v15c.4-.7 1.1-1 2-1h4.5c.8 0 1.5-.7 1.5-1.5z" fill="#7fbf8f"/><path d="M6.5 8h3M6.5 11h3M14.5 8h3M14.5 11h3" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>`
};

// Voix : celles de l'appareil. Toujours une voix belge (nl-BE) si l'appareil en a une ;
// parmi elles, les versions « Premium » / « Enhanced » sonnent beaucoup plus naturel.
// Le choix de voix et de vitesse reste sur l'appareil (les voix diffèrent d'un appareil à l'autre).
let nlVoice = null, voiceList = [];
// Sa qualité : sur iPhone et Mac, l'identifiant dit « compact » (version de base), « enhanced » (améliorée) ou « premium ».
// 3 Premium · 2 améliorée · 1 version de base · 0 on ne sait pas (Android, Windows…)
const voiceId = v => `${v?.voiceURI || ""} ${v?.name || ""}`;
const voiceLevel = v => !v ? 0 : /premium/i.test(voiceId(v)) ? 3 : /enhanced|verbeterd|amélior|natural|neural/i.test(voiceId(v)) ? 2 : /compact/i.test(voiceId(v)) ? 1 : 0;
const voiceScore = v => [5, 0, 20, 30][voiceLevel(v)] + (v.localService ? 1 : 0);
function loadVoice() {
  try {
    const nl = speechSynthesis.getVoices().filter(v => /^nl[-_]/i.test(v.lang));
    const be = nl.filter(v => /^nl[-_]BE$/i.test(v.lang));
    voiceList = (be.length ? be : nl).sort((a, b) => voiceScore(b) - voiceScore(a));
    nlVoice = voiceList.find(v => v.voiceURI === state.voice) || voiceList[0] || null;
    fillVoiceSelect();
  } catch {}
}
function fillVoiceSelect() {
  const sel = document.getElementById("voice");
  if (!sel) return;
  sel.innerHTML = voiceList.length
    ? voiceList.map(v => `<option value="${esc(v.voiceURI)}" ${v === nlVoice ? "selected" : ""}>${esc(v.name)}${/^nl[-_]BE$/i.test(v.lang) ? " · Belgique" : " · Pays-Bas"}${v.localService ? "" : " (en ligne)"}</option>`).join("")
    : `<option>Aucune voix néerlandaise sur cet appareil</option>`;
  sel.disabled = !voiceList.length;
}
if ("speechSynthesis" in window) { loadVoice(); speechSynthesis.addEventListener?.("voiceschanged", loadVoice); }
// Les sons (sons.js) : réponse juste ou fausse, plante arrosée, entrée dans un lieu. Coupables dans les réglages (sur cet appareil).
const sfx = (name, ...a) => !!window.SFX?.play(name, ...a);
if (window.SFX) SFX.on = state.sons !== false;
let sfxRun = 0, sayTimer = 0, sayAfter = 0, examSfx = false, jufSnd = null;   // jufSnd : la réaction de Moeke juf à la bonne réponse qu'on vient de donner [son, durée en ms]   // sayAfter : la question attend la fin d'un son d'examen avant de lire le mot ; examSfx : sons de l'examen pendant l'examen   // bonnes réponses d'affilée (le son monte) ; lecture de la réponse qui attend la fin du son
const hush = () => clearTimeout(sayTimer);
// Pas de voix néerlandaise sur l'appareil (fréquent sur Android tant qu'on ne l'a pas téléchargée) : le son ne démarre pas.
// Une petite bulle le dit, une fois par ouverture de l'app, avec le chemin vers le guide de Réglages.
let speakId = 0, noVoiceShown = false, noVoiceOn = !new URLSearchParams(location.search).has("test");
// Une voix néerlandaise est-elle installée ? (la liste de Réglages, ou ce que l'appareil annonce maintenant)
const hasNlVoice = () => { if (voiceList.length) return true; try { return speechSynthesis.getVoices().some(v => /^nl[-_]/i.test(v.lang)); } catch { return false; } };
// Seulement pendant l'accueil de Moeke (là où on règle la voix) et sur la page de diagnostic (?diag) :
// ailleurs, sur iPhone, la devinette « on n'entend rien » se trompait trop souvent (14-15 décembre).
function noVoiceHint() {
  if (noVoiceShown || !noVoiceOn) return;
  if (!document.querySelector(".story") && !document.getElementById("diag")) return diagLog?.("(bulle de voix pas affichée : seulement pendant l'accueil de Moeke)");
  noVoiceShown = true;
  document.querySelector(".novoice")?.remove();
  const t = document.createElement("div");
  t.className = "novoice"; t.setAttribute("role", "status");
  // La voix est installée (souvent sur iPhone : le son a pris du retard, ou le téléphone est en silencieux) : on ne dit pas qu'elle manque.
  if (hasNlVoice()) {
    diagLog?.("→ bulle « Tu n'entends rien ? » affichée (une voix néerlandaise est installée)");
    t.innerHTML = `<p><b>Tu n'entends rien ?</b> Vérifie le volume et le mode silencieux, puis touche le haut-parleur pour réécouter.</p><div class="nv-btns"><button class="ghost" data-nv="x">Oké</button></div>`;
    t.addEventListener("click", e => { if (e.target.closest("[data-nv]")) t.remove(); });
    return document.body.append(t);
  }
  diagLog?.("→ bulle « pas encore de voix néerlandaise » affichée");
  t.innerHTML = `<p><b>Ton appareil n'a pas encore de voix néerlandaise</b>, c'est pour ça que tu n'entends rien.</p>`
    + (document.querySelector(".story") ? `<p class="nv-later">L'étape « Télécharge ma voix belge » de l'accueil de Moeke te montre comment l'installer.</p><div class="nv-btns"><button class="ghost" data-nv="x">Oké</button></div>`
      : inSession ? `<p class="nv-later">Tu trouveras comment l'installer dans Thuis › Réglages, après ta séance.</p><div class="nv-btns"><button class="ghost" data-nv="x">Oké</button></div>`
      : `<div class="nv-btns"><button class="cta" data-nv="go">Voir comment l'installer</button><button class="ghost" data-nv="x">Plus tard</button></div>`);
  t.addEventListener("click", e => { const b = e.target.closest("[data-nv]"); if (!b) return; t.remove(); if (b.dataset.nv === "go") go("voix"); });
  document.body.append(t);
}
// Trois signes qu'on n'entend rien (vus sur Android quand la voix néerlandaise manque) :
// - l'appareil répond par une erreur (autre que « coupé ») ;
// - rien n'a commencé au bout de 3 s, même s'il prétend être en train de parler ;
// - il annonce « fini » bien trop vite pour la phrase (moins d'un quart du temps normal).
// Un son coupé par un autre son ou par un changement d'écran ne compte pas (speakId change avant de couper).
const stopSpeech = () => { speakId++; try { speechSynthesis.cancel(); } catch {} };
let diagLog = null;   // la page de diagnostic (?diag) note ce que répond l'appareil
function speak(text, rate = 0) {
  hush();
  if (!text) return;
  if (!("speechSynthesis" in window)) { diagLog?.("Cet appareil ne sait pas faire parler l'app (pas de synthèse vocale)."); return noVoiceHint(); }
  try {
    stopSpeech();
    const u = new SpeechSynthesisUtterance(text), id = speakId, t0 = Date.now();
    let started = false, cut = false;
    const rt = rate || state.rate || 1, expected = text.length * 55 / rt;   // environ 55 ms par lettre à vitesse normale
    u.lang = nlVoice?.lang || "nl-BE"; if (nlVoice) u.voice = nlVoice;
    u.rate = rt; u.pitch = 1.08;
    const mine = () => id === speakId && !cut;
    u.onstart = () => { started = true; diagLog?.(`commencé (+${Date.now() - t0} ms)`); };
    u.onend = () => {
      const dt = Date.now() - t0; diagLog?.(`fini (+${dt} ms, attendu ~${Math.round(expected)} ms)`);
      if (mine() && text.length >= 8 && dt < expected / 4) noVoiceHint();
    };
    u.onerror = e => {
      diagLog?.(`erreur : ${e?.error || "?"} (+${Date.now() - t0} ms)`);
      if (["canceled", "interrupted"].includes(e?.error)) cut = true; else if (id === speakId && !started) noVoiceHint();
    };
    diagLog?.(`▶ « ${text.slice(0, 40)} » · voix : ${nlVoice ? `${nlVoice.name} (${nlVoice.lang})` : "aucune choisie, langue nl-BE demandée"}`);
    speechSynthesis.speak(u);
    setTimeout(() => {
      if (!started && mine()) diagLog?.(`rien n'a commencé après 3 s (en train de parler : ${speechSynthesis.speaking ? "oui" : "non"}, en attente : ${speechSynthesis.pending ? "oui" : "non"})`);
      if (!started && mine() && !document.hidden) noVoiceHint();
    }, 3000);
  } catch (e) { diagLog?.(`plantage : ${e?.message}`); noVoiceHint(); }
}
const speakBtn = t => `<button class="speak" title="Écouter" aria-label="Écouter" data-say="${esc(t)}">${ICON.speak}</button>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { e.stopPropagation(); speak(b.dataset.say, b.dataset.slow ? 0.7 : 0); } });

let keyHandler = null, inSession = false;
document.addEventListener("keydown", e => {
  // La case de réponse des séances (#inp, une zone de texte qui s'agrandit) se comporte comme une case d'une ligne : Entrée et Échap passent
  const field = e.target.tagName === "INPUT" || e.target.id === "inp";
  if ((e.target.tagName === "TEXTAREA" && e.target.id !== "inp") || e.target.tagName === "SELECT" || (field && e.key !== "Enter" && e.key !== "Escape")) return;
  keyHandler && keyHandler(e);
});

function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.getElementById("confetti"), ctx = cv.getContext("2d");
  cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
  const cols = ["#4f8a62", "#9ad3a6", "#f2939b", "#f6d36b", "#c4e8cd"];
  const ps = Array.from({ length: 120 }, () => ({
    x: cv.width / 2 + (Math.random() - .5) * cv.width * .3, y: cv.height * .35,
    vx: (Math.random() - .5) * 22 * devicePixelRatio, vy: (-Math.random() * 18 - 6) * devicePixelRatio,
    s: (6 + Math.random() * 6) * devicePixelRatio, r: Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)]
  }));
  let t = 0;
  const tick = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (const p of ps) {
      p.vy += .6 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += .15;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      ctx.beginPath(); ctx.ellipse(0, 0, p.s / 2, p.s / 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    if (++t < 110) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height);
  };
  tick();
}

// ═════════════════════════ Jour & nuit ═════════════════════════
const mqDark = matchMedia("(prefers-color-scheme: dark)");
// Le soleil en Belgique (Bruxelles) : formules astronomiques classiques du lever et du coucher du soleil.
// Pas besoin de ta position : d'un bout à l'autre du pays, l'écart est de quelques minutes.
function sunTimes(day, lat = 50.85, lon = 4.35) {
  const rad = Math.PI / 180, J2000 = 2451545, toJ = d => d / 864e5 + 2440587.5, fromJ = j => new Date((j - 2440587.5) * 864e5);
  const noon = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 12), lw = -lon * rad, phi = lat * rad;
  const n = Math.round(toJ(noon) - J2000 - 0.0009 - lw / (2 * Math.PI));
  const ds = 0.0009 + lw / (2 * Math.PI) + n;
  const M = rad * (357.5291 + 0.98560028 * ds);
  const L = M + rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(rad * 23.4397) * Math.sin(L));
  const transit = a => J2000 + a + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
  const jNoon = transit(ds);
  const w = Math.acos((Math.sin(-0.833 * rad) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec)));
  const jSet = transit(0.0009 + (w + lw) / (2 * Math.PI) + n);
  return { rise: fromJ(jNoon - (jSet - jNoon)), set: fromJ(jSet) };
}
const sunNight = (t = nu()) => { const S = sunTimes(t); return t < S.rise || t >= S.set; };
function nextSun(t = nu()) {   // le prochain lever ou coucher du soleil
  const S = sunTimes(t);
  return t < S.rise ? { at: S.rise, rise: true } : t < S.set ? { at: S.set, rise: false } : { at: sunTimes(addDays(t, 1)).rise, rise: true };
}
// Déc. 2026 : la lune / le soleil en haut de l'écran est retiré (il encombrait) ; le mode se règle dans Thuis
delete state.modeOver;
function naturalNight() {
  if (state.mode === "dark") return true;
  if (state.mode === "light") return false;
  if (state.mode === "sun") return sunNight();
  const t = root.dataset.theme;
  if (t === "dark") return true;
  if (t === "light") return false;
  return mqDark.matches;
}
function isNight() { return naturalNight(); }
function sunHm(d) { return hm([d.getHours(), d.getMinutes()], 1); }
function modeNote() {
  const S = sunTimes(nu());
  if (state.mode === "sun") return `Aujourd'hui, le soleil se lève à ${sunHm(S.rise)} et se couche à ${sunHm(S.set)}.`;
  if (state.mode === "auto") return "L'app suit le réglage clair ou sombre de ton téléphone.";
  return "";
}
const lateNight = () => { const h = nu().getHours(); return h >= 21 || h < 5; };   // l'heure où la plante dort
function applyMode() { root.classList.toggle("night", isNight()); }
function modeChanged() {
  const was = root.classList.contains("night"); applyMode();
  if (was !== root.classList.contains("night")) { renderMe(); if (!inSession) VIEWS[view](); }
}
// Au lever et au coucher du soleil, l'app change d'elle-même, même ouverte
let modeTimer = 0;
function planMode() {
  clearTimeout(modeTimer);
  const ms = Math.min(Math.max(nextSun().at - nu() + 1500, 1500), 36e5);
  modeTimer = setTimeout(() => { modeChanged(); planMode(); }, ms);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) { modeChanged(); planMode(); } });
mqDark.addEventListener?.("change", modeChanged);
new MutationObserver(modeChanged).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
// (le premier affichage jour / nuit se fait plus bas, une fois nu() et addDays() définis)

// ═════════════════════════ La mascotte : ta plante à arroser ═════════════════════════
const TULIP = "M12 3C10.4 4.6 9.6 6 9.4 7.4C8.4 6.2 7 5.4 5.5 5C5.5 9.6 7.1 13 12 13C16.9 13 18.5 9.6 18.5 5C17 5.4 15.6 6.2 14.6 7.4C14.4 6 13.6 4.6 12 3Z";
const LEAF = "M0 0C3-6 8.5-9.5 14-9.5C13.5-3.5 8 1 0 0Z", VEIN = "M1.5-.8Q7.5-4.5 12-8";
const FLOWER_SIZE = [1.9, 2.4, 3], SIZE_NL = ["klein", "mooi", "prachtig"], SIZE_FR = ["petite", "belle", "magnifique"], SIZE_FR_M = ["petit", "beau", "magnifique"];
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return (.299 * r + .587 * g + .114 * b) / 255; };
const mixHex = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const f2 = n => Math.round(n * 100) / 100;
// Les sortes de plantes. Une plante, un pot ou une graine sans « kind » est une tulipe (toutes celles d'avant le bégonia).
// def : le nom donné à une fleur rempotée qui n'en avait pas ; top : la hauteur de la fleur (pour le cadre du dessin)
const SORTS = {
  tulp: { nl: "tulp", nlPl: "tulpen", fr: "tulipe", frPl: "tulipes", m: false, def: "Tulpje", top: 13 },
  begonia: { nl: "begonia", nlPl: "begonia's", fr: "bégonia", frPl: "bégonias", m: true, def: "Bloemeke", top: 14 }
};
const sortOf = x => SORTS[x?.kind] || SORTS.tulp;
// La tête de la fleur, le haut de la tige en (0, 0), la fleur vers le haut (maquette : maquettes/nouvelles-fleurs.html)
const ELL = (x, y, rx, ry, c, rot, extra) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ""} fill="${c}"${extra}/>`;
function flowerHead(kind, col, edge = "") {
  if (kind === "begonia") {
    // bégonia double : des pétales ronds en couches, un petit cœur jaune
    const light = mixHex(col, "#ffffff", .38), dark = mixHex(col, "#000000", .13);
    return ELL(-4.3, -5.6, 3.7, 3.1, dark, -22, edge) + ELL(4.3, -5.6, 3.7, 3.1, dark, 22, edge) + ELL(0, -9.8, 3.3, 3.2, dark, 0, edge)
      + ELL(-2.7, -6.4, 3.2, 2.9, col, -10, edge) + ELL(2.7, -6.4, 3.2, 2.9, col, 10, edge) + ELL(0, -3.4, 3.6, 2.5, col, 0, edge)
      + ELL(0, -7.9, 2.7, 2.4, light, 0, edge) + `<circle cx="0" cy="-6.6" r="1.15" fill="#f6c945"/><circle cx="-.5" cy="-6.9" r=".35" fill="#fff6c8"/>`;
  }
  return `<path d="${TULIP}" transform="translate(-12 -13)" fill="${col}"${edge}/><path d="M12 5.2C11 7 10.6 9 10.8 12.4c.4.3.8.4 1.2.4s.8-.1 1.2-.4c.2-3.4-.2-5.4-1.2-7.2z" transform="translate(-12 -13)" fill="#fff" opacity=".3"/>`;
}
// Le bouton de fleur (stades 11, 12, 13) : en ogive pour la tulipe, rond pour le bégonia
const BUD = { tulp: { rx: [3.4, 4.3, 5.2], ry: [4.8, 6, 7.2] }, begonia: { rx: [4, 5, 6], ry: [4.2, 5.2, 6.3] } };
let uid = 0;
// Le drame des plantes qui ont soif (maquette : maquettes/plante-drame.html). Étape selon les jours sans eau d'affilée
// (les jours où elle boit dans le watertoren ne comptent pas) : 1 = soupir, 2-3 = elle tangue, 4-7 = la tragédienne, 8-20 = elle se dessèche.
const dramaOf = p => !p || p.dried ? 0 : p.dry >= 8 ? 4 : p.dry >= 4 ? 3 : p.dry >= 2 ? 2 : p.dry >= 1 || p.thirst ? 1 : 0;
const DRAMA_MOOD = [null, "thirsty", "woozy", "faint", "limp"], DRAMA_DROOP = [0, .35, .75, 1, 1.25], DRAMA_TT = [0, .33, .6, .8, 1];
const DR_SWEAT = `<path class="dr-sweat" d="M16.6 37c1.5 2.1 2.2 3.4 2.2 4.3a2.2 2.2 0 0 1-4.4 0c0-.9.7-2.2 2.2-4.3z" fill="#9cc3f0"/>`;
const DR_DROPS = [24, 33, 42].map(x => `<path class="rv-drop" d="M${x} -6c1.8 2.6 2.7 4.1 2.7 5.2a2.7 2.7 0 0 1-5.4 0c0-1.1.9-2.6 2.7-5.2z" fill="#7cb6e6"/>`).join("");
const DRAMA_ACC = ["", DR_SWEAT, DR_SWEAT,
  `<g transform="translate(19 41.4) rotate(-3)"><g class="dr-compress"><path d="${LEAF}" transform="scale(1.6 .78)" fill="#b7cc8a" stroke="#8fa462" stroke-width=".6"/><path d="${VEIN}" transform="scale(1.6 .78)" stroke="#97a868" stroke-width=".8" fill="none"/></g></g>`,
  `<g transform="translate(46 8)"><path class="dr-fall" d="${LEAF}" transform="scale(.7)" fill="#c2c4ad"/></g>`];
// g : jours de pousse (0 graine → 14 fleur) · eng : engrais reçus (taille de la fleur) · thirst : jours sans eau
function plantSVG(o = {}) {
  const g = Math.max(0, Math.min(14, o.g ?? 2)), eng = Math.min(2, o.eng || 0), dried = !!o.dried;
  const thirst = dried ? 3 : Math.min(3, o.thirst || 0), dr = dried ? 0 : o.drama || 0;
  const d = dried ? 1 : dr ? DRAMA_DROOP[dr] : thirst * .28, tt = dr ? DRAMA_TT[dr] : thirst / 3, G = dr === 4 ? .55 : 0, gy = c => G ? mixHex(c, "#aeb0a2", G) : c;
  const mood = o.mood || "awake", ink = "#3a3a3a", LS = 1.45;
  const H = g === 0 ? 0 : 7 + (g - 1) * 4.3, H2 = H * (1 - d * .12);
  const bx = 32, by = 29, tip = [bx + d * H * .24, by - H2], c = [bx - d * 2, by - H2 * .55];
  const at = t => [(1 - t) ** 2 * bx + 2 * (1 - t) * t * c[0] + t * t * tip[0], (1 - t) ** 2 * by + 2 * (1 - t) * t * c[1] + t * t * tip[1]];
  const stem = dried ? "#a7804f" : gy(mixHex("#4f8a62", "#8f9a5a", tt));
  const la = dried ? "#c9a46a" : gy(mixHex("#7fbf8f", "#c6c98d", tt)), lb = dried ? "#b8905f" : gy(mixHex("#9ad3a6", "#d3d49c", tt));
  const vein = dried ? "#9a7446" : mixHex("#5f9e6e", "#9aa064", tt);
  const leaf = (p, side, size, col, rot = 0, cls = "") =>
    `<g transform="translate(${f2(p[0])} ${f2(p[1])}) scale(${side} 1) rotate(${f2(-8 + d * 48 + rot)})"><g class="${cls}"><g transform="scale(${f2(size * LS)})"><path d="${LEAF}" fill="${col}"/><path d="${VEIN}" stroke="${vein}" stroke-width=".8" fill="none" stroke-linecap="round"/></g></g></g>`;
  let s = "";
  if (g === 0) {
    s += `<path d="M22.5 29.6Q32 23.4 41.5 29.6Z" fill="#9a7352"/><ellipse cx="32" cy="26.4" rx="3.4" ry="2.4" fill="${dried ? "#a98a68" : "#c79a66"}"/><path d="M30.5 26q1.5-1 3 0" stroke="#9a7352" stroke-width=".8" fill="none" stroke-linecap="round"/>`;
    if (!dried) s += `<path d="M32.6 24.4q.3-2.2 2-3" stroke="#7fbf8f" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  } else {
    s += `<path d="M${bx} ${by}Q${f2(c[0])} ${f2(c[1])} ${f2(tip[0])} ${f2(tip[1])}" stroke="${stem}" stroke-width="${f2(2.4 + g * .09)}" fill="none" stroke-linecap="round"/>`;
    if (g === 1) s += leaf(tip, -1, .62, la, -18, o.newLeaf ? "leaf-pop" : "") + leaf(tip, 1, .62, lb, -18, o.newLeaf ? "leaf-pop" : "");
    else {
      const base = at(Math.min(.9, 4 / H));
      s += leaf(base, -1, .6, la, 8) + leaf(base, 1, .6, lb, 8);
      const n = Math.min(6, Math.floor(g / 2));
      for (let i = 0; i < n; i++) {
        const t = Math.min(.96, (9 + 8.6 * i) / H), age = g - (2 * i + 2);
        const size = Math.min(1, .5 + .17 * age) * (1 - i * .03);
        s += leaf(at(t), i % 2 ? 1 : -1, size, i % 2 ? lb : la, 0, o.newLeaf && i === n - 1 ? "leaf-pop" : "");
      }
    }
    const headRot = dried ? 115 : d * 38;
    // Une fleur blanche garde un fin contour pour rester visible sur le fond clair
    const edge = !dried && lum(o.color || "#f28b9b") > .85 ? ` stroke="#d3c3ad" stroke-width=".7"` : "";
    if (g >= 11 && g < 14) {
      const k = g - 11, B = BUD[o.kind] || BUD.tulp, rx = B.rx[k], ry = B.ry[k], col = dried ? "#b8905f" : mixHex("#ffffff", o.color || "#f28b9b", [.35, .55, .8][k]);
      // Le bouton du bégonia : rond, avec la fente entre ses pétales
      const seam = o.kind === "begonia" ? `<path d="M0 ${f2(-2 * ry + 1.4)}v${f2(ry * .9)}" stroke="${dried ? "#9a7446" : mixHex(col, "#000000", .15)}" stroke-width=".7" stroke-linecap="round" fill="none"/>` : "";
      s += `<g transform="translate(${f2(tip[0])} ${f2(tip[1])}) rotate(${f2(headRot)})"><ellipse cx="0" cy="${f2(-ry + .8)}" rx="${rx}" ry="${ry}" fill="${col}"${edge}/>${seam}<path d="M${-rx - .4} -.6q${rx + .4} 2.8 ${2 * rx + .8} 0" fill="${la}"/></g>`;
    }
    if (g >= 14) {
      const col = dried ? "#b98b5e" : mixHex(o.color || "#f28b9b", "#d9b7a0", tt * .6);
      s += `<g transform="translate(${f2(tip[0])} ${f2(tip[1] + 1)}) rotate(${f2(headRot)}) scale(${FLOWER_SIZE[eng]})"><g class="${o.bloom ? "fl-bloom" : ""}">${flowerHead(o.kind, col, edge)}</g></g>`;
      if (eng >= 2 && !dried && !thirst) {
        const y = tip[1] - 16;
        s += `<g fill="#f6d36b"><path class="spark" d="M${f2(tip[0] - 22)} ${f2(y)}l1.3 2.8 2.8 1.3-2.8 1.3-1.3 2.8-1.3-2.8-2.8-1.3 2.8-1.3z"/><path class="spark" d="M${f2(tip[0] + 20)} ${f2(y - 6)}l1 2.1 2.1 1-2.1 1-1 2.1-1-2.1-2.1-1 2.1-1z"/><path class="spark" d="M${f2(tip[0] + 18)} ${f2(y + 16)}l.9 1.8 1.8.9-1.8.9-.9 1.8-.9-1.8-1.8-.9 1.8-.9z"/></g>`;
      }
    }
  }
  // Le petit pot du jardin, ou le grand pot de la maison (Mijn tuin)
  const pot = o.pot === "big" ? `<path d="M10 34h44l-5 26H15z" fill="#f4ead8"/><rect x="8" y="27" width="48" height="9" rx="4.5" fill="#e3d3b6"/><path d="M13.6 54.4h36.8" stroke="#7aa6c9" stroke-width="2.4"/><path d="M14.2 57.4h35.6" stroke="#7aa6c9" stroke-width="1" opacity=".6"/>`
    : `<rect x="13" y="28" width="38" height="8" rx="4" fill="#e7b9a0"/><path d="M16 35h32l-4 23H20z" fill="#f2cdb6"/>`;
  const eyes = {
    woozy: `<path d="M23.6 44.2a2.4 2.4 0 0 0 4.8 0zM35.6 44.2a2.4 2.4 0 0 0 4.8 0z" fill="${ink}"/><path d="M23 44.2h6M35 44.2h6" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`,
    faint: `<path d="M23.4 44.2q2.6 2 5.2 0M35.4 44.2q2.6 2 5.2 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/><path d="M23 41.4l5-1.8M41 41.4l-5-1.8" stroke="${ink}" stroke-width="1.4" stroke-linecap="round"/>`,
    limp: `<path d="M23.5 45q2.5 1 5 0M35.5 45q2.5 1 5 0" fill="none" stroke="${ink}" stroke-width="1.7" stroke-linecap="round"/>`,
    sleepy: `<path d="M23.5 44q2.5 2.2 5 0M35.5 44q2.5 2.2 5 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`,
    happy: `<path d="M23.5 45q2.5-3.2 5 0M35.5 45q2.5-3.2 5 0" fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round"/>`,
    oops: `<circle cx="26" cy="44.5" r="2.1" fill="${ink}"/><circle cx="38" cy="44.5" r="2.1" fill="${ink}"/><path d="M22.8 40.6l5.4-1.8M41.2 40.6l-5.4-1.8" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`,
    thirsty: `<circle cx="26" cy="45.2" r="2" fill="${ink}"/><circle cx="38" cy="45.2" r="2" fill="${ink}"/><path d="M23.4 43.3h5.2M35.4 43.3h5.2" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/><path d="M23 40.2l5-1.6M41 40.2l-5-1.6" stroke="${ink}" stroke-width="1.4" stroke-linecap="round"/>`,
    dried: `<path d="M23.5 44.6h5M35.5 44.6h5" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`,
    awake: `<circle cx="26" cy="44" r="2.3" fill="${ink}"/><circle cx="38" cy="44" r="2.3" fill="${ink}"/>`
  };
  const mouths = {
    woozy: `<path d="M28.6 50.4q1.1-1.4 2.3 0t2.3 0t2.3 0" fill="none" stroke="${ink}" stroke-width="1.5" stroke-linecap="round"/>`,
    faint: `<ellipse cx="32" cy="50.6" rx="2.3" ry="2.8" fill="${ink}"/>`,
    limp: `<path d="M29.6 50.8h4.8" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`,
    happy: `<path d="M28.5 48.5q3.5 4.5 7 0z" fill="${ink}"/>`,
    oops: `<path d="M28 50.5q1-1.6 2 0t2 0t2 0t2 0" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`,
    thirsty: `<ellipse cx="32" cy="50.2" rx="2" ry="1.7" fill="${ink}"/>`,
    dried: `<path d="M29.4 51q2.6-1.6 5.2 0" fill="none" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>`,
    sleepy: `<path d="M29.5 49q2.5 2.4 5 0" fill="none" stroke="${ink}" stroke-width="1.7" stroke-linecap="round"/>`,
    awake: `<path d="M29 49q3 3 6 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`
  };
  const cheekOp = mood === "dried" || mood === "limp" ? .3 : .75;
  const cheeks = `<ellipse cx="21.5" cy="49" rx="3" ry="1.9" fill="#f2939b" opacity="${cheekOp}"/><ellipse cx="42.5" cy="49" rx="3" ry="1.9" fill="#f2939b" opacity="${cheekOp}"/>`;
  let acc = "";
  if (o.acc === "scarf") acc = `<path d="M13.6 32.4h36.8v4.8H13.6z" fill="#e0645c"/><path d="M18.5 32.4v4.8M24.5 32.4v4.8M30.5 32.4v4.8M36.5 32.4v4.8M42.5 32.4v4.8" stroke="#fff" stroke-width="1.6" opacity=".7"/><path d="M42.4 36.6l3.2 11.8 4.6-1.3-2.8-10.5z" fill="#e0645c"/><path d="M45.6 48.4l.7 2.3M47.8 47.8l.7 2.3M50 47.2l.7 2.3" stroke="#e0645c" stroke-width="1.1" stroke-linecap="round"/>`;
  if (o.acc === "shades") acc = `<rect x="21.4" y="41.2" width="9.4" height="5.8" rx="2.7" fill="#2d2d2d"/><rect x="33.2" y="41.2" width="9.4" height="5.8" rx="2.7" fill="#2d2d2d"/><path d="M30.8 43.2h2.4M21.4 42.6l-3-1.2M42.6 42.6l3-1.2" stroke="#2d2d2d" stroke-width="1.4" stroke-linecap="round"/><path d="M23 42.8h2.6M34.8 42.8h2.6" stroke="#fff" stroke-width="1" opacity=".55" stroke-linecap="round"/>`;
  let extra = "";
  if (mood === "happy") extra = `<path d="M6 18l1.2 2.6 2.6 1.2-2.6 1.2L6 25.6 4.8 23l-2.6-1.2 2.6-1.2zM58 12l.9 2 2 .9-2 .9-.9 2-.9-2-2-.9 2-.9z" fill="#f6d36b"/>`;
  if (mood === "oops") extra = `<path d="M50 28c1.8 2.6 2.6 4.2 2.6 5.3a2.6 2.6 0 0 1-5.2 0c0-1.1.8-2.7 2.6-5.3z" fill="#9cc3f0"/>`;
  if (mood === "thirsty" && !dr) extra = `<path d="M52 27c1.9 2.7 2.8 4.4 2.8 5.6a2.8 2.8 0 0 1-5.6 0c0-1.2.9-2.9 2.8-5.6z" fill="none" stroke="#7cb6e6" stroke-width="1.3" stroke-dasharray="2 1.6"/>`;
  // Le drame ne se joue que si la mine va avec (une plante « happy » dans une liste reste calme)
  const act = dr && mood === DRAMA_MOOD[dr];
  if (act) extra = DRAMA_ACC[dr];
  if (mood === "sleepy") extra = `<g class="zz"><text x="50" y="22" font-size="10" font-weight="800" fill="#9ad3a6" font-family="Nunito">z</text><text x="56" y="14" font-size="7.5" font-weight="800" fill="#9ad3a6" font-family="Nunito">z</text></g>`;
  const face = (o.acc === "shades" ? "" : eyes[mood] || eyes.awake) + cheeks + (mouths[mood] || mouths.awake);
  // Cadre ajusté à la hauteur de la plante : le pot garde la même taille à l'écran, quel que soit le stade
  let top = Math.min(6, g ? tip[1] - 20 : 6);
  if (g >= 11 && g < 14) top = Math.min(top, tip[1] - 2 * (BUD[o.kind] || BUD.tulp).ry[g - 11] - 4);
  if (g >= 14) top = Math.min(top, tip[1] - sortOf(o).top * FLOWER_SIZE[eng] - 6, eng >= 2 ? tip[1] - 26 : 0);
  top = Math.floor(Math.max(-78, top));
  return `<svg class="mascot ${o.cls || ""}${act ? ` dr${dr}` : ""}" viewBox="-12 ${top} 88 ${60 - top}" style="--vr:${f2((60 - top) / 134)}" aria-hidden="true"><g class="pl-body">${s}</g>${pot}${face}${acc}${extra}${o.after || ""}</svg>`;
}
const frNb = s => esc(s).replace(/ ([!?:;»])/g, "&nbsp;$1").replace(/« /g, "«&nbsp;");
const buddy = (nl, fr, mood) => `<div class="buddy">${mascot(mood)}<div class="bubble">${esc(nl)}<small>${frNb(fr)}</small></div></div>`;

// ═════════════════════════ L'histoire de Moeke Tulp (premier lancement, à revoir dans Thuis › Réglages) ═════════════════════════
// Moeke Tulp, la moederplant de l'Oefentuin : une grande tulipe à trois fleurs, avec ses lunettes, dans un pot « boerenbont ».
// À l'examen du watertoren, elle devient « juf » (humeurs strict, doubt, tss, tease, proud) : maquettes/examen-juf.html
// « Moeke » = maman en flamand. Maquette : maquettes/moeke-tulp.html
function bloemetje(x, y, r) {   // une petite fleur du pot boerenbont
  let g = "";
  for (const side of [-1, 1]) { const lx = f2(x + side * r * 2.1), ly = f2(y + r * .5); g += `<ellipse cx="${lx}" cy="${ly}" rx="${f2(r * 1.15)}" ry="${f2(r * .5)}" transform="rotate(${side * 25} ${lx} ${ly})" fill="#5f9e6e"/>`; }
  for (let k = 0; k < 5; k++) { const t = (k * 72 - 90) * Math.PI / 180; g += `<circle cx="${f2(x + Math.cos(t) * r)}" cy="${f2(y + Math.sin(t) * r)}" r="${f2(r * .72)}" fill="#d9534f"/>`; }
  return g + `<circle cx="${x}" cy="${y}" r="${f2(r * .55)}" fill="#f6c453"/>`;
}
function moekeSVG(mood = "talk", o = {}) {
  const ink = "#3a3a3a", la = "#7fbf8f", lb = "#9ad3a6", vein = "#5f9e6e", stem = "#4f8a62";
  const INNER = "M12 5.2C11 7 10.6 9 10.8 12.4c.4.3.8.4 1.2.4s.8-.1 1.2-.4c.2-3.4-.2-5.4-1.2-7.2z";
  const tulp = (x, y, sc, rot, col, inner) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc}) translate(-12 -13)"><path d="${TULIP}" fill="${col}"/><path d="${INNER}" fill="${inner}" opacity=".6"/></g>`;
  const eyes = {
    awake: `<circle cx="86" cy="192" r="3.6" fill="${ink}"/><circle cx="114" cy="192" r="3.6" fill="${ink}"/><circle cx="87.3" cy="190.7" r="1.15" fill="#fff"/><circle cx="115.3" cy="190.7" r="1.15" fill="#fff"/>`,
    happy: `<path d="M81 194q5-6 10 0M109 194q5-6 10 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`,
    wink: `<circle cx="86" cy="192" r="3.6" fill="${ink}"/><circle cx="87.3" cy="190.7" r="1.15" fill="#fff"/><path d="M109 193.5q5-5 10 0" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`
  };
  const mouths = {
    talk: `<path d="M93 203.5q7 9.5 14 0z" fill="${ink}"/><ellipse cx="100" cy="207" rx="3.4" ry="1.5" fill="#f28b9b"/>`,
    happy: `<path d="M92 203q8 10 16 0z" fill="${ink}"/><ellipse cx="100" cy="207.3" rx="4" ry="1.7" fill="#f28b9b"/>`,
    smile: `<path d="M93 204q7 6.5 14 0" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`,
    flat: `<path d="M93.5 205h13" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>`,
    smirk: `<path d="M93 206.5q8 2 14-4.5" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>`,
    oh: `<ellipse cx="100" cy="206" rx="3.1" ry="3.8" fill="${ink}"/>`,
    tongue: `<path d="M92 203q8 8.5 16 0z" fill="${ink}"/><path d="M99.5 206.2h8.6v2.6a4.3 4.3 0 0 1-8.6 0z" fill="#f28b9b"/><path d="M103.8 206.6v3" stroke="#d96f80" stroke-width="1" stroke-linecap="round"/>`
  };
  // Moeke en juf (l'examen du watertoren) : sourcils, toque et baguette
  const BROWS = { strict: "M77 176.5l15 4.5M123 176.5l-15 4.5", doubt: "M77 179.5h14M109 177q7-7.5 15-2", tss: "M77 175l15 6M123 175l-15 6",
    tease: "M77 178.5q7-5 14 0M109 178.5q7-5 14 0", proud: "M77 178.5q7-4 14-1M109 176.5q7-4 14 1.5" };
  const juf = BROWS[mood];
  const [e, m] = { talk: ["awake", "talk"], happy: ["happy", "happy"], wink: ["wink", "smile"],
    strict: ["awake", "flat"], doubt: ["awake", "smirk"], tss: ["awake", "oh"], tease: ["wink", "tongue"], proud: ["happy", "smirk"] }[mood] || ["awake", "smile"];
  const sparks = mood === "happy" || mood === "proud" ? `<g fill="#f6d36b"><path class="mk-spark" d="M34 44l1.6 3.6 3.6 1.6-3.6 1.6-1.6 3.6-1.6-3.6-3.6-1.6 3.6-1.6z"/><path class="mk-spark" d="M166 40l1.2 2.7 2.7 1.2-2.7 1.2-1.2 2.7-1.2-2.7-2.7-1.2 2.7-1.2z"/><path class="mk-spark" d="M170 128l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z"/></g>` : "";
  const stick = juf ? `<g class="${mood === "tss" ? "mk-wag" : ""}"><path d="M46 112L23 38" stroke="#8a6446" stroke-width="3.4" stroke-linecap="round"/><circle cx="23" cy="38" r="3.4" fill="#fff" stroke="#8a6446" stroke-width="1.6"/></g>` : "";
  const cap = juf ? `<path d="M88.5 29.5v7.5q11.5 6 23 0v-7.5" fill="#2f3540"/><path d="M75 27L100 17L125 27L100 37Z" fill="#3b4250"/><path d="M100 27L119 31.5V41" fill="none" stroke="#f6c453" stroke-width="1.8" stroke-linecap="round"/><circle cx="119" cy="42.5" r="2.4" fill="#f6c453"/>` : "";
  return `<svg class="moeke${juf ? " juf" : ""}" viewBox="18 14 164 230" aria-hidden="true">${sparks}${stick}
    <path d="M46 156Q100 140 154 156Z" fill="#8a6446"/>
    <path d="M86 156C66 138 46 112 36 78C56 94 78 120 94 152Z" fill="${la}"/><path d="M88 150C72 132 57 112 45 91" stroke="${vein}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    <path d="M97 156C84 140 82 124 88 108C98 120 102 136 101 156Z" fill="${lb}"/>
    <path d="M100 156C100 124 99 96 100 64" stroke="${stem}" stroke-width="4.6" fill="none" stroke-linecap="round"/>
    <path d="M97 156C90 128 76 108 64 92M103 156C112 130 126 112 138 98" stroke="${stem}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g class="${o.wave ? "mk-wave" : ""}"><path d="M114 156C134 138 156 114 166 82C146 96 124 120 106 152Z" fill="${lb}"/><path d="M112 150C128 132 144 114 157 92" stroke="${vein}" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>
    ${tulp(64, 92, 2.6, -18, "#f6c453", "#fff3c2")}${tulp(138, 98, 2.6, 16, "#c9a7e8", "#f1e6fb")}${tulp(100, 64, 3.3, 0, "#f28b9b", "#ffd6dc")}${cap}
    <path d="M44 166H156L146.5 231Q145 240 136 240H64Q55 240 53.5 231Z" fill="#f7eedc"/>
    <path d="M149 166H156L146.5 231Q145 240 136 240H131Q139 238 140.5 230Z" fill="#000" opacity=".05"/>
    <path d="M52.6 222H147.4" stroke="#4a78b5" stroke-width="3"/><path d="M53.5 228H146.5" stroke="#4a78b5" stroke-width="1.2" opacity=".7"/>
    ${bloemetje(62, 214, 2.1)}${bloemetje(138, 214, 2.1)}
    <rect x="36" y="148" width="128" height="22" rx="11" fill="#ede1c7"/>
    ${[54, 77, 100, 123, 146].map(x => bloemetje(x, 159, 2.3)).join("")}${[65.5, 88.5, 111.5, 134.5].map(x => `<circle cx="${x}" cy="160" r="1.6" fill="#4a78b5"/>`).join("")}
    <ellipse cx="70.5" cy="205" rx="6.5" ry="3.8" fill="#f2939b" opacity=".7"/><ellipse cx="129.5" cy="205" rx="6.5" ry="3.8" fill="#f2939b" opacity=".7"/>
    ${eyes[e]}<path d="M80.4 188.6l-2.7-1.9M119.6 188.6l2.7-1.9" stroke="${ink}" stroke-width="1.6" stroke-linecap="round"/>
    <g fill="#fff" fill-opacity=".22" stroke="#a0764e" stroke-width="2"><circle cx="86" cy="192" r="10"/><circle cx="114" cy="192" r="10"/></g>
    <path d="M96 191q4-3 8 0M76 190l-7-3M124 190l7-3" fill="none" stroke="#a0764e" stroke-width="2" stroke-linecap="round"/>
    ${juf ? `<path d="${juf}" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>` : ""}
    ${mouths[m]}</svg>`;
}
// « Verder » avec sa traduction, pour que chacun sache où toucher
const ST_NEXT = `Verder <span class="st-fr">(suivant)</span>`;
const ST_ICON = {
  home: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11.5 12 4.5l8 7V20H4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 16.6s-3.2-2-3.2-3.9a1.7 1.7 0 0 1 3.2-.8 1.7 1.7 0 0 1 3.2.8c0 1.9-3.2 3.9-3.2 3.9z" fill="currentColor"/></svg>`,
  share: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M8 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 10H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  kebab: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.5" r="2" fill="currentColor"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="12" cy="18.5" r="2" fill="currentColor"/></svg>`,
  drop: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3.6 4.8 5.6 8.2 5.6 10.6a5.6 5.6 0 0 1-11.2 0C6.4 11.2 8.4 7.8 12 3z" fill="currentColor"/></svg>`,
  map: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5l5-2 7 2.6 5-2v13l-5 2-7-2.6-5 2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 4.5v13M15.5 7.1v13" stroke="currentColor" stroke-width="2"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="15" r="1.8" fill="currentColor"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  file: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h7l4.5 4.5V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V4.5A1.5 1.5 0 0 1 6.5 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M13.5 3v4.5H18M8.5 13h7M8.5 16.5h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  arrow: `<svg class="st-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M14 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
let storyPlat = /Android/i.test(navigator.userAgent) ? "android" : "ios";
// ── La voix : pourquoi c'est important, et le chemin pas à pas (avec de petits dessins des réglages) ──
const voiceWhy = () => `<ul class="st-how vg-why">
    <li><span class="pic">${ICON.speak}</span><p><b>Le bon accent.</b> Sans voix belge, ton appareil prend une voix des Pays-Bas : ce n'est pas l'accent du cours (en Flandre, le « g » est doux).</p></li>
    <li><span class="pic">${MIC}</span><p><b>Une meilleure prononciation.</b> La version de base sonne robotique. Tu imites ce que tu entends : avec une voix naturelle, c'est ta prononciation qui progresse.</p></li></ul>`;
const VG = {
  gear: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M12 3.5v2.6M12 17.9v2.6M3.5 12h2.6M17.9 12h2.6M6 6l1.8 1.8M16.2 16.2l1.8 1.8M6 18l1.8-1.8M16.2 7.8L18 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  access: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.8" r="2" fill="#fff"/><path d="M6 9.3l6 1.3 6-1.3M12 10.6v4.2l-3 5M12 14.8l3 5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  bubble: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5h14A1.5 1.5 0 0 1 20.5 7v8a1.5 1.5 0 0 1-1.5 1.5h-8l-4 3.3v-3.3H5A1.5 1.5 0 0 1 3.5 15V7A1.5 1.5 0 0 1 5 5.5z" fill="#fff"/><path d="M7.5 9.6h9M7.5 12.6h6" stroke="#1c1c1e" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="#fff" stroke-width="2.4"/><path d="M14.6 14.6L19 19" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  dl: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.2 4.7 4.7 0 0 0 7 18.5z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 10.5v6M9.5 14l2.5 2.5 2.5-2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};
const vgRow = (label, o = {}) => `<span class="vg-row" aria-hidden="true">${o.ico ? `<i class="vg-app" style="background:${o.bg}">${VG[o.ico]}</i>` : ""}<b>${label}</b>${o.val ? `<span class="vg-val">${o.val}</span>` : ""}${o.dl ? `<span class="vg-dl">${VG.dl}</span>` : `<span class="vg-chev">›</span>`}</span>`;
const VOICE_STEPS = {
  ios: [["Réglages", { ico: "gear", bg: "#8e8e93" }, "Ouvre l'app <b>Réglages</b> de l'iPhone."],
    ["Accessibilité", { ico: "access", bg: "#1f7aec" }, "Touche <b>Accessibilité</b>."],
    ["Lire et énoncer", { ico: "bubble", bg: "#1c1c1e" }, "Puis <b>Lire et énoncer</b> (dans la partie Vision)."],
    ["Voix", {}, "Puis <b>Voix</b>."],
    ["Néerlandais", {}, "Choisis <b>Néerlandais</b> (et <b>Belgique</b> s'il y a le choix)."],
    ["Ellen", { val: "Améliorée", dl: true }, "Touche <b>Ellen</b>, puis le nuage à côté de la version <b>améliorée</b> (ou <b>Premium</b>) pour la télécharger."]],
  android: [["Paramètres", { ico: "gear", bg: "#8e8e93" }, "Ouvre les <b>Paramètres</b> du téléphone."],
    ["synthèse vocale", { ico: "search", bg: "#5e5ce6" }, "Tape <b>synthèse vocale</b> dans la recherche, en haut, et ouvre le résultat.<br><span class=\"vg-alt\">Sinon : <b>Accessibilité › Synthèse vocale</b>, ou <b>Accessibilité › TalkBack › Paramètres › Synthèse vocale</b> (sans activer TalkBack !).</span>"],
    ["Moteur préféré", { val: "Google" }, "Touche la <b>roue dentée</b> à côté du moteur (souvent Google)."],
    ["Installer des données vocales", {}, "Puis <b>Installer des données vocales</b>."],
    ["Néerlandais (Belgique)", { dl: true }, "Choisis <b>Néerlandais (Belgique)</b> et télécharge la voix."]]
};
function voiceSteps(plat, inStory = false) {
  if (plat === "pc") return `<p class="note"><b>Mac</b> : Réglages Système › Accessibilité › Lire et énoncer (ou Contenu énoncé) › menu Voix système › Gérer les voix… › Néerlandais › Belgique › Ellen Premium. Garde ta voix système telle quelle.</p>
    <p class="note"><b>Windows</b> : ouvre l'app dans <b>Edge</b>, qui a des voix belges naturelles (Dena, Arnaud) sans rien installer.</p>
    <p class="vg-after"><b>Ensuite</b>, ferme et rouvre l'app. <b>Rien d'autre à changer</b> : elle prend toute seule la meilleure voix belge${inStory ? "" : " (sauf si tu as choisi une voix toi-même dans la liste au-dessus : choisis alors la nouvelle)"}.</p>`;
  return `<ol class="st-steps vg-steps">${VOICE_STEPS[plat].map(([l, o, t]) => `<li><span>${vgRow(l, o)}<span class="vg-say">${t}</span></span></li>`).join("")}</ol>
    <p class="st-tip">${plat === "ios" ? "<b>Astuce :</b> tape « Lire et énoncer » dans la recherche, en haut des Réglages." : "<b>Les menus changent selon la marque</b>, mais la fin du chemin (roue dentée, données vocales, langue) est la même partout."}
      Le téléchargement est assez gros : mieux vaut être en Wi-Fi.</p>
    <p class="vg-after"><b>Ensuite</b>, ferme et rouvre l'app. <b>Rien d'autre à changer</b> : elle prend toute seule la meilleure voix belge${inStory ? "" : " (sauf si tu as choisi une voix toi-même dans la liste au-dessus : choisis alors la nouvelle)"}.</p>`;
}
// Thuis propose aussi « Ordinateur »
let vgPlat = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.userAgent)) ? storyPlat : "pc";
const stSeg = () => `<div class="st-seg" role="group" aria-label="Type d'appareil">${[["ios", "iPhone"], ["android", "Android"]].map(([k, l]) => `<button data-st-plat="${k}" class="${storyPlat === k ? "on" : ""}" aria-pressed="${storyPlat === k}">${l}</button>`).join("")}</div>`;
// Nouveau venu (rien répondu encore) : l'histoire finit sur la graine ; sinon, sur « tes plantes t'attendent »
const freshStart = () => !state.history.length && !Object.keys(state.srs).length;
function storyScreens() {
  const fresh = freshStart(), installed = standalone;
  const S = [
    { id: "mission", mood: "talk", wave: true, size: "big",
      nl: "Dag! Ik ben Moeke Tulp. Ik heb jou nodig om voor mijn zaadjes te zorgen. Zo worden het echte planten!",
      fr: "Bonjour ! Je suis Moeke Tulp. J'ai besoin de toi pour t'occuper de mes graines et en faire de vraies plantes.",
      card: () => `<h2>Ta mission</h2>
        <p>Chaque réponse est une goutte d'eau : plus tu t'exerces, plus mes graines grandissent.</p>
        <div class="st-eq"><span class="st-chip"><span class="w"><span class="het">het</span>&nbsp;zaadje ${speakBtn("het zaadje")}</span><small>la petite graine</small></span>
          <span class="st-chip"><span class="w">zorgen voor ${speakBtn("zorgen voor")}</span><small>s'occuper de</small></span></div>` },
    { id: "naam", mood: "talk",
      nl: "En jij, hoe heet jij?", fr: "Et toi, comment tu t'appelles ?",
      card: () => `<h2>Faisons connaissance</h2>
        <div class="own show st-name"><input type="text" id="st-name" maxlength="16" autocomplete="given-name" autocapitalize="words" enterkeyhint="next"
          placeholder="Typ je voornaam…" aria-label="Ton prénom" value="${esc(myName())}"></div>
        <div class="st-eq"><span class="st-chip total st-ikheet" id="st-ikheet" aria-live="polite">${ikHeet(myName())}</span></div>
        <p class="note">Ton prénom reste sur cet appareil. Moeke l'utilisera de temps en temps, et tu pourras le changer dans Thuis › Réglages.</p>
        <p class="st-noname"><button class="ghost" id="st-noname">Liever niet <span>(plutôt pas)</span></button></p>` },
    { id: "nom", mood: "awake",
      nl: () => `${myName() ? `Dag ${myName()}! ` : ""}Welkom in mijn tuin: de Oefentuin!`,
      fr: () => `${myName() ? `Bonjour ${myName()} ! ` : ""}Bienvenue dans mon jardin : l'Oefentuin !`,
      card: () => `<h2>Pourquoi « Oefentuin » ?</h2>
        <div class="st-eq"><span class="st-chip"><span class="w">oefenen ${speakBtn("oefenen")}</span><small>s'exercer</small></span><span class="st-op">+</span>
          <span class="st-chip"><span class="w"><span class="de">de</span>&nbsp;tuin ${speakBtn("de tuin")}</span><small>le jardin</small></span></div>
        <div class="st-eq"><span class="st-op">=</span><span class="st-chip total"><span class="w">Oefentuin ${speakBtn("de Oefentuin")}</span><small>le jardin où l'on s'exerce</small></span></div>
        <p>Comme une <b>speeltuin</b> (une aire de jeux) ou une <b>moestuin</b> (un potager). Ici, chaque mot que tu apprends fait pousser ta plante.</p>
        ${fresh ? "" : `<p class="note">Avant, l'app s'appelait Oefenhoek, « le coin où l'on s'exerce ».</p>`}` },
    !installed && { id: "installer", mood: "awake", size: "small",
      nl: "Zet mij op je startscherm. Dan ben ik altijd dichtbij.", fr: "Mets-moi sur ton écran d'accueil. Comme ça, je suis toujours tout près.",
      card: () => `<h2>Installe-moi comme une app</h2>${stSeg()}
        ${storyPlat === "ios" ? `<ol class="st-steps">
          <li><span>Ouvre ce site dans ton navigateur (Safari, Chrome…).</span></li>
          <li><span>Touche <span class="st-ico">${ST_ICON.share}</span> <b>Partager</b> : en bas dans Safari, en haut à droite dans Chrome.</span></li>
          <li><span>Touche <span class="st-ico">${ST_ICON.plus}</span> <b>Sur l'écran d'accueil</b> (parfois sous <b>En voir plus</b>).</span></li>
          <li><span>Confirme avec <b>Ajouter</b>, en haut à droite.</span></li></ol>
          <p class="st-tip"><b>Fais-le maintenant :</b> l'app installée ne reprend pas ce que tu as fait avant dans ton navigateur.</p>`
        : `<ol class="st-steps">
          <li><span>Ouvre ce site dans ton navigateur (Chrome, Samsung Internet…).</span></li>
          <li><span>Touche le menu <span class="st-ico">${ST_ICON.kebab}</span> (en haut à droite dans Chrome).</span></li>
          <li><span>Choisis <b>Installer l'application</b> ou <b>Ajouter à l'écran d'accueil</b>.</span></li></ol>
          <p class="st-tip"><b>Fais-le maintenant</b>, avant de commencer : ta plante grandira directement dans l'app.</p>`}` },
    { id: "marche", mood: "talk",
      nl: "Elke dag een beetje water, en je plantje groeit.", fr: "Chaque jour un peu d'eau, et ta petite plante grandit.",
      card: () => `<h2>Comment ça marche</h2><ul class="st-how">
        <li><span class="pic">${ST_ICON.drop}</span><p><b>Arrose ta plante chaque jour.</b> ${frNb(String(state.goal))} réponses par jour, et elle a assez d'eau. Les mots reviennent juste avant que tu les oublies.</p></li>
        <li><span class="pic">${ST_ICON.map}</span><p><b>Kaart, le village</b> : chaque lieu, un exercice. De markt pour les mots, Het station pour les verbes, Het café pour les expressions…</p></li>
        <li><span class="pic">${ST_ICON.home}</span><p><b>Thuis, la maison</b> : tes plantes sur le rebord de la fenêtre, et Mijn tuin pour les fleurs rempotées.</p></li>
        <li><span class="pic">${ST_ICON.cal}</span><p><b>Kalender</b> : tes jours d'affilée et les cours du jeudi.</p></li></ul>` },
    { id: "voix", mood: "talk",
      nl: "Download mijn Vlaamse stem, dan klink ik zoals in de les!", fr: "Télécharge ma voix flamande : je parlerai comme au cours !",
      // L'action d'abord (maquettes/voix-belge.html) : « c'est important », les étapes, puis l'écoute pour vérifier ; le pourquoi est replié
      card: () => `<p class="vg-imp">⚠️ C'est important</p><h2>Télécharge ma voix belge</h2>
        <p class="vg-lead">Sans elle, Moeke parle avec l'accent des Pays-Bas, ou comme un robot. C'est gratuit, et ça se fait une seule fois.</p>
        ${stSeg()}${voiceSteps(storyPlat, true)}
        <button class="ghost st-listen" data-say="Dag! Ik ben Moeke Tulp. Alles goed met jou?" ${nlVoice ? "" : "disabled"}>${ICON.speak}Écouter Moeke pour vérifier</button>
        <details class="vg-more"><summary>Pourquoi c'est important ?</summary>${voiceWhy()}</details>` },
    { id: "sauvegarde", mood: "wink",
      nl: "Ik woon in dit toestel. Maak af en toe een back-up!", fr: "J'habite dans cet appareil. Fais une sauvegarde de temps en temps !",
      card: () => `<h2>Ta progression</h2>
        <div class="st-save">${ST_ICON.phone}${ST_ICON.arrow}${ST_ICON.file}${ST_ICON.arrow}${ST_ICON.phone}</div>
        <p>Tout reste sur cet appareil : rien n'est envoyé sur internet.</p>
        <p>Si tu changes d'appareil, ou si tu supprimes l'app, garde une <b>sauvegarde</b> : Thuis › Réglages › Sauvegarde. Je te le rappellerai de temps en temps.</p>` },
    fresh ? { id: "graine", mood: "happy", wave: true, seed: true, last: "Planter ma graine",
      nl: "Hier is een zaadje van mij. Zorg er goed voor!", fr: "Voici une petite graine de moi. Prends-en bien soin !",
      card: () => `<h2>À toi de jouer</h2>
        <p>Ta graine pousse avec tes réponses : d'abord une pousse, puis des feuilles, et un jour une tulipe.</p>
        <p class="note">Tu pourras revoir cette histoire dans Thuis › Réglages.</p>` }
    : { id: "retour", mood: "happy", wave: true, last: "Retrouver mes plantes",
      nl: "Je plantjes wachten op jou!", fr: "Tes plantes t'attendent !",
      card: () => `<h2>Rien ne change pour toi</h2>
        <p>Tes plantes et ta progression sont toujours là. Elles continuent de pousser avec tes réponses.</p>
        <p class="note">Tu pourras revoir cette histoire dans Thuis › Réglages.</p>` }
  ];
  return S.filter(Boolean);
}
let storyAt = -1, storyList = [], talkTimer = 0;
// Au premier lancement, pas de « Passer » : l'accueil montre l'installation, la voix et la sauvegarde.
// Revue depuis Réglages (again = true), elle se passe.
function openStory(again = false) {
  if (document.querySelector(".story")) return;
  storyList = storyScreens(); storyAt = 0;
  const el = document.createElement("div");
  el.className = "story"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "L'histoire de Moeke Tulp");
  el.innerHTML = `<div class="st-top"><div class="st-dots" aria-hidden="true"></div>${again ? `<button class="st-skip">Passer</button>` : ""}</div>
    <div class="st-body"></div>
    <div class="st-foot"><button class="st-back" aria-label="Écran précédent">${ICON.back}</button><button class="cta st-next">${ST_NEXT}</button></div>`;
  document.body.append(el);
  for (const n of document.body.children) if (n !== el && n.tagName !== "SCRIPT") n.inert = true;
  document.documentElement.classList.add("story-open");
  if (again) el.querySelector(".st-skip").onclick = () => closeStory();
  el.querySelector(".st-back").onclick = () => { if (storyAt > 0) { storyAt--; renderStory(); } };
  el.querySelector(".st-next").onclick = () => { if (storyAt < storyList.length - 1) { storyAt++; renderStory(); } else closeStory(true); };
  el.addEventListener("click", e => { const b = e.target.closest("[data-st-plat]"); if (b) { storyPlat = b.dataset.stPlat; renderStory(false); } });
  // Glisser du doigt pour changer d'écran
  let x0 = null;
  const body = el.querySelector(".st-body");
  body.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  body.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 60) el.querySelector(dx < 0 ? ".st-next" : ".st-back").click(); });
  renderStory();
  el.querySelector(".st-next").focus({ preventScroll: true });
}
function renderStory(anim = true) {
  const el = document.querySelector(".story");
  if (!el) return;
  const S = storyList[storyAt], last = storyAt === storyList.length - 1;
  const nl = typeof S.nl === "function" ? S.nl() : S.nl, fr = typeof S.fr === "function" ? S.fr() : S.fr;
  el.querySelector(".st-dots").innerHTML = storyList.map((_, i) => `<i class="${i === storyAt ? "on" : i < storyAt ? "done" : ""}"></i>`).join("");
  const body = el.querySelector(".st-body");
  body.innerHTML = `<div class="st-hero ${S.size || ""}">${moekeSVG(S.mood, { wave: S.wave })}${S.seed ? plantSVG({ g: 0, mood: "happy", cls: "st-seed" }) : ""}</div>
    <div class="st-bubble"><p class="nl">${esc(nl)} ${speakBtn(nl)}</p><p class="fr">${frNb(fr)}</p></div>
    <section class="st-card">${S.card()}</section>`;
  if (S.id === "naam") bindStoryName(el);
  body.classList.remove("in");
  if (anim) { void body.offsetWidth; body.classList.add("in"); body.scrollTop = 0; }
  // Le « blabla » de Moeke à chaque nouvelle page (idée du 16 décembre) : elle se balance un peu pendant qu'elle parle
  if (anim) {
    const len = window.SFX?.talk?.(nl) || 0, mk = body.querySelector(".st-hero .moeke");
    clearTimeout(talkTimer);
    if (len && mk) { mk.classList.add("talk"); talkTimer = setTimeout(() => mk.classList.remove("talk"), len * 1000); }
  }
  el.querySelector(".st-back").hidden = storyAt === 0;
  el.querySelector(".st-next").innerHTML = last ? esc(S.last) : ST_NEXT;
}
// « Hoe heet jij? » : la réponse « Ik heet … » se remplit pendant qu'on tape ; « Liever niet » passe sans prénom
function bindStoryName(el) {
  if (!state.nameAsked) { state.nameAsked = 1; save(); }   // la question a été posée : Moeke ne la reposera pas sur la carte
  const inp = el.querySelector("#st-name"), chip = el.querySelector("#st-ikheet");
  inp.oninput = () => { state.name = cleanName(inp.value); chip.innerHTML = ikHeet(state.name); };
  inp.onchange = () => setMyName(inp.value);
  inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); inp.blur(); setMyName(inp.value); el.querySelector(".st-next").click(); } };
  el.querySelector("#st-noname").onclick = () => { setMyName(""); el.querySelector(".st-next").click(); };
}
function closeStory(finished = false) {
  window.SFX?.talkStop?.();
  const el = document.querySelector(".story");
  if (!el) return;
  stopSpeech();
  const planted = finished && storyList[storyAt]?.id === "graine";
  storyAt = -1;
  for (const n of document.body.children) n.inert = false;
  document.documentElement.classList.remove("story-open");
  el.classList.add("gone");
  setTimeout(() => el.remove(), 350);
  if (!state.story) { state.story = 1; save(); }
  if (planted) {
    const M = life().alive[0];
    if (M && !M.name) plantFlash = ["Hallo! Ik ben het zaadje van Moeke Tulp. Hoe heet ik?", "Coucou ! Je suis la graine de Moeke Tulp. Comment je m'appelle ?", "happy", "bounce"];
    sfx("water");
    if (view === "plant" && !inSession) VIEWS.plant();
  }
}
// Les touches pendant l'histoire : flèches, Échap
document.addEventListener("keydown", e => {
  if (storyAt < 0) return;
  const el = document.querySelector(".story");
  if (e.key === "Escape") { e.stopImmediatePropagation(); if (el?.querySelector(".st-skip")) closeStory(); }
  else if (e.key === "ArrowRight" && e.target.tagName !== "INPUT") { e.stopImmediatePropagation(); el?.querySelector(".st-next").click(); }
  else if (e.key === "ArrowLeft" && e.target.tagName !== "INPUT") { e.stopImmediatePropagation(); el?.querySelector(".st-back").click(); }
}, true);
// La voix belge peut arriver un peu après l'ouverture : on met l'écran de la voix à jour
if ("speechSynthesis" in window) {
  speechSynthesis.addEventListener?.("voiceschanged", () => { if (storyList[storyAt]?.id === "voix") setTimeout(() => renderStory(false), 0); });
  // Au retour des Réglages : on relit les voix du téléphone, pour prendre la nouvelle si l'iPhone la donne déjà
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loadVoice(); });
}

// ═════════════════════════ Le calendrier : saisons et cours du jeudi ═════════════════════════
// Pour tester : ?date=2026-12-24T19:00 simule un autre moment ; ?saison=winter|kerst|lente|zomer|herfst force une saison
const QS = (() => { try { return new URLSearchParams(location.search); } catch { return new URLSearchParams(); } })();
const FAKE_NOW = (() => { const q = QS.get("date"), d = q && new Date(q); return d && !isNaN(d) ? d : null; })();
const nu = () => FAKE_NOW ? new Date(FAKE_NOW) : new Date();
function seasonOf(d = nu()) {
  const f = QS.get("saison");
  if (f === "kerst") return { name: "winter", kerst: true };
  if (["winter", "lente", "zomer", "herfst"].includes(f)) return { name: f, kerst: false };
  const m = d.getMonth();
  return { name: m === 11 || m <= 1 ? "winter" : m <= 4 ? "lente" : m <= 7 ? "zomer" : "herfst", kerst: m === 11 || (m === 0 && d.getDate() <= 6) };
}

// Le cours : chaque jeudi de 17u45 à 20u45, sauf pendant les congés scolaires
const LES = { weekday: 4, start: [17, 45], end: [20, 45] };
// Premier cours de l'année (daté dans le carnet de notes). Ensuite, chaque jeudi hors congés compte, même en cas d'absence.
const LES_START = "2026-09-17";
// Congés de la Fédération Wallonie-Bruxelles (enseignement.be), du lundi au dimanche inclus
const VAKANTIES = [
  ["2026-10-19", "2026-11-01", "herfstvakantie", "congé d'automne", "le"],
  ["2026-12-21", "2027-01-03", "kerstvakantie", "vacances d'hiver", "les"],
  ["2027-02-22", "2027-03-07", "krokusvakantie", "congé de détente", "le"],
  ["2027-04-26", "2027-05-09", "lentevakantie", "vacances de printemps", "les"],
  ["2027-07-03", "2027-08-29", "grote vakantie", "vacances d'été", "les"],
  ["2027-10-25", "2027-11-07", "herfstvakantie", "congé d'automne", "le"],
  ["2027-12-27", "2028-01-09", "kerstvakantie", "vacances d'hiver", "les"],
  ["2028-02-28", "2028-03-12", "krokusvakantie", "congé de détente", "le"],
  ["2028-05-01", "2028-05-14", "lentevakantie", "vacances de printemps", "les"],
  ["2028-07-08", "2028-08-27", "grote vakantie", "vacances d'été", "les"]
];
// Jeudis fériés en dehors des congés
const FEESTDAGEN = { "2027-11-11": ["Wapenstilstand", "Armistice"], "2028-05-25": ["Hemelvaart", "Ascension"] };
// Les examens de la classe (annoncés par Christine), un jeudi de cours. lesson : la série « Réviser ».
// Le compte à rebours s'affiche dans les KX_DAYS jours avant, jusqu'à la fin du cours le jour même.
const EXAMENS = [{ day: "2027-01-21", fr: "l'examen écrit", wat: "lire, écouter, écrire · chapitres 1 à 3", lesson: "gram-examen" }];
const KX_DAYS = 60, KX_N = 15;
const PEN = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M13.5 7l3 3M4 20h7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
function klasExamen(t = nu()) {
  for (const E of EXAMENS) {
    const d = fromKey(E.day), dd = daysBetween(t, d);
    if (dd >= 0 && dd <= KX_DAYS && !(dd === 0 && t >= atTime(d, LES.end))) return { ...E, d, dd, during: dd === 0 && t >= atTime(d, LES.start) };
  }
  return null;
}
const MAANDEN = ["januari", "februari", "maart", "april", "mei", "juni", "juli", "augustus", "september", "oktober", "november", "december"];
const MAAND_KORT = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const DAGEN = ["zo", "ma", "di", "wo", "do", "vr", "za"];
const hm = ([h, m], fr) => fr ? `${h}\u00a0h\u00a0${String(m).padStart(2, "0")}` : `${h}u${String(m).padStart(2, "0")}`;
const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => { const x = midnight(d); x.setDate(x.getDate() + n); return x; };
applyMode(); planMode();   // jour ou nuit dès l'ouverture
const daysBetween = (a, b) => Math.round((midnight(b) - midnight(a)) / DAY);
const atTime = (d, [h, m]) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m);
const vakantieOf = d => { const k = dayKey(d); return VAKANTIES.find(([a, b]) => k >= a && k <= b) || null; };
const isLesDay = d => d.getDay() === LES.weekday && !vakantieOf(d) && !FEESTDAGEN[dayKey(d)];
const dateNl = d => `${d.getDate()} ${MAANDEN[d.getMonth()]}`;
const dateFr = d => `${d.getDate() === 1 ? "1er" : d.getDate()} ${MOIS[d.getMonth()]}`;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function nextLes(t = nu()) {
  for (let n = 0; n < 400; n++) {
    const d = addDays(t, n);
    if (isLesDay(d) && atTime(d, LES.end) > t) return { day: d, start: atTime(d, LES.start), end: atTime(d, LES.end) };
  }
  return null;
}
function lesInfo() {
  const t = nu(), L = nextLes(t);
  if (!L) return null;
  const dd = daysBetween(t, L.day), during = t >= L.start;
  const skipped = [];
  for (let n = 0; n < dd; n++) { const d = addDays(t, n); if (d.getDay() === LES.weekday && !isLesDay(d)) skipped.push(d); }
  const hist = new Set(state.history.filter(h => h.total > 0).map(h => h.date));
  const days = Array.from({ length: 7 }, (_, k) => addDays(L.day, k - 6));
  const afterLes = t.getDay() === LES.weekday && isLesDay(t) && t >= atTime(t, LES.end);
  const kx0 = klasExamen(t), kx = kx0 && kx0.day === dayKey(L.day) ? kx0 : null;   // le prochain cours est l'examen
  return { t, L, dd, during, skipped, vakNow: vakantieOf(t), afterLes, hist, days, practised: days.filter(d => hist.has(dayKey(d))).length, target: 5, kx };
}
function lesTexts(I) {
  const { L, dd, t } = I, v = I.vakNow;
  if (I.kx) {
    if (I.during) return ["Het examen is bezig", `tot ${hm(LES.end)}`, `Examen écrit en ce moment. Bonne chance !`];
    if (dd === 0) {
      const min = Math.ceil((L.start - t) / 60000);
      return ["Vandaag examen", min <= 90 ? (min === 1 ? "over 1 minuut" : `over ${min} minuten`) : `om ${hm(LES.start)}`, `Aujourd'hui à ${hm(LES.start, 1)} : ${I.kx.fr}. Bonne chance !`];
    }
    if (dd === 1) return ["Morgen examen", `om ${hm(LES.start)}`, `Demain : ${I.kx.fr}. Dors bien, tu vas y arriver !`];
    if (!v) return ["Volgende les: examen", `over ${dd} dagen`, `Prochain cours dans ${dd} jours : ${I.kx.fr}, le jeudi ${dateFr(L.day)}`];
  }
  if (I.during) return ["De les is bezig", `tot ${hm(LES.end)}`, `Cours en ce moment, jusqu'à ${hm(LES.end, 1)}`];
  if (dd === 0) {
    const min = Math.ceil((L.start - t) / 60000);
    return min <= 90 ? ["Vandaag les", min === 1 ? "over 1 minuut" : `over ${min} minuten`, min === 1 ? "Cours dans 1 minute" : `Cours dans ${min} minutes`] : ["Vandaag les", `om ${hm(LES.start)}`, `Aujourd'hui à ${hm(LES.start, 1)}`];
  }
  if (dd === 1) return ["Volgende les", `morgen om ${hm(LES.start)}`, `Demain à ${hm(LES.start, 1)}`];
  if (v) return [v[2], `les op ${dateNl(L.day)}`, `${cap(v[3])} : prochain cours le jeudi ${dateFr(L.day)}`];
  return ["Volgende les", `over ${dd} dagen`, `Prochain cours dans ${dd} jours, le jeudi ${dateFr(L.day)}`];
}
function skipTexts(s) {
  const v = vakantieOf(s[0]), f = FEESTDAGEN[dayKey(s[0])];
  if (s.length > 2) return [`Geen les tijdens de ${v[2]}`, `Pas de cours pendant ${v[4]} ${v[3]}.`];
  const why = v ? [v[2], v[3]] : [f[0], f[1]];
  if (s.length === 1) return [`Geen les op ${dateNl(s[0])} (${why[0]})`, `Pas de cours le ${dateFr(s[0])} (${why[1]}).`];
  const [a, b] = s, same = a.getMonth() === b.getMonth();
  return [`Geen les op ${same ? a.getDate() : dateNl(a)} en ${dateNl(b)} (${why[0]})`, `Pas de cours le ${same ? a.getDate() : dateFr(a)} ni le ${dateFr(b)} (${why[1]}).`];
}
// La bande de l'examen, sous la carte du prochain cours (Kalender)
function kxStrip(I) {
  const K = klasExamen(I.t);
  if (!K || K.during) return "";
  const nl = I.kx ? (K.dd === 0 ? "Veel succes vandaag!" : K.dd === 1 ? "Nog een laatste herhaling?" : "Klaar voor het examen?") : `Schriftelijk examen over ${K.dd} dagen`;
  const fr = I.kx ? `La forme, des textes à lire et à écouter : tout est dans « Het examen ».` : `${cap(K.fr)} le jeudi ${dateFr(K.d)} · ${K.wat}.`;
  return `<div class="exam-strip"><span class="ex-i" aria-hidden="true">${PEN}</span><div><b>${esc(nl)}</b><span>${frNb(fr)}</span></div><button class="kx-go" data-go="hetexamen">Préparer</button></div>`;
}
function lesCard(I, withStreak = true) {
  if (!I) return "";
  const d = I.L.day, [kicker, big, fr] = lesTexts(I), L = life();
  let note = "", days = I.days;
  if (I.skipped.length) {
    const [nl, f] = skipTexts(I.skipped);
    note = `<div class="les-note"><b>${esc(nl)}</b><span>${frNb(f)}</span></div>`;
    days = Array.from({ length: 7 }, (_, k) => addDays(I.t, k - 6));
  }
  return `<section class="les-card" aria-label="Prochain cours et jours arrosés">
    <div class="les-top"><div class="tear ${I.vakNow ? "off" : ""}${I.kx ? " exam" : ""}" aria-hidden="true"><span class="m">${MAAND_KORT[d.getMonth()]}</span><b>${d.getDate()}</b><span class="d">${I.during ? "nu bezig" : I.kx ? "examen" : `do · ${hm(LES.start)}`}</span></div>
      <div><p class="les-kicker">${esc(kicker)}</p><p class="les-big">${esc(big)}</p><p class="les-fr">${frNb(fr)}</p></div></div>
    ${note}${kxStrip(I)}${dropsRow(days)}${withStreak ? streakLine(L) : lessonsLine(I)}</section>`;
}
// ═════════════════════════ Le jeu de la plante : arroser, grandir, se protéger ═════════════════════════
// Chaque réponse est une goutte d'eau. 20 réponses (réglable) = plante arrosée : elle pousse d'un jour.
// 5 à 19 réponses = un peu d'eau : rien ne bouge. Moins de 5 = jour raté : elle a soif, et dès le 2e jour d'affilée elle perd 1 jour de pousse par jour
// (une plante en fleur garde sa fleur),
// sauf si le watertoren a de la réserve. Séchée après 3 semaines sans rien.
const BLOOM = 14, PARTIAL = 5, DRY_DAYS = 21, RESERVE_MAX = 3, EXAM_N = 20, EXAM_PASS = 16, EXAM_ERRS = EXAM_N - EXAM_PASS, EXAM_QCM = 3;   // à la 5e erreur, l'examen s'arrête
const todayKey = () => dayKey(nu());
const fromKey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const hash01 = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
// Même idée, avec un mélange final : deux jours qui se suivent donnent des tirages vraiment différents (graines, demandes)
const mix01 = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const PLANT_NAMES = {
  "Plantjes": ["Spruitje", "Bloemeke", "Knopke", "Pitteke", "Stekske", "Kiemke", "Zonneke", "Sterreke", "Pluimke", "Blaadje", "Tulpje", "Groentje"],
  "Vlaamse namen": ["Fientje", "Jefke", "Tuurke", "Lowieke", "Mieke", "Wannes", "Stafke", "Rikske", "Fonske", "Polleke", "Lieske", "Nelleke", "Pierke", "Warreke", "Trientje", "Gusteke", "Lotteke"],
  "Belgische lekkernijen": ["Kriekske", "Smoutebolleke", "Babbelutje", "Neuzeke", "Speculoosje", "Pralineke", "Wafeltje", "Frietje", "Spekske", "Pistoleeke", "Mattentaartje", "Bolleke"],
  "Lieve woordjes": ["Schatteke", "Muizeke", "Kapoentje", "Manneke", "Snoezeke", "Zoeteke", "Lieverdje"]
};
// Trois noms de trois familles. Un nom déjà proposé ne revient pas tant qu'il en reste d'autres dans sa famille,
// ceux qui sont affichés ne reviennent jamais au tirage suivant, et jamais le nom d'une plante du jardin.
const namesSeen = new Set();
function suggestNames(shown = []) {
  const taken = new Set([...(state.plants || []).map(p => p.name), ...shown].filter(Boolean).map(n => n.toLowerCase()));
  return shuffle(Object.keys(PLANT_NAMES)).slice(0, 3).map(c => {
    const free = PLANT_NAMES[c].filter(n => !taken.has(n.toLowerCase()));
    let fresh = free.filter(n => !namesSeen.has(n));
    if (!fresh.length) { free.forEach(n => namesSeen.delete(n)); fresh = free; }   // la famille a tout montré : on la remélange
    const n = fresh[Math.floor(Math.random() * fresh.length)];
    if (n) namesSeen.add(n);
    return n;
  }).filter(Boolean);
}
const allCount = () => items(LESSONS.map(l => l.id)).length;

// Les graines : la tulipe rose (la graine ordinaire, toujours offerte), puis les couleurs à gagner, tulipes et bégonias.
// id : ce qui est rangé dans state.seeds. Une tulipe garde sa couleur comme id (les graines d'avant le bégonia), un bégonia « begonia:couleur ».
const SEEDS = [
  ...[["#f28b9b", "roze", "rose"], ["#f6c945", "gele", "jaune"], ["#e5534b", "rode", "rouge"],
    ["#a98be0", "paarse", "violette"], ["#f6f0e4", "witte", "blanche"], ["#f39a4a", "oranje", "orange"]].map(([c, nl, fr]) => ({ id: c, kind: "tulp", c, nl, fr })),
  ...[["#e0453f", "rode", "rouge"], ["#f27a9a", "roze", "rose"], ["#f39a4a", "oranje", "orange"],
    ["#f6c945", "gele", "jaune"], ["#f6f0e4", "witte", "blanc"]].map(([c, nl, fr]) => ({ id: "begonia:" + c, kind: "begonia", c, nl, fr }))
];
const SEED0 = SEEDS[0].id, MAX_PLANTS = 3, QUEST_N = 10;
const seedOf = id => SEEDS.find(s => s.id === id) || SEEDS[0];
// La graine d'où vient une plante ou un pot (sa sorte et sa couleur)
const seedOfP = p => SEEDS.find(s => s.kind === (p?.kind || "tulp") && s.c === p?.color) || SEEDS.find(s => s.c === p?.color) || SEEDS[0];
// Les graines à gagner : une chance sur deux pour chaque sorte, puis une couleur au hasard (jamais la tulipe rose, qui est offerte)
const SEED_WIN = { tulp: SEEDS.filter(s => s.kind === "tulp" && s.id !== SEED0), begonia: SEEDS.filter(s => s.kind === "begonia") };
const winSeed = (r1, r2) => { const L = SEED_WIN[r1 < .5 ? "begonia" : "tulp"]; return L[Math.floor(r2 * L.length)]; };
// Les noms : « tulipe jaune », « Beau bégonia rouge », « een gele begonia »
const flowerFr = (S, size) => { const so = sortOf(S); return size === undefined ? `${so.fr} ${S.fr}` : `${cap((so.m ? SIZE_FR_M : SIZE_FR)[size])} ${so.fr} ${S.fr}`; };
const flowerNl = S => `een ${S.nl} ${sortOf(S).nl}`;
const newId = () => "p" + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
const cleanName = n => String(n || "").replace(/[<>&"]/g, "").trim().slice(0, 16);
// Ton prénom (facultatif, il reste sur l'appareil) : Moeke et les plantes l'utilisent de temps en temps
const myName = () => cleanName(state.name);
function setMyName(n) { state.name = cleanName(n); state.nameAsked = 1; save(); return state.name; }
const ikHeet = n => n ? `<span class="w">Ik heet ${esc(n)}.</span>${speakBtn(`Ik heet ${n}.`)}<small>je m'appelle ${esc(n)}.</small>` : `<span class="w">Ik heet…</span><small>je m'appelle…</small>`;
// Bonjour selon l'heure, avec ou sans prénom
function greeting(n = "") {
  const h = nu().getHours();
  if (h < 5) return n ? [`Nog wakker, ${n}?`, `Encore debout, ${n} ?`] : ["Nog wakker?", "Encore debout ?"];
  const [nl, fr] = h < 12 ? ["Goeiemorgen", "Bonjour"] : h < 14 ? ["Goeiemiddag", "Bonjour"] : h < 18 ? ["Goeienamiddag", "Bon après-midi"] : ["Goeienavond", "Bonsoir"];
  return [`${nl}${n ? ` ${n}` : ""}!`, `${fr}${n ? ` ${n}` : ""} !`];
}

// ── Les mises à jour de l'app (maquettes/mise-a-jour.html) ──
// On retient combien d'exercices de chaque sorte compte chaque leçon. S'il y en a plus à l'ouverture, c'est une mise à jour :
// la plante l'annonce et une carte dit quoi et où, jusqu'à ce qu'on les ait essayés (une semaine au plus).
// Seules les leçons cochées comptent ; une correction (même nombre) ou un retrait ne déclenchent rien.
const KINDS = ["vocab", "phrase", "trou", "qcm", "verbe"];
const KIND_FR = { vocab: ["mot", "mots"], phrase: ["expression", "expressions"], trou: ["phrase à compléter", "phrases à compléter"],
  qcm: ["question de grammaire", "questions de grammaire"], verbe: ["verbe", "verbes"] };
const NEWS_DAYS = 7, NEWS_N = 20;
const lessonCounts = l => [l.vocab, l.phrases, l.trous, l.qcm, l.verbes].map(a => (a || []).length);
function checkNews(t) {
  const n = allCount(), counts = Object.fromEntries(LESSONS.map(l => [l.id, lessonCounts(l)]));
  if (state.counts) {
    const add = {};
    for (const l of LESSONS) if (state.selected.includes(l.id)) {
      const was = state.counts[l.id] || [], d = counts[l.id].map((c, i) => Math.max(0, c - (was[i] || 0)));
      if (d.some(Boolean)) add[l.id] = d;
    }
    if (Object.keys(add).length) {
      // Une deuxième mise à jour avant d'avoir vu la première : on additionne
      if (newsOn()) for (const [id, d] of Object.entries(state.news.lessons || {})) add[id] = KINDS.map((_, i) => (add[id]?.[i] || 0) + (d[i] || 0));
      state.news = { date: t, n: Object.values(add).flat().reduce((a, b) => a + b, 0), lessons: add };
    }
  } else if (state.itemCount && n > state.itemCount) state.news = { date: t, n: n - state.itemCount };   // avant ce comptage : le total seulement
  if (JSON.stringify(state.counts) !== JSON.stringify(counts)) state.counts = counts;
  if (state.itemCount !== n) state.itemCount = n;
}
// Les nouveaux exercices pas encore posés (ajoutés en fin de liste, dans chaque leçon)
function newsItems() {
  const out = [];
  for (const [id, d] of Object.entries(state.news?.lessons || {})) {
    if (!state.selected.includes(id)) continue;
    const its = items([id]);
    KINDS.forEach((k, i) => { if (d[i]) out.push(...its.filter(it => it.kind === k).slice(-d[i])); });
  }
  return out.filter(isNew);
}
function newsOn() {
  const N = state.news;
  if (!N?.date || N.done || daysBetween(fromKey(N.date), nu()) >= NEWS_DAYS) return false;
  return !N.lessons || newsItems().length > 0;
}
// Mise à jour arrivée le jour d'un cours (« Ja! ») ou dans les deux jours qui suivent
const newsFromLes = () => Object.entries(state.les).some(([d, v]) => v === true && (x => x >= 0 && x <= 2)(daysBetween(fromKey(d), fromKey(state.news.date))));
function newsCard() {
  const N = state.news, ls = Object.keys(N.lessons || {}).filter(id => state.selected.includes(id)).map(id => LESSONS.find(l => l.id === id)).filter(Boolean);
  const tot = KINDS.map((_, i) => ls.reduce((a, l) => a + (N.lessons[l.id][i] || 0), 0)), n = N.lessons ? tot.reduce((a, b) => a + b, 0) : N.n;
  return `<section class="card ask news-card" id="news-card"><p class="big">Nieuw in de Oefentuin!</p>
    <p class="fr">${frNb(n > 1 ? `${n} nouveaux exercices sont arrivés${ls.length ? " :" : "."}` : `Un nouvel exercice est arrivé${ls.length ? " :" : "."}`)}</p>
    ${ls.length ? `<ul class="news-list">${KINDS.map((k, i) => tot[i] ? `<li><b>${tot[i]}</b> ${KIND_FR[k][tot[i] > 1 ? 1 : 0]}</li>` : "").join("")}</ul>
    <p class="fr news-where">${frNb(`Dans ${et(ls.map(l => `« ${l.titre} »`))}.`)}</p>` : ""}
    <div class="row"><button class="cta" id="news-go">Les découvrir</button><button class="ghost" id="news-later">Plus tard</button></div>
    <p class="note">Ils arrivent aussi tout seuls dans tes séances.</p></section>`;
}
// « Les découvrir » : une séance qui commence par les nouveautés ; ensuite, la carte s'en va
function startNews() {
  const fresh = shuffle(newsItems()).slice(0, NEWS_N);
  state.news.done = true; save("profil");
  if (fresh.length) runSession(buildQueue(fresh, []), items(), startDaily, "plant");
  else startDaily();
}

// ── Rattraper un cours manqué ──
// Si on a répondu « Nee » à « Was je in de les? » et que la mise à jour apporte des exercices de ce cours-là,
// la carte « Nieuw » devient « Rattrape le cours ». Sinon (« Ja! », pas de réponse, autre contenu) : carte « Nieuw » normale.
// Deux cours manqués : on nomme le plus récent (la séance prend toutes les nouveautés, celles du cours d'abord).
const MISS_DAYS = 14;
function missedLes() {
  const N = state.news;
  if (!N?.date || !N.lessons) return null;
  const its = newsItems();
  const days = Object.entries(state.les).filter(([d, v]) => v === false && d <= N.date && daysBetween(fromKey(d), fromKey(N.date)) <= MISS_DAYS).map(([d]) => d).sort().reverse();
  for (const d of days) { const mine = its.filter(it => coursOf(it) === d); if (mine.length) return { day: d, items: mine }; }
  return null;
}
const missFiche = M => LESSONS.some(l => (l.grammaire || []).some(f => f.cours === M.day));
function missCard(M) {
  const tot = KINDS.map(k => M.items.filter(it => it.kind === k).length);
  return `<section class="card ask news-card miss-card" id="news-card"><p class="big">Je hebt de les gemist? Geen erg!</p>
    <p class="fr">${frNb(`Tu as raté le cours ? Pas grave ! Rattrape le cours du jeudi ${dateFr(fromKey(M.day))} :`)}</p>
    <ul class="news-list">${KINDS.map((k, i) => tot[i] ? `<li><b>${tot[i]}</b> ${KIND_FR[k][tot[i] > 1 ? 1 : 0]}</li>` : "").join("")}</ul>
    <div class="row"><button class="cta" id="miss-go">Rattraper</button><button class="ghost" id="news-later">Plus tard</button></div>
    ${missFiche(M) ? `<p class="row prep-row"><button class="ghost" id="miss-fiche">${BOOK}La fiche de grammaire</button></p>` : ""}</section>`;
}
function startMiss() {
  const M = missedLes();
  if (!M) return startNews();
  const fresh = [...shuffle(M.items), ...shuffle(newsItems().filter(it => !M.items.includes(it)))].slice(0, NEWS_N);
  state.news.done = true; save("profil");
  runSession(buildQueue(fresh, []), items(), startDaily, "plant", { miss: true });
}
// La fiche du cours manqué : De bib, la fiche ouverte
function openMissFiche() {
  const M = missedLes();
  go("bib");
  const f = M && document.querySelector(`details.fiche[data-cours="${M.day}"]`);
  if (f) { f.open = true; f.scrollIntoView({ block: "start" }); }
}

// Au premier lancement, la plante démarre au stade qui correspond au niveau déjà atteint
function initPlant() {
  const t = todayKey(), was = JSON.stringify([state.plants, state.gifts, state.itemCount, state.counts, state.news]);
  // Étape 2 : une seule plante → une liste de plantes (le passé reste identique)
  if (state.plant && !state.plants) {
    const P = state.plant;
    state.plants = [{ id: "p1", ...P, start: P.born }];
    state.gifts = state.gifts.map(g => g.includes("|") ? g : g + (g >= P.born ? "|p1" : "|old"));
  }
  delete state.plant;
  if (!state.plants) {
    const lvl = levelOf(state.xp).lvl;
    state.plants = [{ id: newId(), name: "", born: t, start: t, g0: !state.xp ? 0 : lvl >= 10 ? 12 : lvl >= 6 ? 9 : lvl >= 3 ? 5 : 2, eng0: 0, color: SEED0 }];
    state.since ??= t;
    if (state.goal === 30) state.goal = 20;
  }
  state.since ??= t;
  // Nouveaux exercices depuis la dernière visite : l'app a été mise à jour (voir checkNews)
  checkNews(t);
  if (JSON.stringify([state.plants, state.gifts, state.itemCount, state.counts, state.news]) !== was) save("profil");
}

// Toute l'histoire du jardin, recalculée jour après jour depuis l'historique (rien ne peut se désynchroniser)
// Codes du jour : w arrosée · c cours du jeudi · p un peu d'eau · t protégée par la réserve · m ratée · ? cours sans réponse · "" aujourd'hui, pas encore
// Les réponses remplissent les plantes l'une après l'autre : la 1re reçoit les 20 premières, la 2e les 20 suivantes…
function simulate(until, now = nu()) {
  const tk = dayKey(now), PS = state.plants || [], H = {}, gifts = {}, codes = {}, found = [];
  for (const h of state.history) H[h.date] = h;
  for (const s of state.gifts) { const g = s.includes("|") ? s : `${s}|${PS[0]?.id}`; gifts[g] = (gifts[g] || 0) + 1; }
  const since = state.since || tk;
  const pending = k => state.les[k] === undefined && k >= since && isLesDay(fromKey(k)) && daysBetween(fromKey(k), now) <= 3;
  const firstH = state.history.reduce((m, h) => h.total > 0 && (!m || h.date < m) ? h.date : m, null);
  const first = [firstH, since, ...PS.map(p => p.born)].filter(Boolean).sort()[0] || tk;
  const S = PS.map(P => ({ P, id: P.id, g: P.g0 || 0, eng: P.eng0 || 0, thirst: P.t0 || 0, dry: P.dry0 || 0, dried: !!P.dried0, bloomed: P.b0 || null, today: "" }));
  let reserve = 0, run = 0, best = 0, sinceEng = 0;
  for (let d = fromKey(first), k = first, guard = 0; k <= until && guard < 4000; d = addDays(d, 1), k = dayKey(d), guard++) {
    const isToday = k === tk, h = H[k], t = h ? h.total : 0, goal = h?.goal || state.goal;
    let c;
    if (state.les[k] === true) c = "c";
    else if (t >= goal) c = "w";
    else if (isToday) c = t >= PARTIAL ? "p" : "";
    else if (t >= PARTIAL) c = "p";
    else if (pending(k)) c = "?";
    else if (reserve > 0) { reserve--; c = "t"; }
    else c = "m";
    codes[k] = c;
    const wet = c === "w" || c === "c";
    if (wet) best = Math.max(best, ++run); else if (c === "m") run = 0;
    // L'engrais : au hasard (mais toujours le même pour un jour donné), environ une fois par semaine
    if (wet && k >= since && (++sinceEng >= 8 || (run >= 3 && hash01(k + since) < .08))) { found.push(k); sinceEng = 0; }
    let slot = 0;
    for (const s of S) {
      if (k < s.P.born || s.dried) continue;
      const need = goal * slot++;
      const mine = c === "c" ? "w" : t >= need + goal ? "w" : t >= need + PARTIAL ? "p" : isToday ? "" : c === "?" || c === "t" ? "t" : "m";
      if (isToday) { s.today = c === "c" ? "c" : mine; s.dryStart = s.dry; }   // dryStart : ses jours sans eau au début de la journée (pour le réveil)
      if (mine === "w") { s.g = Math.min(BLOOM, s.g + 1); s.thirst = 0; s.dry = 0; }
      else if (mine === "p") { s.thirst = isToday ? Math.max(0, s.thirst - 1) : 0; s.dry = 0; }
      else if (mine === "m") {
        s.thirst = Math.min(3, s.thirst + 1);
        // Le 1er jour sans eau, elle a seulement soif ; ensuite elle perd 1 jour de pousse par jour. Une fleur garde sa fleur.
        if (++s.dry >= 2 && s.g < BLOOM) s.g = Math.max(Math.min(s.g, 1), s.g - 1);
        if (s.dry >= DRY_DAYS) s.dried = true;
      }
      for (let n = gifts[`${k}|${s.id}`] || 0; n > 0; n--) { s.eng = Math.min(2, s.eng + 1); s.g = Math.min(BLOOM, s.g + 1); }
      if (s.g >= BLOOM && !s.bloomed) s.bloomed = k;
    }
    // L'examen du watertoren, passé après l'arrosage du jour
    if (k >= since && (state.exams[k] || 0) >= EXAM_PASS) reserve = Math.min(RESERVE_MAX, reserve + 1);
  }
  return { codes, found, reserve, run, best, S };
}
let lifeMemo = null;
function life() {
  const now = nu(), tk = dayKey(now), key = `${state.updated}|${tk}|${state.goal}`;
  if (lifeMemo && lifeMemo.key === key) return lifeMemo.v;
  const { codes, found, reserve, run, best, S } = simulate(tk, now);
  const plants = S.map(s => ({ ...s, name: s.P.name, color: s.P.color, kind: s.P.kind, wet: s.today === "w" || s.today === "c" }));
  const alive = plants.filter(p => !p.dried), M = alive[0] || plants[0] || null;
  const today = codes[tk] || "";
  const bonus = state.quests.filter(q => q.r === "eng").length;
  const v = { plants, alive, main: M, g: M ? M.g : 0, eng: M ? M.eng : 0, thirst: M ? M.thirst : 0,
    dried: !alive.length, none: !plants.length, reserve, codes, streak: run, best, found, today, wet: today === "w" || today === "c",
    allWet: alive.length > 0 && alive.every(p => p.wet), next: alive.find(p => !p.wet) || null,
    stock: Math.max(0, found.length + bonus - state.gifts.length), foundToday: found.includes(tk),
    pendingLes: Object.keys(codes).filter(k => codes[k] === "?").pop() || null };
  lifeMemo = { key, v };
  return v;
}
const mainOf = () => life().main;
const pName = () => nmOf(mainOf());
const plantNow = (p = mainOf()) => p ? { g: p.g, eng: p.eng, thirst: p.thirst, dried: p.dried, color: p.color, kind: p.kind, drama: dramaOf(p) } : { g: 0, eng: 0, thirst: 0, dried: false, color: SEED0 };
const streak = () => life().streak;
// Jeudi, à partir de 17u45 : « Was je in de les vandaag? »
const askLesToday = () => { const t = nu(), k = dayKey(t); return isLesDay(t) && t >= atTime(t, LES.start) && state.les[k] === undefined && k >= (state.since || k); };
function examState(L = life()) {
  if (state.exams[todayKey()] !== undefined) return "done";
  if (!L.wet) return "locked";
  if (items().filter(it => !isNew(it)).length < EXAM_N) return "few";
  return L.reserve >= RESERVE_MAX ? "full" : "ready";
}
function plantStage(p = mainOf()) {
  if (!p) return ["geen plantje", "pas de plante"];
  if (p.dried) return ["verdroogd", "toute sèche"];
  if (p.g === 0) return ["een zaadje", "une graine"];
  if (p.g === 1) return ["een kiemplantje", "une petite pousse"];
  if (p.g < 11) { const n = 2 + Math.min(6, Math.floor(p.g / 2)); return [`een jong plantje met ${n} blaadjes`, `une jeune plante, ${n} feuilles`]; }
  if (p.g < BLOOM) return ["een knopje", "un bouton de fleur"];
  const so = sortOf(p);
  return [`een ${SIZE_NL[p.eng]}e ${so.nl}`, so.m ? `un ${SIZE_FR_M[p.eng]} ${so.fr}` : `une ${SIZE_FR[p.eng]} ${so.fr}`];
}

// ── Planter, rempoter, composter ──
function plantSeed(id = SEED0, fromStock = false) {
  const L = life(), t = todayKey(), S = seedOf(id);
  if (fromStock) { const i = state.seeds.indexOf(id); if (i < 0 || L.alive.length >= MAX_PLANTS) return false; state.seeds.splice(i, 1); }
  // Une graine ordinaire remplace les plantes séchées quand il n'en reste aucune en vie
  const first = !L.alive.length;
  if (first) state.plants = [];
  state.plants.push({ id: newId(), name: "", born: t, start: t, g0: 0, eng0: 0, color: S.c, ...(S.kind !== "tulp" ? { kind: S.kind } : {}) });
  save("profil");
  plantFlash = first ? ["Hallo! Ik ben een nieuw zaadje. Hoe heet ik?", "Coucou ! Je suis une nouvelle graine. Comment je m'appelle ?", "happy", "bounce"]
    : ["Joepie, een nieuw zaadje! Hoe zullen we het noemen?", "Youpi, une nouvelle graine ! Comment on l'appelle ?", "happy", "bounce"];
  return true;
}
// Retirer une plante sans changer le passé des autres : on « fige » leur état au début de la journée
function removePlant(id) {
  const t = todayKey(), y = dayKey(addDays(nu(), -1)), { S } = simulate(y);
  state.plants = state.plants.filter(p => p.id !== id).map(p => {
    const s = S.find(x => x.id === p.id);
    return !s || p.born > y ? p : { ...p, born: t, g0: s.g, eng0: s.eng, t0: s.thirst, dry0: s.dry, dried0: s.dried, b0: s.bloomed };
  });
}
function repot(id) {
  const p = life().plants.find(x => x.id === id);
  if (!p || p.dried || p.g < BLOOM) return false;
  const start = p.P.start || p.P.born, t0 = fromKey(start).getTime();
  // Les leçons que tu étudiais pendant qu'elle grandissait : ses futures quêtes porteront dessus
  const les = [...new Set(Object.entries(state.srs).filter(([, v]) => (v.last || 0) >= t0).map(([k]) => lessonOfKey(k)))].filter(l => LESSONS.some(x => x.id === l));
  state.pots.push({ id, name: p.name || sortOf(p).def, color: p.color, ...(p.kind ? { kind: p.kind } : {}), start, bloomed: p.bloomed || todayKey(), potted: todayKey(), size: p.eng, les });
  removePlant(id);
  delete state.later[id];
  save("profil");
  // Plus rien ne pousse : une graine ordinaire, offerte
  if (!life().alive.length) { plantSeed(SEED0); return "seed"; }
  return true;
}
function compost(id) { removePlant(id); save("profil"); }
function renamePlant(id, n) {
  n = cleanName(n); if (!n) return false;
  const P = state.plants.find(p => p.id === id) || state.pots.find(p => p.id === id);
  if (!P) return false;
  P.name = n; save("profil"); return true;
}

// ── La maison : les plantes rempotées demandent parfois de l'eau ou de l'engrais ──
function potState(pot, tk = todayKey()) {
  const done = state.quests.filter(q => q.p === pot.id);
  const waters = done.filter(q => q.kind === "water").length;
  const engs = done.filter(q => q.kind === "eng").length;   // les engrais demandés à la maison (ceux de la pousse sont déjà dans pot.size)
  const size = Math.min(2, (pot.size || 0) + Math.floor(waters / 3) + engs);
  const last = done.reduce((m, q) => q.d > m ? q.d : m, pot.potted);
  const ask = dayKey(addDays(fromKey(last), 4 + Math.floor(mix01(pot.id + last) * 3)));   // tous les 4 à 6 jours
  const asking = tk >= ask;
  const kind = size < 2 && mix01(pot.id + ask + "k") < .35 ? "eng" : "water";
  return { size, waters, asking, kind, ask, wait: asking ? daysBetween(fromKey(ask), fromKey(tk)) : 0, toGrow: size >= 2 ? 0 : 3 - waters % 3 };
}
const potsAsking = () => state.pots.filter(p => potState(p).asking);
// La récompense d'une quête : une graine, un engrais, ou simplement un merci (toujours la même pour un jour donné)
function questReward(pot, k) {
  const h = mix01(pot.id + k + "r");
  return h < .35 ? "seed:" + winSeed(mix01(pot.id + k + "s"), mix01(pot.id + k + "c")).id : h < .55 ? "eng" : "";
}
function finishQuest(pot, kind) {
  const k = todayKey(), before = potState(pot);
  const r = kind === "water" ? questReward(pot, k) : "";
  state.quests.push({ p: pot.id, d: k, kind, r });
  if (r.startsWith("seed:")) state.seeds.push(r.slice(5));
  save("profil");
  return { r, grew: potState(pot).size > before.size };
}
function startQuest(id) {
  const pot = state.pots.find(p => p.id === id);
  if (!pot || !potState(pot).asking) return;
  const seen = items(LESSONS.map(l => l.id)).filter(it => !isNew(it));
  const own = seen.filter(it => (pot.les || []).includes(it.lesson.id));
  const picked = shuffle(own).slice(0, QUEST_N);
  if (picked.length < QUEST_N) picked.push(...shuffle(seen.filter(it => !picked.includes(it))).slice(0, QUEST_N - picked.length));
  if (!picked.length) return;
  sessPlant = pot;
  runSession(picked.map(it => ({ it })), items(), null, "thuis", { quest: id });
}
function giveEngrais(id) {
  const L = life(), p = L.plants.find(x => x.id === id), pot = !p && state.pots.find(x => x.id === id);
  if (L.stock < 1) return false;
  if (p && (engFull(p) || engWait(p.id))) return false;
  if (pot && !(potState(pot).asking && potState(pot).kind === "eng" && potState(pot).size < 2)) return false;
  if (!p && !pot) return false;
  state.gifts.push(`${todayKey()}|${id}`); state.engSeen = todayKey();
  if (pot && potState(pot).asking && potState(pot).kind === "eng") state.quests.push({ p: id, d: todayKey(), kind: "eng", r: "" });
  save("profil");
  const N = life(), q = N.plants.find(x => x.id === id), nm = (q || pot).name;
  plantFlash = pot ? [`Mmm, plantenvoeding! Mijn bloem is nu ${SIZE_NL[potState(pot).size]}.`, `Miam, de l'engrais ! Ma fleur est maintenant ${SIZE_FR[potState(pot).size]}.`, "happy", "bounce", id]
    : q.g >= BLOOM ? [`Mmm, plantenvoeding! Mijn bloem is nu ${SIZE_NL[q.eng]}.`, `Miam, de l'engrais ! Ma fleur est maintenant ${q.eng >= 2 ? "magnifique" : "plus belle"}.`, "happy", "bounce", id]
    : [`Mmm, plantenvoeding! ${q === N.main ? "Ik groei" : nm + " groeit"} een beetje sneller.`, `Miam, de l'engrais ! ${q === N.main ? "Je grandis" : nm + " grandit"} un peu plus vite.`, "happy", "bounce", id];
  return true;
}
// Une graine trouvée en fin de séance, au hasard : 1 chance sur 7 par séance terminée,
// au plus tard une toutes les 8 séances, et la toute première au bout de 3
const SEED_P = 1 / 7, SEED_MAX = 8, SEED_FIRST = 3;
function maybeSeed() {
  state.seedN = (state.seedN || 0) + 1;
  if (!(state.seedN >= SEED_MAX || (!state.seedEver && state.seedN >= SEED_FIRST) || Math.random() < SEED_P)) return null;
  const s = winSeed(Math.random(), Math.random());
  state.seeds.push(s.id); state.seedN = 0; state.seedEver = true;
  return s;
}

// Gouttes, château d'eau, étoile, sac d'engrais
const DROP = "M7 1.2C5 4.4 2.2 7.2 2.2 10.4a4.8 4.8 0 0 0 9.6 0C11.8 7.2 9 4.4 7 1.2z";
function drop(kind) {
  if (kind === "full") return `<svg class="drop" viewBox="0 0 14 16" aria-hidden="true"><path d="${DROP}" fill="#5aa7e0"/><path d="M4.8 10.6q0-1.9 1.5-3.4" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" opacity=".75"/></svg>`;
  if (kind === "half") { const id = "dh" + (++uid); return `<svg class="drop" viewBox="0 0 14 16" aria-hidden="true"><defs><clipPath id="${id}"><rect x="0" y="9.4" width="14" height="8"/></clipPath></defs><path d="${DROP}" fill="none" stroke="#5aa7e0" stroke-width="1.3"/><path d="${DROP}" fill="#5aa7e0" clip-path="url(#${id})"/></svg>`; }
  return `<svg class="drop" viewBox="0 0 14 16" aria-hidden="true"><path d="${DROP}" fill="none" stroke="var(--empty)" stroke-width="1.3" stroke-dasharray="${kind === "miss" ? "2 1.7" : "none"}"/></svg>`;
}
const TOWER_I = `<svg class="drop" viewBox="0 0 14 16" aria-hidden="true"><rect x="1.5" y="1.5" width="11" height="6.4" rx="2.6" fill="#5aa7e0"/><path d="M5.2 7.9h3.6l1.2 7H4z" fill="#a9cbe6"/></svg>`;
const STAR = `<svg class="drop" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.2l2 4.2 4.5.6-3.3 3.1.8 4.5L8 11.4l-4 2.2.8-4.5L1.5 6l4.5-.6z" fill="#f2c14e"/></svg>`;
const BAG = `<svg class="bag" viewBox="0 0 60 70" aria-hidden="true"><path d="M10 16h40l4 50H6z" fill="#d9b580"/><path d="M10 16l4-7 4 7 4-7 4 7 4-7 4 7 4-7 4 7 4-7 4 7z" fill="#c99d63"/><circle cx="30" cy="41" r="12.5" fill="#fbf6ec"/><path d="M30 50c-5 0-7-3.4-7-7.2 4.2 0 7 2.4 7 7.2zm0 0c0-5.4 2.8-8.4 7.2-8.4 0 4.2-2.4 8.4-7.2 8.4z" fill="#5f9e6e"/></svg>`;
const dayIcon = c => c === "c" ? STAR : c === "t" ? TOWER_I : drop(c === "w" ? "full" : c === "p" ? "half" : c === "m" ? "miss" : "empty");
const DAY_FR = { w: "arrosée", c: "jour de cours", p: "un peu d'eau", t: "protégée par la réserve", m: "sans eau", "?": "cours : réponse attendue", "": "pas encore arrosée" };
// ── L'arrosoir (maquette : maquettes/arrosoir.html) : chaque réponse y verse un peu d'eau ;
// à l'objectif du jour (20), il se renverse sur la plante, puis c'est le tour de la suivante. Le trait = 5 réponses (un peu d'eau).
function canSVG(level, goal = state.goal) {
  const H = 50, top = 82 - H;
  return `<svg class="can-svg" viewBox="0 0 100 92" aria-hidden="true">
    <defs><clipPath id="can-clip"><path d="M42 32h44l-4 50H46z"/></clipPath></defs>
    <path class="can-in" d="M64 4c1.8 2.6 2.7 4.1 2.7 5.2a2.7 2.7 0 0 1-5.4 0c0-1.1.9-2.6 2.7-5.2z" fill="#5aa7dc"/>
    <g class="can-tilt">
      <path d="M50 32c1-15 30-15 32 0" fill="none" stroke="#5f97b8" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M86 40c13 0 13 30-3 32" fill="none" stroke="#5f97b8" stroke-width="5" stroke-linecap="round"/>
      <path d="M46 66L14 36" stroke="#5f97b8" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="11" cy="33" rx="7" ry="4.2" transform="rotate(-48 11 33)" fill="#7fb0cf"/>
      <path d="M42 32h44l-4 50H46z" fill="#eaf4f9"/>
      <g clip-path="url(#can-clip)"><rect class="can-water" x="40" y="${top}" width="50" height="${H}" fill="#5aa7dc" style="transform:scaleY(${f2(level)})"/></g>
      <path d="M42 32h44l-4 50H46z" fill="none" stroke="#5f97b8" stroke-width="2.6" stroke-linejoin="round"/>
      ${PARTIAL < goal ? `<path d="M45 ${f2(82 - H * PARTIAL / goal)}h38" stroke="#2f6d93" stroke-width="1.6" stroke-dasharray="3 2.4"/>` : ""}
      <path d="M50 38v34" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    </g>
    <g class="can-stream" fill="#3f93d1"><path d="M-17 62v40" stroke="#5aa7dc" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/><circle cx="-17" cy="64" r="3.4"/><circle cx="-12" cy="64" r="2.8"/><circle cx="-22" cy="64" r="2.8"/><circle cx="-15" cy="64" r="2.4"/><circle cx="-20" cy="64" r="2.2"/></g>
  </svg>`;
}
// La plante qu'on arrose maintenant et où en est son arrosoir (c réponses sur goal)
function waterNow(L = life()) {
  const h = todayH(), goal = h.goal || state.goal, t = h.total;
  if (L.dried || !L.alive.length) return { done: true, goal, c: 0 };
  if (L.today === "c") return { done: true, goal, c: goal, p: L.alive[0] };
  const i = Math.floor(t / goal);
  if (i >= L.alive.length) return { done: true, goal, c: goal, p: L.alive[L.alive.length - 1] };
  return { p: L.alive[i], i, c: t - goal * i, goal };
}
const canLabel = w => w.done ? "✓" : `${w.c}/${w.goal}`;
const canBox = (w, cls = "") => `<span class="can ${cls}" role="img" aria-label="${w.done ? "arrosée pour aujourd'hui" : `${w.c} réponses sur ${w.goal}`}">${canSVG(w.done ? 0 : w.c / w.goal, w.goal)}<b class="can-n">${canLabel(w)}</b></span>`;
function setCan(box, level, label) {
  if (!box) return;
  box.querySelector(".can-water").style.transform = `scaleY(${f2(level)})`;
  box.querySelector(".can-n").textContent = label;
}
// Ce que dit la plante aux paliers d'eau : 1re, 5e, mi-chemin et dernière réponse. « kind » = son état au début de la journée.
const WATER_SAY = {
  first: { calm: [["Mmm, de eerste druppel!", "Mmm, la première goutte !"], ["Hé, daar is de gieter!", "Hé, voilà l'arrosoir !"]],
    soif: [["Ah, eindelijk water!", "Ah ! Enfin, de l'eau !"], ["Joepie, water! Ik had dorst.", "Youpi, de l'eau ! J'avais soif."]],
    drame: [["Water! Ik voel mijn blaadjes al!", "De l'eau ! Je sens déjà mes feuilles !"], ["Is dat… water? Ik ben gered!", "C'est… de l'eau ? Je suis sauvée !"]] },
  partial: { calm: [["Dat doet deugd!", "Ça fait du bien ! Avec ça, je ne perds rien aujourd'hui."], ["Al een beetje water, merci!", "Déjà un peu d'eau, merci ! Ma journée n'est plus perdue."]],
    drame: [["Hé, ik sta weer recht!", "Hé, je tiens de nouveau debout ! Avec ça, je ne perds rien aujourd'hui."]] },
  turn: { calm: [["Ik ben aan de beurt!", "C'est mon tour !"]], soif: [["Eindelijk mijn beurt! Ik heb zo'n dorst…", "Enfin mon tour ! J'ai tellement soif…"]] }
};
const waterKind = p => !p ? "calm" : p.dryStart >= 2 ? "drame" : p.dryStart >= 1 ? "soif" : "calm";
const pickOf = (a, n) => a[n % a.length];
function waterLine(L, total) {
  const goal = todayH().goal || state.goal, i = Math.ceil(total / goal) - 1, c = total - goal * i, p = L.alive[i];
  if (L.today === "c" || !p || total < 1) return null;
  const kind = waterKind(p), half = Math.round(goal / 2), n = total + (state.updated % 7);
  if (c === 1) return { p, c, line: pickOf(WATER_SAY.first[kind], n) };
  if (c === PARTIAL && PARTIAL < goal) return { p, c, line: pickOf(WATER_SAY.partial[kind === "drame" ? "drame" : "calm"], n) };
  if (c === half && half > PARTIAL && half < goal) return { p, c, line: pickOf([[`Halfweg! Nog ${goal - c} druppels.`, `À mi-chemin ! Encore ${goal - c} gouttes.`], ["De gieter is al half vol!", "L'arrosoir est déjà à moitié plein !"]], n) };
  if (c === goal) { const nx = L.alive[i + 1];
    return { p, c, pour: true, next: nx || null, line: nx ? [`Merci! Nu is ${nmOf(nx)} aan de beurt.`, `Merci ! Maintenant, c'est le tour de ${nmOf(nx)}.`] : ["Joepie, genoeg water voor vandaag!", "Youpi, assez d'eau pour aujourd'hui !"] }; }
  return null;
}
// La lumière en haut du château d'eau, dessinée depuis le sommet du toit : éteinte, allumée (l'examen t'attend),
// ou éteinte avec un petit drapeau vert (examen fait pour aujourd'hui)
function beacon(st, frame = "#c7ad8a", night = false, sc = 1) {
  const on = st === "ready" || st === "full", glass = on ? "#ffd54a" : night ? "#3a4752" : "#c9d3da";
  const halo = st === "ready" ? `<g class="beacon-halo"><circle cy="-3.9" r="6.2" fill="#ffd54a" opacity=".55"/><circle cy="-3.9" r="12" fill="#ffe08a" opacity=".32"/></g>
      <path class="beacon-ray" d="M-7.8 -3.9h-3.4M7.8 -3.9h3.4M-6 -9.6l-2.4-2.4M6 -9.6l2.4-2.4" stroke="#eea62a" stroke-width="1.5" stroke-linecap="round"/>`
    : st === "full" ? `<circle cy="-3.9" r="6.5" fill="#ffe08a" opacity=".4"/>` : "";
  const flag = st === "done" ? `<path d="M0 -9.6V-18" stroke="${frame}" stroke-width="1" stroke-linecap="round"/><path class="beacon-flag" d="M.4 -18L8 -15.4L.4 -12.8z" fill="#5fb87a"/>` : "";
  return `<g class="beacon ${st}"${sc !== 1 ? ` transform="scale(${sc})"` : ""}>${halo}<rect x="-4" y="-1.4" width="8" height="1.9" rx=".95" fill="${frame}"/>
    <rect x="-2.8" y="-6.7" width="5.6" height="5.4" rx="1.3" fill="${glass}" stroke="${frame}" stroke-width=".7"/>
    <path d="M-3.9 -6.5L0 -9.9L3.9 -6.5z" fill="${frame}"/>${flag}</g>`;
}
const TW_ARIA = { ready: ", la lumière est allumée : examen disponible", full: ", examen possible", done: ", examen fait aujourd'hui" };
function towerSVG(level, cls = "", bst = null) {
  const id = "tw" + (++uid), hf = 26 * level / 3;
  return `<svg class="tower ${cls}" viewBox="${bst ? "0 -26 90 156" : "0 0 90 130"}" aria-hidden="true"><ellipse cx="45" cy="125" rx="26" ry="3.5" fill="#000" opacity=".07"/>
    <path d="M36 58h18l7 66H29z" fill="#eadfcd"/><rect x="40.5" y="108" width="9" height="16" rx="4.5" fill="#b9a587"/><rect x="41.5" y="77" width="7" height="9" rx="3.5" fill="#cbb99c"/>
    <path d="M18 24Q45 3 72 24z" fill="#c7ad8a"/>${bst ? "" : `<circle cx="45" cy="8.5" r="2.4" fill="#c7ad8a"/>`}<rect x="12" y="22" width="66" height="40" rx="14" fill="#ddcbb0"/>
    <defs><clipPath id="${id}"><rect x="21" y="29" width="48" height="26" rx="9"/></clipPath></defs><rect x="21" y="29" width="48" height="26" rx="9" fill="#f4f8fb"/>
    <g clip-path="url(#${id})"><rect x="21" y="${f2(55 - hf)}" width="48" height="${f2(hf + 1)}" fill="#5aa7e0"/>${level ? `<path class="wave" d="M13 ${f2(55 - hf)}q4-2.4 8 0t8 0 8 0 8 0 8 0 8 0 8 0 8 0v4H13z" fill="#86c2ec"/>` : ""}</g>
    <path d="M63 37.7h3M63 46.3h3" stroke="#b8c7d3" stroke-width="1.4" stroke-linecap="round"/><rect x="21" y="29" width="48" height="26" rx="9" fill="none" stroke="#c9b597" stroke-width="2"/>${bst ? `<g transform="translate(45 13.5)">${beacon(bst, "#c7ad8a", false, 2)}</g>` : ""}</svg>`;
}
// Une ligne de 7 jours en gouttes
function dropsRow(days, now = nu()) {
  const L = life();
  return `<div class="drops-row">${days.map(x => {
    const k = dayKey(x), rel = daysBetween(now, x), c = rel > 0 ? null : L.codes[k];
    const les = isLesDay(x) && (rel > 0 || (rel === 0 && c !== "w" && c !== "c"));
    return `<div class="dd${rel === 0 ? " today" : ""}${rel > 0 ? " future" : ""}" title="${dateFr(x)} : ${les ? "cours" : rel > 0 ? "à venir" : DAY_FR[c] ?? "—"}">${les ? `<i class="les-dot">les</i>` : rel > 0 || c === undefined ? drop("empty") : dayIcon(c)}<span>${DAGEN[x.getDay()]}</span></div>`;
  }).join("")}</div>`;
}
// Numéro du cours de ce jour-là (0 avant le premier cours) et nombre de cours déjà terminés
function lessonNo(d) {
  const k = dayKey(d);
  if (k < LES_START) return 0;
  let n = 0;
  for (let x = fromKey(LES_START); dayKey(x) <= k; x = addDays(x, 1)) if (isLesDay(x)) n++;
  return n;
}
// Où on en est : « Le dernier cours du 17 décembre était le 12e cours » (pendant le cours : celui de ce soir)
const ordFr = n => n === 1 ? "1<sup>er</sup>" : `${n}<sup>e</sup>`;
const lessonsLine = I => {
  const prev = prevLes(I.t), n = prev ? lessonNo(prev) : 0;
  const txt = I.during ? `Le cours de ce soir est le <b>${ordFr(lessonNo(I.t))} cours</b>.`
    : n ? `Le dernier cours du ${dateFr(prev)} était le <b>${ordFr(n)} cours</b>.`
    : `Premier cours le jeudi ${dateFr(fromKey(LES_START))}.`;
  return `<p class="streak les-count"><span class="lc-main">${STAR}<span>${txt}</span></span></p>`;
};
const streakLine = L => `<p class="streak"><span><b>${L.streak} jour${L.streak > 1 ? "s" : ""} d'affilée</b></span><span>record : ${Math.max(L.best, L.streak)}</span></p>`;

// Ce que dit la plante à l'accueil : [nl, fr, humeur, animation]
let plantFlash = null;
function plantSays(L, I) {
  if (plantFlash) { const f = plantFlash; plantFlash = null; return f; }
  const t = nu(), h = t.getHours(), night = isNight(), k = dayKey(t), S = seasonOf(t), yest = L.codes[dayKey(addDays(t, -1))], M = L.main;
  const n = myName(), nv = n ? `, ${n}` : "";   // ton prénom, dans quelques phrases seulement
  if (L.none) return ["Hallo! Zullen we een zaadje planten?", "Coucou ! On plante une graine ?", "happy"];
  if (L.dried) return ["Oei… ik ben helemaal verdroogd. Zullen we opnieuw beginnen?", "Oh non… je suis toute sèche. On recommence ?"];
  const nameless = L.alive.find(p => !p.name);
  if (nameless === M) return ["Hallo! Hoe heet ik?", "Coucou ! Comment je m'appelle ?", "happy"];
  if (nameless) return ["Psst… het nieuwe zaadje heeft nog geen naam!", "Psst… la nouvelle graine n'a pas encore de nom !", "happy"];
  if (I?.during) return I.kx ? ["Veel succes! Je kan het!", "Bonne chance ! Tu peux le faire !", "happy", "bounce"] : ["Veel plezier in de les!", "Bon cours !", "happy", "bounce"];
  if (askLesToday()) return ["Dag! Was je in de les vandaag?", "Coucou ! Tu étais au cours aujourd'hui ?"];
  if (L.pendingLes) return ["Was je donderdag in de les?", "Tu étais au cours jeudi ?"];
  if (newsOn() && state.news.later !== k && daysBetween(fromKey(state.news.date), nu()) <= 1) return missedLes()
    ? ["Je was er niet donderdag? Ik heb de les voor je bewaard!", "Tu n'étais pas là jeudi ? Je t'ai gardé le cours !", "happy", "bounce"]
    : newsFromLes()
    ? ["Joepie, daar zijn ze al! Nieuwe oefeningen van de les!", "Youpi, ils sont déjà là ! De nouveaux exercices du cours !", "happy", "bounce"]
    : ["Joepie! De app is bijgewerkt. Nieuwe oefeningen!", "Youpi ! L'app a été mise à jour. De nouveaux exercices !", "happy", "bounce"];
  if (state.les[k] === true) return [`Amai, wat een dag${nv}! Ik kijk er al naar uit om samen te herhalen wat je vandaag geleerd hebt. De nieuwe woordjes komen er snel aan!`,
    `Waouh, quelle journée${nv} ! J'ai hâte de réviser avec toi ce que tu as appris aujourd'hui. Les nouveaux mots arrivent bientôt !`, "happy", "bounce"];
  // L'examen de la classe : la veille et le jour même, avant la soif et le reste
  if (I?.kx && I.dd === 0) return [`Veel succes vandaag${nv}! We duimen voor je!`, `Bonne chance aujourd'hui${nv} ! On croise les doigts pour toi !`, "happy", "bounce"];
  if (I?.kx && I.dd === 1) return ["Morgen examen! Nog een laatste herhaling?", "Examen demain ! Une dernière révision ?"];
  if (L.wet && L.next) return [`Ik heb genoeg water. Maar ${L.next.name} heeft nog dorst!`, `J'ai assez d'eau. Mais ${L.next.name} a encore soif !`, "happy"];
  if (M.g >= BLOOM && !night && state.later[M.id] !== k && dramaOf(M) < 2) return ["Ik ben volgroeid! Zet je me in een grote pot?", "J'ai fini de grandir ! Tu me mets dans un grand pot ?", "happy"];
  if (L.wet) return night && lateNight() ? [L.alive.length > 1 ? `Slaapwel${nv}! We hebben allemaal genoeg water.` : `Slaapwel${nv}! Morgen geven we weer water.`, L.alive.length > 1 ? `Bonne nuit${nv} ! Nous avons toutes assez d'eau.` : `Bonne nuit${nv} ! Demain, on arrose à nouveau.`, "sleepy"]
    : ["Ik heb genoeg water! Nog een reeks? Misschien zit er een zaadje in!", "J'ai assez d'eau ! Encore une série ? Il y a peut-être une graine dedans !", "happy"];
  if (L.today === "p") return ["Merci! Nog een beetje water en ik groei.", "Merci ! Encore un peu d'eau et je grandis."];
  const dr = dramaOf(M), left = DRY_DAYS - M.dry;
  if (dr === 4) return [`Mijn laatste wens: een glaasje water… Nog ${left} dag${left > 1 ? "en" : ""}.`, `Mon dernier vœu : un verre d'eau… Encore ${left} jour${left > 1 ? "s" : ""} sans eau et je sèche.`];
  if (dr === 3) return mix01(k + M.id) < .5 ? ["Ach! Ik bezwijk! Zeg aan de cactus dat ik hem graag zag…", "Ah ! Je succombe ! Dis au cactus que je l'aimais…"]
    : ["Ik zie een wit licht… Is dat de watertoren?", "Je vois une lumière blanche… C'est le château d'eau ?"];
  if (dr === 2) return ["Ik hang er maar slapjes bij… Een beetje water, alstublieft?", "Je suis toute molle… Un peu d'eau, s'il te plaît ?"];
  if (M.thirst >= 2) return ["Ik hang er maar slapjes bij… Geef je me wat water?", "Je suis toute molle… Tu me donnes un peu d'eau ?"];
  if (M.thirst === 1) return ["Oei, gisteren kreeg ik geen water… Ik heb dorst!", "Aïe, hier je n'ai pas eu d'eau… J'ai soif !"];
  if (yest === "t") return ["Je was er gisteren niet, maar ik heb uit de watertoren gedronken. Slim, hè!", "Tu n'étais pas là hier, mais j'ai bu dans le château d'eau. Malin, hein !", "happy"];
  if (I && I.dd === 0) return [`Vandaag les${nv}! Doe de groetjes aan de klas!`, `Cours aujourd'hui${nv} ! Passe le bonjour à la classe !`, "happy", "bounce"];
  if (I && I.dd === 1) return ["Morgen les! Nog een laatste herhaling?", "Cours demain ! Une dernière révision ?"];
  const pot = potsAsking()[0];
  if (pot && !night) return [`Psst… ${pot.name} vraagt iets, thuis.`, `Psst… ${pot.name} te demande quelque chose, à la maison.`];
  if (I?.vakNow && t.getDate() % 3 === 0) return ["Ik mis de klas een beetje… Gelukkig ben jij er om voor mij te zorgen.", "La classe me manque un peu… Heureusement que tu es là pour t'occuper de moi."];
  if (S.name === "winter" && t.getDate() % 4 === 1) return ["Brrr! Gelukkig heb ik mijn sjaal.", "Brrr ! Heureusement, j'ai mon écharpe."];
  if (S.name === "zomer" && !night && t.getDate() % 4 === 1) return ["Zalig, die zon!", "Le soleil, quel bonheur !", "happy"];
  if (night) return h >= 21 || h < 5 ? ["Nog wat water voor het slapengaan?", "Un peu d'eau avant d'aller dormir ?", "sleepy"]
    : ["Rustig aan… een paar vraagjes en ik heb water.", "Tout doux… quelques questions et j'ai de l'eau."];
  const greet = greeting(Math.random() < 1 / 2 ? n : "");   // une fois sur deux avec ton prénom
  return [`${greet[0]} Geef je me wat water?`, `${greet[1]} Tu me donnes un peu d'eau ?`];
}
const TICKLE = [["Hihi, dat kietelt!", "Hihi, ça chatouille !"], ["Allee, niet kietelen!", "Allez, ne me chatouille pas !"], ["Hé! Ik was aan het groeien!", "Hé ! J'étais en train de pousser !"],
  ["Nog eens? Hihi!", "Encore ? Hihi !"], ["Amai, wat ben jij grappig!", "Waouh, tu es drôle !"]];
let tickleN = 0;
function bindTickle(scope = $app) {
  scope.querySelectorAll("[data-tap]").forEach(el => el.onclick = () => {
    const svg = el.querySelector(".mascot");
    if (svg) { svg.classList.remove("wiggle", "bounce"); void svg.getBoundingClientRect(); svg.classList.add("wiggle"); }
    const b = el.closest("[data-plant]")?.querySelector(".bubble");
    if (b) { const [nl, fr] = TICKLE[tickleN++ % TICKLE.length]; b.innerHTML = `${esc(nl)}<small>${frNb(fr)}</small>`; }
  });
}

// Le sachet de graines, avec la fleur dessinée dessus (sa sorte, sa couleur)
function seedPacket(id, cls = "") {
  const S = seedOf(id), c = S.c, line = ` stroke="${mixHex(c, "#000000", .2)}" stroke-width=".7"`;
  const pic = S.kind === "begonia" ? `<g transform="translate(20 21.5) scale(.95)"><g transform="translate(0 7)">${flowerHead("begonia", c, line)}</g></g>`
    : `<g transform="translate(20 20.5) scale(.92)"><path d="${TULIP}" transform="translate(-12 -8)" fill="${c}"${line}/></g>`;
  return `<svg class="packet ${cls}" viewBox="0 0 40 50" aria-hidden="true"><path d="M5 6h30l-1.5 40H6.5z" fill="#efe3cc"/><path class="pk-top" d="M5 6l3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4z" fill="#dccaa8"/>
    <rect x="8" y="11" width="24" height="27" rx="5" fill="#fffaf0"/><path d="M20 36V24" stroke="#5f9e6e" stroke-width="2" stroke-linecap="round"/><path d="M20 32q-5-.6-6.6-4.8 4.8.4 6.6 4.8z" fill="#7fbf8f"/>
    <g class="pk-tulip">${pic}</g><path d="M10 41h20" stroke="#dccaa8" stroke-width="2" stroke-linecap="round"/></svg>`;
}
// Le sachet mystère : peut-être une graine au bout de la prochaine série
const mysteryPacket = () => `<svg class="packet mystery" viewBox="0 0 40 50" aria-hidden="true"><path d="M5 6h30l-1.5 40H6.5z" fill="#efe3cc"/><path d="M5 6l3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4z" fill="#dccaa8"/>
  <rect x="8" y="11" width="24" height="27" rx="5" fill="#fffaf0"/><text x="20" y="32.5" text-anchor="middle" font-size="22" font-weight="800" font-family="Fredoka, sans-serif" fill="#a86a22">?</text></svg>`;
const SEED_HINT = ` <span class="seed-hint" title="Peut-être une graine au bout !">${mysteryPacket()}</span>`;
const seedGroups = () => SEEDS.map(s => ({ ...s, n: state.seeds.filter(id => id === s.id).length })).filter(s => s.n);
const seedPicker = () => state.seeds.length ? `<p class="fr" style="margin-top:12px">Ou une graine de ta réserve :</p><div class="seed-pick">${seedGroups().map(s =>
  `<button class="ghost" data-plant-seed="${s.id}" data-stock="1">${seedPacket(s.id)}<span>${esc(cap(flowerFr(s)))}${s.n > 1 ? ` ×${s.n}` : ""}</span></button>`).join("")}</div>` : "";

// Les cartes qui demandent quelque chose : graine, nom, cours du jeudi, rempotage, engrais
function askCard(L) {
  const k = todayKey();
  if (!L.alive.length) {
    const dead = L.plants.find(p => p.dried);
    return `<section class="card ask"><p class="big">Een nieuw zaadje?</p><p class="fr">${frNb(dead ? `${dead.name || "Ta plante"} a séché après trois semaines sans eau. Une nouvelle graine t'attend, gratuite.` : "Une graine de tulipe t'attend, gratuite.")}</p>
      <div class="row"><button class="cta" data-plant-seed="${SEED0}">Planter une graine</button></div>${seedPicker()}</section>`;
  }
  const nameless = L.alive.find(p => !p.name);
  if (nameless) return `<section class="card ask" id="name-card" data-id="${nameless.id}"><p class="big">Hoe heet je plantje?</p><p class="fr">${nameless === L.main ? "Comment s'appelle ta plante ?" : `Comment s'appelle ${sortOf(nameless).m ? "ton nouveau" : "ta nouvelle"} ${esc(flowerFr(seedOfP(nameless)))} ?`}</p>
    <div class="names" id="names"></div><button class="reshuffle" id="shuffle">↻ Andere voorstellen</button>
    <div class="own" id="own"><input id="own-name" maxlength="16" autocomplete="off" placeholder="Typ een naam…" aria-label="Nom de la plante"><button class="cta" id="own-ok">Oké</button></div></section>`;
  const lesQ = askLesToday() ? [k, "Was je in de les vandaag?", "Tu étais au cours aujourd'hui ? (sur l'honneur)"]
    : L.pendingLes ? [L.pendingLes, "Was je donderdag in de les?", `Tu étais au cours le jeudi ${dateFr(fromKey(L.pendingLes))} ? (sur l'honneur)`] : null;
  if (lesQ) return `<section class="card ask"><p class="big">${esc(lesQ[1])}</p><p class="fr">${frNb(lesQ[2])}</p>
    <div class="row"><button class="cta" data-les="${lesQ[0]}" data-yes="1">Ja!</button><button class="ghost" data-les="${lesQ[0]}" data-yes="">Nee</button></div></section>`;
  if (newsOn() && state.news.later !== k) { const M = missedLes(); return M ? missCard(M) : newsCard(); }
  const ripe = L.alive.find(p => p.g >= BLOOM && state.later[p.id] !== k);
  if (ripe) { const nm = esc(ripe.name);
    return `<section class="card ask repot-card">${potSVG({ color: ripe.color, kind: ripe.kind, size: ripe.eng }, "happy", "mini")}<div><p class="big">${nm} is volgroeid!</p>
      <p class="fr">${frNb(`${ripe.name} a fleuri. Rempote-la dans un grand pot, à la maison : elle rejoindra Mijn tuin et ne séchera jamais${ripe.eng < 2 ? ", et sa fleur pourra encore grandir" : ""}. Sa place sera libre pour une nouvelle graine.`)}</p>
      <div class="row"><button class="cta" data-repot="${ripe.id}">Rempoter ${nm}</button><button class="ghost" data-later="${ripe.id}">Plus tard</button></div></div></section>`; }
  if (L.foundToday && L.stock > 0 && state.engSeen !== k) return engCard(L);
  if (backupDue()) return `<section class="card ask"><p class="big">Maak je even een back-up van mij?</p>
    <p class="fr">${frNb(`Garde une copie de ta progression dans un fichier, sur ton appareil ou dans ton espace en ligne : si tu changes d'appareil ou supprimes l'app, tu récupères tout.${state.backupAt ? ` Dernière sauvegarde : le ${dateFr(fromKey(state.backupAt))}.` : ""}`)}</p>
    <div class="row"><button class="cta" id="bk-ask">Sauvegarder</button><button class="ghost" id="bk-later">Plus tard</button></div>
    <button class="bk-never" id="bk-never">Ne plus me le proposer</button></section>`;
  return "";
}
// Les plantes qui peuvent encore profiter d'un engrais
// Une plante qui pousse reçoit au plus un engrais par semaine (pas d'abus !)
const ENG_DAYS = 7;
function engWait(id) {
  const last = state.gifts.filter(g => g.endsWith("|" + id)).map(g => g.split("|")[0]).sort().pop();
  return last ? Math.max(0, ENG_DAYS - daysBetween(fromKey(last), nu())) : 0;
}
const engWhen = id => { const w = engWait(id); return w === 1 ? "demain" : addDays(nu(), w).toLocaleDateString("fr-BE", { weekday: "long" }); };
const engFull = p => p.dried || (p.g >= BLOOM && p.eng >= 2);
const engTargets = L => L.alive.filter(p => !engFull(p) && !engWait(p.id));
function engCard(L) {
  const T = engTargets(L), week = !T.length && L.alive.some(p => !engFull(p));
  return `<section class="card ask eng-card" id="eng-card">${BAG}<p class="big">Een zakje plantenvoeding!</p>
  <p class="fr">${frNb(`Un sachet d'engrais : un jour de pousse en plus, et une fleur plus grosse (une fois par semaine et par plante).${L.stock > 1 ? ` Tu en as ${L.stock}.` : ""}${T.length ? "" : week ? " Tes plantes ont déjà eu leur engrais cette semaine : garde-le pour plus tard." : " Tes plantes sont déjà au maximum : garde-le pour la maison."}`)}</p>
  <div class="row">${T.map(p => `<button class="cta" data-eng="${p.id}">Donner à ${esc(nmOf(p))}</button>`).join("")}<button class="ghost" id="eng-keep">Garder</button></div></section>`;
}
function bindAsk(after) {
  const k = todayKey();
  $app.querySelectorAll("[data-plant-seed]").forEach(b => b.onclick = () => { if (plantSeed(b.dataset.plantSeed, !!b.dataset.stock)) after(); });
  const names = document.getElementById("names");
  if (names) {
    const id = document.getElementById("name-card").dataset.id;
    const setName = n => {
      if (!renamePlant(id, n)) return;
      n = cleanName(n);
      plantFlash = id === mainOf()?.id ? [`Hallo! Ik ben ${n}. Zorg je goed voor mij?`, `Coucou ! Je suis ${n}. Tu prendras bien soin de moi ?`, "happy", "bounce"]
        : [`Welkom, ${n}! Nu zijn we met ${life().alive.length}.`, `Bienvenue, ${n} ! Maintenant, nous sommes ${life().alive.length}. Les réponses arrosent les plantes l'une après l'autre.`, "happy", "bounce"];
      after();
    };
    const draw = () => {
      const shown = [...names.querySelectorAll("[data-n]")].map(b => b.dataset.n);
      names.innerHTML = suggestNames(shown).map(n => `<button data-n="${esc(n)}">${esc(n)}</button>`).join("") + `<button class="other" id="other">Andere naam…</button>`;
      names.querySelectorAll("[data-n]").forEach(b => b.onclick = () => setName(b.dataset.n));
      document.getElementById("other").onclick = () => { document.getElementById("own").classList.add("show"); document.getElementById("own-name").focus(); };
    };
    draw();
    document.getElementById("shuffle").onclick = draw;
    document.getElementById("own-ok").onclick = () => setName(document.getElementById("own-name").value);
    document.getElementById("own-name").onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); setName(e.target.value); } };
  }
  $app.querySelectorAll("[data-les]").forEach(b => b.onclick = () => {
    const day = b.dataset.les, yes = !!b.dataset.yes;
    state.les[day] = yes; save("profil");
    if (yes) { if (day !== k) plantFlash = ["Fijn! Dan telt de les als water.", "Super ! Alors le cours compte comme arrosage.", "happy", "bounce"]; confetti(); }
    else plantFlash = ["Geen erg! Dan geven we gewoon water met een paar oefeningen.", "Pas grave ! Alors on arrose avec quelques exercices."];
    after();
  });
  $app.querySelectorAll("[data-repot]").forEach(b => b.onclick = () => {
    const p = life().plants.find(x => x.id === b.dataset.repot);
    const r = p && repot(p.id);
    if (!r) return;
    plantFlash = r === "seed" ? [`Joepie! ${p.name} woont nu thuis, in een grote pot. En ik ben een nieuw zaadje. Hoe heet ik?`, `Youpi ! ${p.name} habite maintenant à la maison, dans un grand pot. Et moi, je suis une nouvelle graine. Comment je m'appelle ?`, "happy", "bounce"]
      : [`Joepie! ${p.name} woont nu thuis, in een grote pot.`, `Youpi ! ${p.name} habite maintenant à la maison, dans un grand pot. Tu la retrouves à Thuis.`, "happy", "bounce"];
    confetti(); after();
  });
  $app.querySelectorAll("[data-later]").forEach(b => b.onclick = () => {
    state.later[b.dataset.later] = k; save("profil");
    plantFlash = ["Goed, dan blijf ik nog even in de tuin.", "D'accord, je reste encore un peu au jardin. Mais n'oublie pas de m'arroser !"]; after();
  });
  document.getElementById("news-go")?.addEventListener("click", startNews);
  document.getElementById("miss-go")?.addEventListener("click", startMiss);
  document.getElementById("miss-fiche")?.addEventListener("click", openMissFiche);
  document.getElementById("news-later")?.addEventListener("click", () => {
    state.news.later = k; save("profil");
    plantFlash = ["Oké, dan oefenen we ze later.", "D'accord, on les travaillera plus tard. Je te les remontre demain."]; after();
  });
  document.getElementById("bk-ask")?.addEventListener("click", async () => {
    if (!(await saveBackupFile())) return;
    plantFlash = ["Dankjewel! Nu ben ik veilig.", "Merci ! Maintenant, je suis en sécurité. Je te le redemanderai dans un mois.", "happy", "bounce"]; after();
  });
  document.getElementById("bk-later")?.addEventListener("click", () => {
    state.backupLater = k; save();
    plantFlash = ["Oké, een andere keer.", "D'accord, une autre fois. Je te le redemanderai dans une semaine."]; after();
  });
  document.getElementById("bk-never")?.addEventListener("click", () => {
    if (!confirm(BACKUP_NEVER_WARN)) return;
    state.backupNever = true; save();
    plantFlash = ["Oké, ik vraag het niet meer.", "D'accord, je ne te le demanderai plus. Tu peux toujours sauvegarder dans Thuis › Réglages › Sauvegarde."]; after();
  });
  bindEng(after);
}

// ── Sauvegarde dans un fichier ──
// La progression n'existe que sur l'appareil : la plante demande une copie après les 60 premières réponses,
// puis une fois par mois s'il y a de quoi perdre (100 réponses depuis la dernière). « Plus tard » : une semaine de calme.
const BACKUP_FIRST = 60, BACKUP_DAYS = 30, BACKUP_ANS = 100, BACKUP_LATER = 7;
const answersSince = key => state.history.filter(h => !key || h.date > key).reduce((n, h) => n + h.total, 0);
const BACKUP_NEVER_WARN = "Sans sauvegarde, si tu changes d'appareil ou supprimes l'app, ta progression est perdue. Tu pourras toujours sauvegarder dans Thuis › Réglages › Sauvegarde.\n\nNe plus te proposer de sauvegarde ?";
function backupDue() {
  if (state.backupNever) return false;
  const t = fromKey(todayKey()), last = state.backupAt;
  if (state.backupLater && daysBetween(fromKey(state.backupLater), t) < BACKUP_LATER) return false;
  if (!last) return answersSince() >= BACKUP_FIRST;
  return daysBetween(fromKey(last), t) >= BACKUP_DAYS && answersSince(last) >= BACKUP_ANS;
}
const backupLine = () => state.backupAt
  ? `Dernière sauvegarde : le ${dateFr(fromKey(state.backupAt))}${backupDue() ? ", il est temps d'en refaire une." : "."}`
  : "Aucune sauvegarde pour l'instant.";
function downloadFile(file) {
  const url = URL.createObjectURL(file), a = document.createElement("a");
  a.href = url; a.download = file.name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
// Sur téléphone : la fenêtre de partage (« Enregistrer dans Fichiers ») ; sur ordinateur : un téléchargement
async function saveBackupFile() {
  const prev = state.backupAt;
  state.backupAt = todayKey();
  const file = new File([JSON.stringify(state)], `oefentuin-sauvegarde-${state.backupAt}.json`, { type: "application/json" });
  try {
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: "Sauvegarde Oefentuin" });
    else downloadFile(file);
  } catch (e) {
    if (e?.name === "AbortError") { state.backupAt = prev; return false; }   // fenêtre de partage fermée
    downloadFile(file);
  }
  save();
  return true;
}
function restoreState(d) {
  if (!d || typeof d !== "object" || typeof d.srs !== "object") throw new Error("pas une sauvegarde");
  Object.assign(state, d); addNewLessons();
  save("profil", ...new Set(Object.keys(state.srs).map(k => "srs-" + lessonOfKey(k))));
  applyMode();
}
// Toucher une plante (ou un pot vide) du rebord, ou une tulipe de l'étagère : sa fiche s'ouvre juste en dessous
function bindSill() {
  const again = (id) => { const y = scrollY; thuis(); scrollTo(0, y); document.getElementById(id)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  $app.querySelectorAll("[data-sill]").forEach(b => b.onclick = () => { thuisSel = b.dataset.sill; again(thuisSel === "empty" ? "sill-pick" : "sill"); });
  $app.querySelectorAll("[data-pot]").forEach(b => b.onclick = () => { potSel = potSel === b.dataset.pot ? null : b.dataset.pot; again("pot-cards"); });
}
function bindEng(after) {
  $app.querySelectorAll("[data-eng]").forEach(b => b.onclick = () => { if (giveEngrais(b.dataset.eng)) after(b.dataset.eng); });
  document.getElementById("eng-keep")?.addEventListener("click", () => {
    state.engSeen = todayKey(); save("profil");
    plantFlash = ["Goed, ik bewaar het voor later.", "D'accord, je le garde pour plus tard. Tu le retrouves à Thuis."]; after();
  });
}

// ── Les dessins : une plante du jardin, une plante en grand pot ──
function mascotOf(p, mood, cls = "", extra = {}) {
  const P = plantNow(p ?? null), S = seasonOf(), night = isNight();
  mood ||= P.dried ? "dried" : P.drama ? DRAMA_MOOD[P.drama] : night && lateNight() ? "sleepy" : "awake";
  const acc = S.name === "winter" ? "scarf" : S.name === "zomer" && !night && !["sleepy", "dried", "thirsty", "woozy", "faint", "limp", "oops"].includes(mood) ? "shades" : "";
  return plantSVG({ ...P, mood, cls, acc, ...extra });
}
function mascot(mood, cls = "", extra = {}) { return mascotOf(mainOf(), mood, cls, extra); }
function potSVG(pot, mood, cls = "") {
  const s = state.pots.includes(pot) ? potState(pot).size : pot.size ?? 0, S = seasonOf(), night = isNight();
  mood ||= night && lateNight() ? "sleepy" : "awake";
  // À la maison, il fait bon : pas d'écharpe, mais les lunettes de soleil en été
  const acc = S.name === "zomer" && !night && !["sleepy", "thirsty", "oops"].includes(mood) ? "shades" : "";
  return plantSVG({ g: BLOOM, eng: s, color: pot.color, kind: pot.kind, mood, cls, acc, pot: "big" });
}

// ── Petits outils pour parler de plusieurs plantes ──
// Mijn tuin · 3 tulpen / 2 begonia's / 4 bloemen (des sortes mélangées)
const tuinCount = pots => { const ks = new Set(pots.map(p => sortOf(p).nl)), so = sortOf(pots[0]);
  return ks.size > 1 ? (pots.length > 1 ? "bloemen" : "bloem") : pots.length > 1 ? so.nlPl : so.nl; };
const et = a => a.length < 2 ? (a[0] ?? "") : a.slice(0, -1).join(", ") + " et " + a[a.length - 1];
// Sans nom, on l'appelle selon ce qu'elle est devenue : ta graine, ta plante, ta tulipe (ton bégonia).
function nmOf(p) {
  if (p?.name) return p.name;
  const g = p?.g ?? 0;
  if (!p || p.dried || (g > 0 && g < BLOOM)) return "ta plante";
  return g === 0 ? "ta graine" : sortOf(p).m ? `ton ${sortOf(p).fr}` : `ta ${sortOf(p).fr}`;
}
const pnameTag = p => p?.name ? `<span class="pname">${esc(p.name)}</span>` : "";
function questLine(pot, { r, grew }) {
  const s = potState(pot).size;
  if (r.startsWith("seed:")) { const S = seedOf(r.slice(5)); return [`Dankjewel! Kijk, een zakje zaadjes voor jou: ${flowerNl(S)}!`, `Merci ! Regarde, une graine pour toi : ${sortOf(S).m ? "un" : "une"} ${flowerFr(S)} !`, "happy"]; }
  if (r === "eng") return ["Dankjewel! Kijk, een zakje plantenvoeding voor jou!", "Merci ! Regarde, un sachet d'engrais pour toi !", "happy"];
  if (grew) return [`Dankjewel! Kijk, mijn bloem is gegroeid: ze is nu ${SIZE_NL[s]}!`, `Merci ! Regarde, ma fleur a grandi : elle est maintenant ${SIZE_FR[s]} !`, "happy"];
  return ["Dankjewel! Dat deed deugd.", "Merci ! Ça m'a fait du bien.", "happy"];
}
function seedCard(c, L) {
  const S = seedOf(c), room = L.alive.length < MAX_PLANTS;
  const spark = [[8, 18, 0], [70, 12, .15], [4, 52, .3], [74, 48, .1], [40, 4, .25]].map(([x, y, d]) => `<path style="animation-delay:${1.5 + d}s" d="M${x} ${y - 5}l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#f6c343"/>`).join("");
  return `<section class="card ask seed-card" id="seed-card"><span class="pk-wrap">${seedPacket(c, "big open")}<svg class="pk-spark" viewBox="0 0 80 64" aria-hidden="true">${spark}</svg></span><p class="big">Een zakje zaadjes!</p>
    <p class="fr">${frNb(`Une graine de ${flowerFr(S)}. ${room ? "Plante-la tout de suite, ou garde-la : tu la retrouves à Thuis." : "Tu as déjà 3 plantes qui poussent : elle t'attend à Thuis."}`)}</p>
    <div class="row">${room ? `<button class="cta" data-plant-seed="${c}" data-stock="1">Planter</button>` : ""}<button class="ghost" id="seed-keep">${room ? "Garder" : "Oké"}</button></div></section>`;
}

// ── Thuis : une plante qui pousse, une tulipe de Mijn tuin ──
function gardenPanel(p, L) {
  const nm = esc(cap(nmOf(p))), [stNl, stFr] = plantStage(p), idx = L.alive.indexOf(p), j = BLOOM - p.g, s = j > 1 ? "s" : "";
  const note = p.dried ? `Elle a séché après trois semaines sans eau.${L.alive.length ? " Tu peux la retirer pour faire de la place." : " Une graine gratuite t'attend."}`
    : p.g < BLOOM ? `Encore ${j} jour${s} arrosé${s} avant la fleur.${p.dry >= 8 ? ` Encore ${DRY_DAYS - p.dry} jour${DRY_DAYS - p.dry > 1 ? "s" : ""} sans eau et elle sèche !` : p.thirst ? " Elle a soif !" : ""}${idx > 0 ? ` Elle boit après ${et(L.alive.slice(0, idx).map(nmOf))} : ${state.goal * (idx + 1)} réponses par jour pour l'arroser.` : ""}`
    : `Elle a fleuri !${p.dry >= 8 ? ` Encore ${DRY_DAYS - p.dry} jour${DRY_DAYS - p.dry > 1 ? "s" : ""} sans eau et elle sèche !` : ""}${p.eng < 2 ? " Un engrais rendrait sa fleur encore plus belle." : ""} Rempote-la pour qu'elle rejoigne Mijn tuin.`;
  const wait = !engFull(p) && engWait(p.id), canGive = L.stock > 0 && !engFull(p) && !wait;
  return `<section class="panel plant-panel" data-plant data-id="${p.id}">
    <button class="ph-plant" data-tap aria-label="Chatouiller ${nm}">${mascotOf(p)}${pnameTag(p)}</button>
    <div>
      <h2 class="sec">${nm} <small>· ${esc(stNl)}</small></h2>
      <p class="sec-sub">${esc(cap(stFr))}. ${frNb(note)}</p>
      <div class="row">
        ${p.g >= BLOOM && !p.dried ? `<button class="cta" data-repot="${p.id}">Rempoter à la maison</button>` : ""}
        ${canGive ? `<button class="${p.g >= BLOOM ? "ghost" : "cta"} eng-btn" data-eng="${p.id}">${BAG}Donner un engrais <small>(${L.stock})</small></button>` : ""}
        ${p.dried && L.alive.length ? `<button class="ghost" data-compost="${p.id}">Retirer cette plante</button>` : ""}
        ${!p.dried ? `<button class="ghost" data-rename>${p.name ? "Changer de nom" : "Lui donner un nom"}</button>` : ""}
      </div>
      ${wait && L.stock > 0 ? `<p class="eng-wait">${BAG}<span><b lang="nl">Ik heb deze week al plantenvoeding gehad.</b> ${frNb(`Déjà de l'engrais cette semaine : prochain engrais possible ${engWhen(p.id)}.`)}</span></p>` : ""}
      <div class="own"><input maxlength="16" autocomplete="off" value="${esc(p.name || "")}" aria-label="Nom de la plante"><button class="cta">Oké</button></div>
    </div></section>`;
}
function potCard(pot, L) {
  const st = potState(pot), nm = esc(pot.name), sulk = st.asking && st.wait >= 3;
  const req = !st.asking ? null : st.kind === "eng" ? ["Heb je een zakje plantenvoeding voor mij?", "Tu as un sachet d'engrais pour moi ? Ma fleur grandirait tout de suite."]
    : ["Geef je me wat water? Tien vraagjes over wat we samen geleerd hebben!", "Tu me donnes un peu d'eau ? Dix questions sur ce qu'on a appris ensemble."];
  if (sulk) { req[0] = "Hmpf… Ik wacht al een paar dagen. " + req[0]; req[1] = "Hmpf… J'attends depuis quelques jours. " + req[1]; }
  const btns = !st.asking ? "" : st.kind === "eng" && L.stock > 0
    ? `<button class="cta eng-btn" data-eng="${pot.id}">${BAG}Donner un engrais <small>(${L.stock})</small></button><button class="ghost" data-quest="${pot.id}">Ou ${QUEST_N} questions</button>`
    : `<button class="cta" data-quest="${pot.id}">Arroser · ${QUEST_N} questions</button>`;
  return `<div class="pot-card${st.asking ? " asking" : ""}">
    ${req ? `<div class="bubble"><b class="bang">!</b>${esc(req[0])}<small>${frNb(req[1])}</small></div>` : ""}
    <button class="ph-plant" data-tap aria-label="Chatouiller ${nm}">${potSVG(pot, sulk ? "thirsty" : "")}<span class="pname">${st.size >= 2 ? STAR : ""}${nm}</span></button>
    <p class="pot-info"><b>${esc(flowerFr(seedOfP(pot), st.size))}</b><br>fleuri${sortOf(pot).m ? "" : "e"} le ${esc(dateFr(fromKey(pot.bloomed)))}</p>
    <p class="note">${st.size >= 2 ? "Fleur magnifique !" : frNb(`Encore ${st.toGrow} demande${st.toGrow > 1 ? "s" : ""} d'eau pour une fleur plus grosse.`)}</p>
    ${btns ? `<div class="row">${btns}</div>` : ""}${st.asking && st.kind === "eng" && !L.stock ? `<p class="note">${frNb(`Pas d'engrais en réserve : ${QUEST_N} questions lui feront plaisir aussi.`)}</p>` : ""}
  </div>`;
}

// ── « Partager mon jardin » : une image dessinée ici même, sans serveur ──
function gardenImage() {
  const L = life(), W = 1080, u = 2.8, cols = 3, cw = W / cols, top = 210;
  const cells = [...state.pots.map(p => { const s = potState(p).size;
      return { svg: potSVG(p, "happy"), name: p.name, l1: flowerFr(seedOfP(p), s), l2: `fleuri${sortOf(p).m ? "" : "e"} le ${dateFr(fromKey(p.bloomed))}`, star: s >= 2 }; }),
    ...L.alive.map(p => ({ svg: mascotOf(p, "happy"), name: p.name || "Sans nom", l1: cap(plantStage(p)[1]), l2: p.g >= BLOOM ? "en fleur" : "en train de pousser", star: false }))];
  for (const c of cells) { const vb = /viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/.exec(c.svg); c.h = (vb ? +vb[4] : 134) * u; }
  const font = `font-family="Fredoka, Nunito, 'Avenir Next', 'Helvetica Neue', Arial, sans-serif"`;
  let body = "", y = top;
  // Une étagère par rangée de 3, aussi haute que sa plus grande plante
  for (let r = 0; r * cols < cells.length; r++) {
    const row = cells.slice(r * cols, r * cols + cols), base = y + Math.max(...row.map(c => c.h)) + 20;
    body += `<rect x="60" y="${f2(base - 2)}" width="${W - 120}" height="14" rx="7" fill="#dcc39a"/>`;
    row.forEach((c, i) => {
      const cx = (W - row.length * cw) / 2 + i * cw + cw / 2, w = 88 * u;
      body += c.svg.replace(/^<svg class="[^"]*"/, `<svg x="${f2(cx - w / 2)}" y="${f2(base - c.h)}" width="${f2(w)}" height="${f2(c.h)}"`).replace(/ style="[^"]*"/, "");
      if (c.star) body += STAR.replace(/^<svg class="drop"/, `<svg x="${f2(cx + w / 2 - 50)}" y="${f2(base - 80)}" width="46" height="46"`);
      body += `<text x="${f2(cx)}" y="${f2(base + 62)}" text-anchor="middle" ${font} font-size="46" font-weight="700" fill="#2f4a3a">${esc(c.name)}</text>
        <text x="${f2(cx)}" y="${f2(base + 106)}" text-anchor="middle" ${font} font-size="30" font-weight="600" fill="#6b6457">${esc(c.l1)}</text>
        <text x="${f2(cx)}" y="${f2(base + 144)}" text-anchor="middle" ${font} font-size="27" fill="#8a8273">${esc(c.l2)}</text>`;
    });
    y = base + 190;
  }
  const t = nu(), mastered = items(LESSONS.map(l => l.id)).filter(isMastered).length, best = Math.max(L.best, L.streak), H = Math.round(y + 110);
  return { W, H, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="${W}" height="${H}" fill="#fbf4e6"/><rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="44" fill="none" stroke="#efd9b8" stroke-width="4"/>
    <text x="${W / 2}" y="122" text-anchor="middle" ${font} font-size="76" font-weight="700" fill="#2f6b4f">Mijn tuin</text>
    <text x="${W / 2}" y="174" text-anchor="middle" ${font} font-size="28" fill="#8a8273">Oefentuin · ${esc(dateFr(t))} ${t.getFullYear()}</text>
    ${body}
    <text x="${W / 2}" y="${H - 80}" text-anchor="middle" ${font} font-size="34" font-weight="700" fill="#2f4a3a">Record : ${best} jour${best > 1 ? "s" : ""} d'affilée${mastered ? ` · ${mastered} mots et règles maîtrisés` : ""}</text></svg>` };
}
function gardenPNG() {
  const { W, H, svg } = gardenImage();
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => { const c = document.createElement("canvas"); c.width = W; c.height = H; c.getContext("2d").drawImage(img, 0, 0); c.toBlob(b => b ? res(b) : rej(new Error("png")), "image/png"); };
    img.onerror = () => rej(new Error("svg"));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}
// Deux temps : on prépare l'image (aperçu), puis « Envoyer » ouvre le partage du téléphone (WhatsApp, Messages…)
async function shareGarden() {
  const box = document.getElementById("share-box");
  if (!box) return;
  box.innerHTML = `<p class="note">Je prépare l'image…</p>`;
  let blob;
  try { blob = await gardenPNG(); } catch { box.innerHTML = `<p class="note">Oups, l'image n'a pas pu être créée sur cet appareil.</p>`; return; }
  const file = new File([blob], "mijn-tuin.png", { type: "image/png" }), url = URL.createObjectURL(blob);
  const canShare = !!navigator.canShare?.({ files: [file] });
  box.innerHTML = `<img src="${url}" alt="Mijn tuin : l'image à partager">
    <div class="row"><button class="cta" id="share-send">${canShare ? "Envoyer" : "Télécharger l'image"}</button><button class="ghost" id="share-close">Fermer</button></div>
    <p class="note">${canShare ? "Choisis WhatsApp (ou une autre app) dans la fenêtre de partage." : "Ensuite, envoie l'image depuis WhatsApp ou ta messagerie."}</p>`;
  document.getElementById("share-send").onclick = async () => {
    if (canShare) { try { await navigator.share({ files: [file], title: "Mijn tuin" }); } catch {} return; }
    const a = document.createElement("a"); a.href = url; a.download = "mijn-tuin.png"; document.body.append(a); a.click(); a.remove();
  };
  document.getElementById("share-close").onclick = () => { box.innerHTML = ""; URL.revokeObjectURL(url); };
  box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// ═════════════════════════ Le village ═════════════════════════
const PLACES = {
  thuis:    { nl: "Thuis", tag: "tes plantes", fr: "Tes plantes et ton jardin", bg: ["#f8eedb", "#2e2a22"],
              say: ["Welkom thuis! Hier zie je hoe je plantje groeit.", "Bienvenue à la maison ! Ici, tu vois ta plante grandir."] },
  markt:    { nl: "De markt", tag: "vocabulaire", fr: "Vocabulaire", bg: ["#e2efdc", "#1f3328"],
              say: ["Wat mag het zijn? Verse woordjes vandaag!", "Qu'est-ce que ce sera ? Des mots tout frais aujourd'hui !"] },
  cafe:     { nl: "Het café", tag: "expressions", fr: "Expressions et petites phrases", bg: ["#fbe8dc", "#33271f"],
              say: ["Een tas koffie en een babbeltje?", "Une tasse de café et un brin de causette ?"] },
  bib:      { nl: "De bib", tag: "grammaire", fr: "Grammaire", bg: ["#ebe5fb", "#28263f"],
              say: ["Sst… in de bib is het stil.", "Chut… à la bibliothèque, c'est calme."] },
  station:  { nl: "Het station", tag: "verbes irréguliers", fr: "Verbes irréguliers", bg: ["#e1eaf8", "#222d3e"],
              say: ["Opgepast, de trein vertrekt! Klaar voor je werkwoorden?", "Attention, le train part ! C'est parti pour tes verbes ?"] },
  park:     { nl: "Het park", tag: "cartes", fr: "Cartes, en mode tranquille", bg: ["#dcefe2", "#1c3328"],
              say: ["Even wandelen en rustig je kaartjes omdraaien.", "Une petite balade en retournant tranquillement tes cartes."] },
  watertoren: { nl: "De watertoren", tag: "examen de Moeke", fr: "L'examen du jour et ta réserve d'eau", bg: ["#e2edf5", "#1f2d38"],
              say: ["Hier bewaren we water voor later. Slim, hè!", "Ici, on garde de l'eau pour plus tard. Malin, hein !"] },
  sporthal: { nl: "De sporthal", tag: "points faibles", fr: "Points faibles et pièges", bg: ["#d8eee7", "#1b3430"],
              say: ["Hop, we trainen je zwakke punten!", "Allez hop, on entraîne tes points faibles !"] }
};
const poolFor = {
  markt: () => items().filter(it => it.kind === "vocab"),
  cafe: () => items().filter(it => it.kind === "phrase"),
  bib: () => items().filter(it => (it.kind === "trou" || it.kind === "qcm") && it.lesson.id !== PIEGES),
  station: () => items().filter(it => it.kind === "verbe"),
  park: () => items().filter(it => it.kind === "vocab" || it.kind === "phrase" || it.kind === "verbe"),
  weak: () => items().filter(isWeak),
  all: () => items(),
  pieges: () => items().filter(it => it.lesson.id === PIEGES)
};
const PAL = {
  day: { grass: "#e6efdf", canal: "#cfe3f2", canalLine: "#e2eef8", road: "#f5eedf", bridge: "#d8c3a5", tree: "#a9d1a5", trunk: "#a08367",
    lbl: "#ffffff", lblInk: "#2b3330", lblMuted: "#5d7064", badge: "#467d57", badgeInk: "#fff", win: "#ffffff", winOp: .85,
    lib: ["#ddd3f6", "#b8a7e8", "#ffffff"], sta: ["#d4e1f5", "#94a9cf", "#ffffff"], mkt: ["#9ccaa5", "#e9d6b8"], cafe: ["#f8dcc8", "#e9b79c", "#f2b8a0"],
    home: ["#fbe8c8", "#e3b989"], sport: ["#cfe7dc", "#9fcbb8"], tw: ["#ddcbb0", "#eadfcd", "#c7ad8a", "#f4f8fb"], heart: "#467d57", night: false },
  night: { grass: "#1f2c27", canal: "#22364a", canalLine: "#2d4660", road: "#2b3933", bridge: "#4a4236", tree: "#2f4a3c", trunk: "#4a3c30",
    lbl: "#26332e", lblInk: "#e3eee6", lblMuted: "#9bb0a3", badge: "#8fd1a3", badgeInk: "#13221a", win: "#ffe3a1", winOp: .9,
    lib: ["#3a3656", "#4c4573", "#4c4573"], sta: ["#2f3d52", "#43567a", "#ffe3a1"], mkt: ["#365a43", "#4a4236"], cafe: ["#4a3a33", "#5b463c", "#6a5045"],
    home: ["#4d4434", "#5e523b"], sport: ["#2c4238", "#3b5a4c"], tw: ["#5b5040", "#4a4236", "#6e5f49", "#2a3a46"], heart: "#8fd1a3", night: true }
};
const pal = () => isNight() ? PAL.night : PAL.day;

// Dessins des lieux, origine au milieu du bas de chaque bâtiment
const win = (p, x, y, w, h, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${p.win}" opacity="${p.winOp}"/>`;
const house = (p, wall, roof) => `<rect x="-26" y="-34" width="52" height="34" rx="3" fill="${wall}"/><path d="M-31 -32L0 -58L31 -32Z" fill="${roof}"/>
  ${win(p, -6, -18, 12, 18, 5)}${win(p, -20, -26, 9, 9)}${win(p, 11, -26, 9, 9)}`;
const tree = (p, x, y, r = 11, c = p.tree) => `<rect x="${x - 1.5}" y="${y}" width="3" height="9" fill="${p.trunk}"/><circle cx="${x}" cy="${y - 2}" r="${r}" fill="${c}"/>`;
const tulip = (x, y, s, c) => `<g transform="translate(${x} ${y})"><path d="M0 0V${-9 * s}" stroke="#4f8a62" stroke-width="${1.2 * s}"/><path transform="translate(0 ${-9 * s}) scale(${.42 * s}) translate(-12 -13)" d="${TULIP}" fill="${c}"/></g>`;
const FLOWERS = ["#f28b82", "#f6d36b", "#f2a3b3", "#c9bdf0"];
const glow = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffe3a1"/><circle cx="${x}" cy="${y}" r="${r * 2.5}" fill="#ffe3a1" opacity=".18"/>`;
const lamp = (p, x, h = 30) => `<path d="M${x} 0V${-h}" stroke="${p.night ? "#7d8b84" : "#6b7c74"}" stroke-width="2"/>${p.night ? glow(x, -h - 2) : `<circle cx="${x}" cy="${-h - 2}" r="4" fill="#fff3cc"/>`}`;
const crate = (x, cols) => `<rect x="${x}" y="-11" width="20" height="11" rx="2" fill="#d9b98f"/><path d="M${x} -5.5h20" stroke="#c4a173" stroke-width="1.2"/>`
  + cols.map((c, i) => `<circle cx="${x + 4 + i * 6}" cy="-12" r="3.4" fill="${c}"/>`).join("");
const bunting = (x1, x2, y, sag) => {
  const cols = ["#f28b82", "#f6d36b", "#9ad3a6", "#9cc3f0", "#f2a3b3"];
  let s = `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y + sag * 2} ${x2} ${y}" stroke="#a08367" stroke-width="1" fill="none"/>`;
  for (let k = 1; k < 8; k++) { const t = k / 8, x = x1 + (x2 - x1) * t, yy = y + 4 * sag * t * (1 - t); s += `<path d="M${x - 3} ${yy}h6l-3 6z" fill="${cols[k % 5]}"/>`; }
  return s;
};
const fairyLights = (p, x1, y1, x2, y2, sag, n) => {
  let s = `<path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}" stroke="#6b5b4a" stroke-width=".8" fill="none"/>`;
  for (let i = 0; i < n; i++) {
    const t = (i + .5) / n, x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + 4 * sag * t * (1 - t);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.9" fill="${["#f6d36b", "#f28b82", "#9ad3a6"][i % 3]}" class="${p.night ? "twinkle" : ""}" style="animation-delay:${(i * .2).toFixed(1)}s"/>`;
  }
  return s;
};
// Couleur des arbres selon la saison
function treeColor(p, S, k = 0) {
  if (S.name === "lente") return p.night ? "#6a4a58" : "#f6c9d4";
  if (S.name === "herfst") return (p.night ? ["#6b5530", "#6b4030", "#5e5a2e"] : ["#f0b45f", "#e8875a", "#f2cf6b"])[k % 3];
  if (S.name === "winter") return p.night ? "#2f4a3c" : "#9cc5a2";
  return p.tree;
}
function seasonTree(p, S, x, y, r, k) {
  let g = tree(p, x, y, r, treeColor(p, S, k));
  if (S.name === "winter") g += `<ellipse cx="${x}" cy="${y - 2 - r * .5}" rx="${r * .8}" ry="${r * .45}" fill="#fff" opacity="${p.night ? .8 : .95}"/>`;
  if (S.name === "lente") g += `<g fill="#fff" opacity="${p.night ? .5 : 1}"><circle cx="${x - r * .35}" cy="${y - 4}" r="1.6"/><circle cx="${x + r * .3}" cy="${y - r * .6}" r="1.6"/></g><circle cx="${x + r * .1}" cy="${y + 1}" r="1.3" fill="#f2a3b3"/>`;
  return g;
}
// Les bâtiments (origine au milieu du bas)
const DRAW = {
  bib: p => `<rect x="-34" y="-40" width="68" height="40" rx="3" fill="${p.lib[0]}"/><path d="M-40 -38L0 -62L40 -38Z" fill="${p.lib[1]}"/>
    ${[-24, -10, 10, 24].map(x => `<rect x="${x - 2.5}" y="-34" width="5" height="30" fill="${p.lib[2]}" opacity=".85"/>`).join("")}${win(p, -6, -22, 12, 22, 5)}`,
  station: p => `<rect x="-38" y="-34" width="76" height="34" rx="3" fill="${p.sta[0]}"/><rect x="-44" y="-42" width="88" height="10" rx="3" fill="${p.sta[1]}"/>
    <circle cx="0" cy="-52" r="12" fill="${p.sta[2]}" stroke="${p.sta[1]}" stroke-width="3"/><path d="M0 -59V-52H5" stroke="#5b6f96" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[-28, -10, 10, 28].map(x => win(p, x - 5, -26, 10, 14, 5)).join("")}`,
  markt: (p, S) => `<rect x="-32" y="-18" width="64" height="18" rx="3" fill="${p.mkt[1]}"/>
    <path d="M-38 -34H38V-24${" q-4.75 7 -9.5 0".repeat(8)}Z" fill="${p.mkt[0]}"/>
    ${[0, 2, 4, 6].map(k => `<rect x="${-38 + k * 9.5}" y="-34" width="9.5" height="10" fill="#fff" opacity="${p.night ? .25 : .85}"/>`).join("")}
    <rect x="-34" y="-34" width="3" height="34" fill="${p.trunk}"/><rect x="31" y="-34" width="3" height="34" fill="${p.trunk}"/>${p.night ? glow(0, -38) : ""}`,
  cafe: p => house(p, p.cafe[0], p.cafe[1]) + `<path d="M-32 -24H32l-4 8H-28Z" fill="${p.cafe[2]}"/>`,
  thuis: (p, S) => house(p, p.home[0], p.home[1]) + `<path transform="translate(0 -72)" d="M0 0c-8-10-20-4-14 6 4 6 14 12 14 12s10-6 14-12c6-10-6-16-14-6z" fill="${p.heart}"/>`
    + (S.kerst ? `<circle cx="0" cy="-11" r="4.2" fill="none" stroke="#3f7d57" stroke-width="2.4"/><circle cx="0" cy="-6.8" r="1.5" fill="#c8554f"/>` : ""),
  park: (p, S) => seasonTree(p, S, -10, -30, 11, 0) + seasonTree(p, S, 13, -14, 9, 1) + `<rect x="-18" y="-5" width="34" height="5" rx="2" fill="${p.trunk}"/>`,
  watertoren: (p, S, head) => { const lv = life().reserve, hf = 17 * lv / RESERVE_MAX;
    return `<path d="M-8 -42h16l6 42h-28z" fill="${p.tw[1]}"/><rect x="-3.5" y="-12" width="7" height="12" rx="3.5" fill="${p.tw[2]}"/>
    <path d="M-20 -66Q0 -84 20 -66z" fill="${p.tw[2]}"/><rect x="-25" y="-68" width="50" height="30" rx="11" fill="${p.tw[0]}"/>
    <clipPath id="tw-map"><rect x="-18" y="-62" width="36" height="18" rx="6"/></clipPath><rect x="-18" y="-62" width="36" height="18" rx="6" fill="${p.tw[3]}"/>
    <g clip-path="url(#tw-map)"><rect x="-18" y="${f2(-44 - hf)}" width="36" height="${f2(hf + 1)}" fill="#5aa7e0"/></g>${p.night && lv ? glow(0, -53, 2.5) : ""}
    ${head ? `<circle cx="0" cy="-77" r="2" fill="${p.tw[2]}"/>` : `<g transform="translate(0 -75)">${beacon(examState(), p.tw[2], p.night, 1.6)}</g>`}`; },
  sporthal: p => `<rect x="-28" y="-34" width="56" height="34" rx="3" fill="${p.sport[0]}"/><rect x="-31" y="-41" width="62" height="9" rx="3" fill="${p.sport[1]}"/>
    ${win(p, -8, -18, 16, 18, 4)}<path d="M-17 -26h34M-13 -30v8M13 -30v8" stroke="${p.night ? "#8fd1a3" : "#467d57"}" stroke-width="3" stroke-linecap="round"/>`
};
// La neige sur les toits
const SNOW = {
  bib: `<path d="M-37 -39L0 -60L37 -39" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  station: `<rect x="-45" y="-45" width="90" height="5.5" rx="2.75" fill="#fff"/>`,
  markt: `<rect x="-39" y="-37" width="78" height="5" rx="2.5" fill="#fff"/>`,
  cafe: `<path d="M-28 -33.5L0 -56L28 -33.5" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  thuis: `<path d="M-28 -33.5L0 -56L28 -33.5" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  sporthal: `<rect x="-32" y="-44" width="64" height="5.5" rx="2.75" fill="#fff"/>`,
  watertoren: `<path d="M-18 -67Q0 -82 18 -67" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`
};
// Le train de la gare
const loco = (p, x) => `<g transform="translate(${x} -9)"><rect x="0" y="-8" width="30" height="16" rx="4" fill="#4f8a62"/><rect x="18" y="-16" width="12" height="10" rx="2" fill="#4f8a62"/>
  <rect x="20" y="-14" width="8" height="5" rx="1" fill="${p.win}" opacity=".9"/><rect x="2" y="-14" width="5" height="7" fill="#3d6e4e"/><circle cx="1" cy="0" r="2.2" fill="#f6d36b"/>
  <circle cx="8" cy="9" r="3.2" fill="#3a3a3a"/><circle cx="22" cy="9" r="3.2" fill="#3a3a3a"/></g>`;
const wagon = (p, x, c) => `<g transform="translate(${x} -9)"><rect x="0" y="-8" width="28" height="15" rx="4" fill="${c}"/><rect x="4" y="-5" width="8" height="6" rx="1.5" fill="${p.win}" opacity=".9"/><rect x="16" y="-5" width="8" height="6" rx="1.5" fill="${p.win}" opacity=".9"/>
  <circle cx="7" cy="9" r="3" fill="#3a3a3a"/><circle cx="21" cy="9" r="3" fill="#3a3a3a"/></g>`;
const rails = p => `<path d="M-74 2H80M-74 5H80" stroke="${p.night ? "#5a5248" : "#b9a98f"}" stroke-width="1.3"/>`
  + Array.from({ length: 16 }, (_, i) => `<rect x="${-72 + i * 10}" y="1" width="3" height="5" fill="${p.night ? "#4a4236" : "#c9b79a"}"/>`).join("");
// Ce qui s'ajoute quand tu progresses (étapes 1 et 2), et les décorations de saison
const GROW = {
  markt: (p, st, S) => {
    let g = "";
    if (S.kerst) g += `<circle cx="-18" cy="-20" r="5" fill="#c8554f"/><circle cx="-6" cy="-21" r="5" fill="#f6d36b"/><circle cx="6" cy="-20" r="5" fill="#3f7d57"/><circle cx="18" cy="-21" r="5" fill="#c8554f"/>`;
    else if (!p.night && st >= 1) g += ["#f4b183", "#f28b82", "#b6d98b", "#f6d36b"].map((c, i) => `<circle cx="${-18 + i * 12}" cy="-20" r="5" fill="${c}"/>`).join("");
    if (st >= 1) g += crate(38, ["#f28b82", "#f28b82", "#f4b183"]);
    if (st >= 2) g += crate(-58, ["#b6d98b", "#9ad3a6", "#b6d98b"]) + (S.kerst ? "" : bunting(-40, 40, -42, -3))
      + (S.name === "winter" ? "" : tulip(-68, 0, 1, "#f28b82") + tulip(-65, 0, 1.1, "#f6d36b") + tulip(-71, 0, .9, "#f2a3b3"));
    if (S.kerst) g += fairyLights(p, -38, -40, 38, -40, 2.5, 9)
      + `<rect x="-26" y="-58" width="52" height="13" rx="4" fill="#c8554f"/><text x="0" y="-48.6" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">Kerstmarkt</text>`;
    return g;
  },
  bib: (p, st) => {
    let g = "";
    if (st >= 2) g += `<path d="M0 -62V-82" stroke="#8a7a99" stroke-width="2"/><path d="M1 -82h14l-4 4.5 4 4.5H1z" fill="#9ad3a6"/>`
      + [-36, -30, -38, -33].map((x, i) => `<circle cx="${x}" cy="${-30 + i * 8}" r="3.4" fill="#7fbf8f"/>`).join("")
      + `<rect x="-80" y="-12" width="22" height="3" rx="1.5" fill="${p.trunk}"/><rect x="-78" y="-9" width="2" height="9" fill="${p.trunk}"/><rect x="-62" y="-9" width="2" height="9" fill="${p.trunk}"/>`
      + lamp(p, 64);
    if (st >= 1) g += `<rect x="40" y="-4" width="16" height="4" rx="1" fill="#f28b82"/><rect x="42" y="-8" width="13" height="4" rx="1" fill="#9cc3f0"/><rect x="41" y="-12" width="14" height="4" rx="1" fill="#f6d36b"/>
      <path d="M-50 0h10l-1.5-8h-7z" fill="#f2cdb6"/><path d="M-45 -8c-4-1-6-5-5-8 3 1 5 4 5 8zm0 0c3-1 5-4 5-7-3 0-5 3-5 7z" fill="#7fbf8f"/>`;
    return g;
  },
  station: (p, st) => {
    let g = "";
    if (st >= 2) g += [-28, -10, 10, 28].map(x => `<rect x="${x - 6.5}" y="-12" width="13" height="3.5" rx="1" fill="#c4a173"/><circle cx="${x - 3}" cy="-13" r="1.8" fill="#f28b82"/><circle cx="${x + 1}" cy="-13.5" r="1.8" fill="#f6d36b"/><circle cx="${x + 4}" cy="-13" r="1.8" fill="#f2a3b3"/>`).join("")
      + bunting(-44, 44, -44, 2.5);
    if (st >= 1) g += rails(p);
    if (st === 1) g += loco(p, -15) + wagon(p, 16, "#9ccaa5");
    if (st >= 2) g += loco(p, -72) + wagon(p, -40, "#9ccaa5") + wagon(p, -10, "#f2cdb6") + wagon(p, 20, "#c9bdf0") + wagon(p, 50, "#9ccaa5");
    return g;
  },
  cafe: (p, st, S) => {
    let g = "";
    if (st >= 2) g += [-15.5, 15.5].map(x => `<rect x="${x - 6.5}" y="-17" width="13" height="3.5" rx="1" fill="#c4a173"/><circle cx="${x - 3}" cy="-18" r="1.8" fill="#f28b82"/><circle cx="${x + 1}" cy="-18.5" r="1.8" fill="#f6d36b"/><circle cx="${x + 4}" cy="-18" r="1.8" fill="#f2a3b3"/>`).join("")
      + fairyLights(p, 26, -36, 62, -28, 2.5, 6);
    if (st >= 1) g += `<path d="M47 0V-24" stroke="#8a7a66" stroke-width="1.6"/><path d="M33 -23Q47 -36 61 -23Z" fill="#f28b82"/><path d="M42.5 -23Q47 -33 51.5 -23Z" fill="#fff" opacity=".85"/>
      ${S.name === "winter" ? `<path d="M37 -26Q47 -36 57 -26" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>` : ""}
      <rect x="39" y="-10" width="16" height="2.6" rx="1.3" fill="${p.trunk}"/><rect x="46" y="-8" width="2" height="8" fill="${p.trunk}"/>
      <path d="M34 0v-7h4v-4" stroke="${p.trunk}" stroke-width="1.6" fill="none"/><path d="M60 0v-7h-4v-4" stroke="${p.trunk}" stroke-width="1.6" fill="none"/>`;
    return g;
  }
};
// Étape d'un lieu : 0, puis 1 à 30 % maîtrisé, puis 2 à 75 %
const GROW_UNIT = { markt: ["mot", "mots"], bib: ["exercice", "exercices"], station: ["verbe", "verbes"], cafe: ["expression", "expressions", "e"] };   // 3e case : l'accord au féminin
function growth(id) {
  if (!GROW[id]) return null;
  const pool = poolFor[id](), total = pool.length, m = pool.filter(isMastered).length;
  const t1 = Math.ceil(total * .3), t2 = Math.ceil(total * .75);
  const st = !total ? 0 : m >= t2 ? 2 : m >= t1 ? 1 : 0;
  return { st, m, total, next: st === 0 ? t1 : st === 1 ? t2 : null };
}
function drawPlace(id, p, S, st = 0, head = false) {
  return DRAW[id](p, S, head) + (S.name === "winter" ? SNOW[id] || "" : "") + (GROW[id] ? GROW[id](p, st, S) : "");
}

// Position sur la carte : [x, y, décalage du badge]
const SPOTS = { bib: [84, 114, [36, -56]], station: [246, 114, [42, -56]], markt: [84, 330, [38, -40]], cafe: [246, 330, [36, -62]],
  thuis: [164, 462, [30, -50]], park: [62, 462, null], sporthal: [268, 462, [32, -46]], watertoren: [164, -8, [28, -66]] };
// Le canal (courbe de Bézier), échantillonné pour poser fleurs, canards et bateau sur l'eau
const CANAL = "M-10 250 C60 222 120 270 190 246 S300 230 340 252";
const canalPts = [[[-10, 250], [60, 222], [120, 270], [190, 246]], [[190, 246], [260, 222], [300, 230], [340, 252]]]
  .flatMap(([a, b, c, d]) => Array.from({ length: 60 }, (_, i) => { const t = i / 59, u = 1 - t;
    return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; }));
const canalY = x => canalPts.reduce((best, pt) => Math.abs(pt[0] - x) < Math.abs(best[0] - x) ? pt : best)[1];

function badgeFor(id) {
  if (id === "watertoren") return 0;   // pas de pastille : c'est la lumière en haut de la tour qui le dit
  if (id === "sporthal") return poolFor.weak().length;
  if (id === "thuis") return potsAsking().length ? "!" : 0;
  if (id === "park") return 0;
  return poolFor[id]().filter(isDue).length;
}
// ── Les habitants du village (maquettes/carte-habitants.html) : un décor qui change avec la saison, presque personne la nuit.
// Placés à l'écart des noms de lieux, des pastilles et de la banderole des jeudis de cours (fanions y 62-78 et 280-296, banderole y 172-206).
// Les toucher fait entendre leur nom (data-say) et ouvre une petite bulle avec la traduction ; ils n'ouvrent aucun lieu.
function folkPerson(coat, { hat, scarf, arms = "down", pants = "#3b4a42" } = {}) {
  let g = `<ellipse cx="0" cy="0" rx="5" ry="1.4" fill="#000" opacity=".1"/><rect x="-2.7" y="-5.5" width="2.2" height="5.5" rx="1" fill="${pants}"/><rect x=".5" y="-5.5" width="2.2" height="5.5" rx="1" fill="${pants}"/>`;
  g += arms === "out" ? `<path d="M-3.5 -10.5L-8.5 -8M3.5 -10.5L8.5 -12.5" stroke="${coat}" stroke-width="2.2" stroke-linecap="round"/>`
    : arms === "run" ? `<path d="M-3.6 -10.5L-6 -8.5L-4.6 -6.4M3.6 -10.5L6 -12L7 -10" stroke="${coat}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    : arms === "up" ? `<path d="M-3.8 -10.5L-4.6 -6.5M3.6 -10.8L6.2 -14" stroke="${coat}" stroke-width="2.2" stroke-linecap="round"/>`
    : `<path d="M-3.8 -10.5L-4.6 -6.5M3.8 -10.5L4.6 -6.5" stroke="${coat}" stroke-width="2.2" stroke-linecap="round"/>`;
  g += `<rect x="-4" y="-12.5" width="8" height="8" rx="3" fill="${coat}"/>`;
  if (scarf) g += `<rect x="-3.8" y="-13" width="7.6" height="2" rx="1" fill="${scarf}"/><rect x="1.4" y="-12" width="1.8" height="4" rx=".8" fill="${scarf}"/>`;
  g += `<circle cx="0" cy="-16" r="3.3" fill="#f1c7a5"/>`;
  if (hat) g += `<path d="M-3.4 -16.4a3.4 3.4 0 0 1 6.8 0z" fill="${hat}"/><circle cx="0" cy="-20" r="1.1" fill="${hat}"/>`;
  return g + `<circle cx="-1.1" cy="-15.6" r=".45" fill="#3a3a3a"/><circle cx="1.1" cy="-15.6" r=".45" fill="#3a3a3a"/>`;
}
const FOLK_BIRD = `<path class="wing" d="M-3 0q1.5-2 3 0q1.5-2 3 0" stroke="#4a5a52" stroke-width="1.1" fill="none" stroke-linecap="round"/>`;
const FOLK_ART = {
  fietser: () => `<rect x="-1.2" y="-5" width="2.4" height="9" rx="1.2" fill="#2f3a35"/><path d="M-6 -11h12" stroke="#7a8a82" stroke-width="1.4" stroke-linecap="round"/>`
    + folkPerson("#e5534b", { scarf: "#f6c945" }).replace(/y="-5.5" width="2.2" height="5.5"/g, 'y="-7" width="2.2" height="5.5"') + `<path d="M-3.6 -17a3.6 3.6 0 0 1 7.2 0z" fill="#3f6fae"/>`,
  boodschappen: (W) => folkPerson("#3f6fae", { hat: W ? "#e5534b" : null, scarf: W ? "#f2a3b3" : null }) + `<rect x="4" y="-8" width="4" height="4.4" rx="1" fill="#f6c945"/><path d="M4.8 -8q1.2-2 2.4 0" stroke="#a87a08" stroke-width=".7" fill="none"/>`,
  hond: (W) => folkPerson("#467d57", { hat: W ? "#f6c945" : null, scarf: W ? "#e5534b" : null })
    + `<g transform="translate(11 0)"><ellipse cx="0" cy="-3.6" rx="4.2" ry="2.2" fill="#8a6a4f"/><circle cx="4" cy="-5.6" r="1.9" fill="#8a6a4f"/><path d="M4.6 -7.2l1.4-1.6" stroke="#6b4f39" stroke-width="1.2" stroke-linecap="round"/>`
    + `<path d="M-3 -2v2.4M-1 -2v2.4M1.6 -2v2.4M3 -2v2.4" stroke="#6b4f39" stroke-width="1" stroke-linecap="round"/><path d="M-4 -4.4q-2-2 -1.6-3.4" stroke="#8a6a4f" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="4.7" cy="-5.9" r=".35" fill="#222"/></g>`
    + `<path d="M4.6 -6.6Q9 -3 13.5 -5.6" stroke="#5d7064" stroke-width=".7" fill="none"/>`,
  sneeuwman: () => `<ellipse cx="0" cy="0" rx="7" ry="1.8" fill="#000" opacity=".08"/><circle cx="0" cy="-5.5" r="6" fill="#fff" stroke="#d6e2dc" stroke-width=".6"/><circle cx="0" cy="-14" r="4.2" fill="#fff" stroke="#d6e2dc" stroke-width=".6"/>`
    + `<path d="M-5.5 -8l-5 -4M5.5 -8l5 -4" stroke="#7b5a3c" stroke-width="1" stroke-linecap="round"/><rect x="-3.6" y="-11" width="7.2" height="1.8" rx=".9" fill="#e5534b"/>`
    + `<path d="M0 -14l3.6 1-3.6 1z" fill="#f08a3c"/><circle cx="-1.4" cy="-15.2" r=".5" fill="#333"/><circle cx="1.4" cy="-15.2" r=".5" fill="#333"/>`
    + `<rect x="-3.2" y="-20.8" width="6.4" height="3.4" rx=".6" fill="#2f3a35"/><rect x="-4.4" y="-17.8" width="8.8" height="1.2" rx=".6" fill="#2f3a35"/><circle cx="0" cy="-3.5" r=".6" fill="#333"/><circle cx="0" cy="-6.5" r=".6" fill="#333"/>`,
  schaats: (coat, hat, scarf) => folkPerson(coat, { hat, scarf, arms: "out" }) + `<path d="M-4 .6h3.4M.8 .6h3.4" stroke="#9aa7a0" stroke-width=".9" stroke-linecap="round"/>`,
  jogger: () => folkPerson("#f28b82", { arms: "run", pants: "#3f6fae" }) + `<rect x="-3.4" y="-18.4" width="6.8" height="1.4" rx=".7" fill="#f6c945"/>`,
  ijsje: () => folkPerson("#f6c945", { arms: "up", pants: "#467d57" }) + `<path d="M5 -13.6l1.6 4.4 1.6-4.4z" fill="#d9a05b"/><circle cx="6.6" cy="-14.6" r="1.9" fill="#f2a3b3"/>`,
  visser: () => folkPerson("#467d57", { hat: "#f6c945", arms: "up" }) + `<path d="M6 -14L-14 -26" stroke="#7b5a3c" stroke-width=".9" stroke-linecap="round"/><path d="M-14 -26V9" stroke="#9aa7a0" stroke-width=".5"/><circle cx="-14" cy="9" r="1" fill="#e5534b"/>`,
  paraplu: () => folkPerson("#9cc3f0", { arms: "up", pants: "#5d7064" }) + `<path d="M6 -14V-26" stroke="#5d7064" stroke-width=".8"/><path d="M-3 -24a9 6 0 0 1 18 0q-2.2-1.6-4.5 0q-2.2-1.6-4.5 0q-2.2-1.6-4.5 0q-2.2-1.6-4.5 0z" fill="#e5534b"/>`,
  wandelaar: () => folkPerson("#5e5ce6", { hat: "#f2a3b3", scarf: "#f6c945" })
};
const folkFig = (x, y, art, nl, fr, cls = "") => (FOLK_FR[nl] = fr, `<g class="fig ${cls}" transform="translate(${x} ${Math.round(y)})" data-say="${nl}" data-fr="${fr}" role="button" aria-label="${nl} : ${fr}">`
  + `<g transform="scale(1.3)"><g class="anim"><rect x="-10" y="-24" width="20" height="26" fill="transparent"/>${art}</g></g></g>`);
function folkSVG(p, S) {
  const W = S.name === "winter";
  if (p.night) return (W ? folkFig(74, 214, FOLK_ART.sneeuwman(), "de sneeuwman", "le bonhomme de neige") : "")
    + folkFig(218, 448, FOLK_ART.wandelaar(), "de wandelaar", "le promeneur", "walk");
  let m = folkFig(166, 112, FOLK_ART.fietser(), "de fietser", "le cycliste", "ride")
    + folkFig(156, 330, FOLK_ART.boodschappen(W), "boodschappen doen", "faire les courses", "walk")
    + folkFig(190, 416, FOLK_ART.hond(W), "de hond uitlaten", "promener le chien", "walk w2");
  if (W) m += folkFig(74, 214, FOLK_ART.sneeuwman(), "de sneeuwman", "le bonhomme de neige")
    + folkFig(62, canalY(62) + 4, FOLK_ART.schaats("#f6c945", "#3f6fae", "#e5534b"), "de schaatser", "le patineur", "glide")
    + folkFig(268, canalY(268) + 4, FOLK_ART.schaats("#9cc3f0", "#e5534b", "#f6c945"), "de schaatster", "la patineuse", "glide g2");
  if (S.name === "lente") m += folkFig(74, 214, FOLK_ART.jogger(), "de jogger", "le joggeur", "walk");
  if (S.name === "zomer") m += folkFig(74, 214, FOLK_ART.ijsje(), "een ijsje eten", "manger une glace", "walk")
    + folkFig(292, canalY(292) - 16, FOLK_ART.visser(), "de visser", "le pêcheur");
  if (S.name === "herfst") m += folkFig(74, 214, FOLK_ART.paraplu(), "de paraplu", "le parapluie", "walk");
  // Les oiseaux traversent le ciel de temps en temps
  return m + `<g class="fig birds" data-say="de vogels" data-fr="les oiseaux" role="button" aria-label="de vogels : les oiseaux"><g transform="translate(0 -92)">${FOLK_BIRD}</g>`
    + `<g transform="translate(10 -97)">${FOLK_BIRD}</g><g transform="translate(7 -86)">${FOLK_BIRD}</g><rect x="-6" y="-104" width="24" height="24" fill="transparent"/></g>`;
}
// Les habitants qu'on voit en ce moment (les oiseaux, qui traversent le ciel, ne sont pas proposés par Moeke)
function folkWords(p = pal(), S = seasonOf(nu())) {
  const w = [...folkSVG(p, S).matchAll(/data-say="([^"]+)"/g)].map(m => m[1]).filter(x => x !== "de vogels");
  if (S.name === "lente") w.push("de eend");
  if (S.name === "zomer") w.push("de boot");
  if (S.kerst) w.push("de kerstboom");
  return [...new Set(w)];
}
const FOLK_HINT = {
  "boodschappen doen": ["Tik eens op wie boodschappen doet!", "Touche la personne qui fait ses courses, pour voir ?"],
  "de hond uitlaten": ["Tik eens op de hond!", "Touche le chien, pour voir ?"],
  "een ijsje eten": ["Tik eens op het ijsje!", "Touche la glace, pour voir ?"],
  "de schaatser": ["Tik eens op een schaatser!", "Touche un patineur, pour voir ?"],
  "de schaatster": ["Tik eens op een schaatser!", "Touche un patineur, pour voir ?"],
  "de eend": ["Tik eens op een eend!", "Touche un canard, pour voir ?"]
};
// De temps en temps, Moeke propose de toucher un habitant qu'on n'a encore jamais touché ; il sautille pour qu'on le trouve
function folkHint() {
  const seen = state.folkSeen || [], left = folkWords().filter(w => !seen.includes(w));
  if (!left.length) return null;
  const w = left[Math.floor(Math.random() * left.length)], fr = FOLK_FR[w] || "";
  const [nl, frq] = FOLK_HINT[w] || [`Tik eens op ${w}!`, `Touche ${fr}, pour voir ?`];
  return { nl, fr: frq, mood: "talk", poke: w };
}
// Quand Moeke a aussi une invitation : son expression 4 s, l'invitation 4 s, en boucle (on reste peu de temps sur la carte).
// Ça s'arrête dès qu'on touche la bulle ou Moeke (on lit, on écoute : rien ne doit disparaître) ou l'habitant signalé.
const FOLK_MS = [4000, 4000];
let folkCycle = null;
const folkPane = i => $app.querySelectorAll(".map-moeke .mk-pane").forEach((p, j) => { p.classList.toggle("on", i === j); p.setAttribute("aria-hidden", i !== j); });
function startFolkCycle(mk) {
  clearTimeout(folkCycle?.t); folkCycle = null;
  const box = $app.querySelector(".map-moeke"), panes = box ? [...box.querySelectorAll(".mk-pane")] : [];
  if (!mk?.alt || panes.length !== 2) return;
  const c = folkCycle = { i: 0 };
  c.show = i => { c.i = i; folkPane(i); };
  c.stop = (i = c.i) => { clearTimeout(c.t); c.show(i); if (folkCycle === c) folkCycle = null; };
  const tick = () => { if (!box.isConnected) return c.stop(); c.show(1 - c.i); c.t = setTimeout(tick, FOLK_MS[c.i]); };
  c.t = setTimeout(tick, FOLK_MS[0]);
  box.addEventListener("click", e => c.stop(e.target.closest(".mk-btn, .mk-why") ? 0 : c.i), true);
}
const FOLK_FR = { "de eend": "le canard", "de boot": "le bateau", "de kerstboom": "le sapin de Noël" };   // complété par folkFig : le mot néerlandais → sa traduction
// La bulle d'un habitant touché : le mot (avec « de » en bleu), la traduction ; elle s'en va toute seule
function folkBubble(g) {
  const svg = g.closest("svg"); if (!svg) return;
  svg.querySelector(".fig-bubble")?.remove();
  const r = g.getBBox(), M = svg.getScreenCTM().inverse().multiply(g.getScreenCTM());
  const x = Math.max(62, Math.min(266, M.e + (r.x + r.width / 2) * M.a)), y = M.f + r.y * M.d - 2;
  const nl = g.dataset.say, fr = g.dataset.fr, w = Math.max(nl.length * 6.4, fr.length * 5.3) + 20;
  const word = nl.startsWith("de ") ? `<tspan fill="${pal().night ? "#9cc3f0" : "#3f6fae"}">de</tspan> ${esc(nl.slice(3))}` : esc(nl);
  svg.insertAdjacentHTML("beforeend", `<g class="fig-bubble" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" aria-hidden="true">`
    + `<rect x="${-w / 2}" y="-34" width="${w}" height="30" rx="10" fill="${pal().lbl}" stroke="${pal().night ? "#2d3a35" : "#dfe8da"}"/><path d="M-5 -4.5L0 1L5 -4.5z" fill="${pal().lbl}"/>`
    + `<text x="${-w / 2 + 10}" y="-21" font-size="11" font-weight="800" fill="${pal().lblInk}">${word}</text><text x="${-w / 2 + 10}" y="-10" font-size="9" font-weight="600" fill="${pal().lblMuted}">${esc(fr)}</text></g>`);
  const b = svg.lastElementChild;
  if (g.classList.contains("poke")) { folkCycle?.stop(0); folkPane(0); $app.querySelectorAll(".map .fig.poke").forEach(f => f.classList.remove("poke")); }
  if (!(state.folkSeen ||= []).includes(nl)) { state.folkSeen.push(nl); save(); }
  if (nl === "de schaatser" || nl === "de schaatster") for (const x of ["de schaatser", "de schaatster"]) if (!state.folkSeen.includes(x)) state.folkSeen.push(x);
  clearTimeout(folkBubble.t); folkBubble.t = setTimeout(() => b.remove(), 4000);
}

// Le panneau de l'examen de la classe : dans le coin en haut à gauche de la carte tant que l'examen est annoncé (comme la bande
// de Kalender), il mène à la page Het examen. À gauche, car Moeke se pose à droite quand elle parle (maquettes/examen-panneau.html).
function examSign(p, W, K) {
  const n = p.night, post = n ? "#6b5943" : "#9c7b55", board = n ? "#a58a66" : "#dcbd8e", edge = n ? "#7d6648" : "#b79464";
  const sub = K.dd > 1 ? `dans ${K.dd} jours` : K.dd === 1 ? "demain" : "aujourd'hui";
  return `<g class="place sign" data-go="hetexamen" tabindex="0" role="link" aria-label="Het examen : préparer l'examen écrit, ${esc(sub)}" transform="translate(56 -56)">
    <g><g transform="scale(-1.35 1.35)">
      <ellipse cx="0" cy="1.5" rx="11" ry="3.2" fill="${W ? "#fff" : "#000"}" opacity="${W ? (n ? .5 : .95) : .08}"/>
      <rect x="-2.6" y="-36" width="5.2" height="37" rx="2" fill="${post}"/>
      <path d="M21 -37H-13L-23 -27L-13 -17H21a2 2 0 0 0 2-2V-35a2 2 0 0 0-2-2Z" fill="${board}" stroke="${edge}" stroke-width="1.2" stroke-linejoin="round"/>
      <circle cx="18" cy="-33" r="1" fill="${edge}"/><circle cx="18" cy="-21" r="1" fill="${edge}"/>
      <g transform="translate(1 -27) rotate(-8)">
        <rect x="-8" y="-2.6" width="16" height="5.2" fill="#f6d36b"/><rect x="8" y="-2.6" width="2" height="5.2" fill="#c9cdd0"/>
        <path d="M10 -2.6h2.4a1.8 1.8 0 0 1 1.8 1.8v1.6a1.8 1.8 0 0 1-1.8 1.8H10Z" fill="#f2a3b3"/>
        <path d="M-8 -2.6L-14 0L-8 2.6Z" fill="#f3e3c8"/><path d="M-12.2 -.8L-14 0L-12.2 .8Z" fill="#4a4236"/>
        <path d="M-8 -.9H8M-8 .9H8" stroke="#e0b84a" stroke-width=".6"/></g>
      ${W ? `<path d="M-14 -37.4c1.5-2.6 4.4-3 6.6-1.8 1.6-2.4 5-2.6 7-.6 2.2-1.8 5.4-1.4 7 .6 2.4-1.2 5.6-.6 7 1.8Z" fill="#fff" opacity="${n ? .8 : 1}"/>` : ""}
    </g></g>
    <rect class="pill" x="-48" y="8" width="96" height="34" rx="12" fill="${p.lbl}"/>
    <text x="0" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="${p.lblInk}">Het examen</text>
    <text x="0" y="35" text-anchor="middle" font-size="10.5" font-weight="600" fill="${p.lblMuted}">${esc(sub)}</text></g>`;
}
function mapSVG(fest = null) {
  const p = pal(), S = seasonOf(), W = S.name === "winter", KX = klasExamen(), sign = KX && !KX.during;
  let m = `<rect y="-114" width="328" height="634" fill="${W ? (p.night ? "#22302b" : "#eef3ef") : p.grass}"/>`;
  if (p.night) m += [[30, 40], [120, 18], [210, 60], [300, 30], [70, 190], [280, 200], [160, 290], [20, 400], [40, -62], [282, -50], [250, -76]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.2 : 1.6}" fill="#c4e8cd" opacity=".55"/>`).join("");
  // Le sol selon la saison
  if (W) m += [[40, 160], [250, 180], [120, 420], [300, 300], [30, 300]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="7" fill="#fff" opacity="${p.night ? .12 : .7}"/>`).join("");
  if (S.name === "zomer") m += [[26, 214], [112, 206], [230, 200], [298, 214], [112, 404], [232, 404]]
    .map(([x, y]) => `<g opacity="${p.night ? .5 : 1}"><circle cx="${x}" cy="${y}" r="1.7" fill="#fff"/><circle cx="${x + 5}" cy="${y + 3}" r="1.7" fill="#f6d36b"/><circle cx="${x - 3}" cy="${y + 5}" r="1.5" fill="#fff"/></g>`).join("");
  if (S.name === "herfst") m += [[30, 160], [60, 210], [110, 200], [250, 170], [290, 215], [210, 290], [30, 300], [120, 410], [230, 400], [300, 300], [90, 500], [250, 505]]
    .map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="1.6" transform="rotate(${i * 37} ${x} ${y})" fill="${["#e8875a", "#f0b45f", "#d9a05b"][i % 3]}" opacity="${p.night ? .45 : .9}"/>`).join("");
  // Le canal : gelé en hiver
  m += `<path d="${CANAL}" stroke="${W ? (p.night ? "#2f4a5e" : "#e4f0f7") : p.canal}" stroke-width="30" fill="none"/>`;
  m += W ? `<path d="M30 246l10 4 6-3M96 252l8-3M226 238l9 5 7-2M290 242l8 3" stroke="#fff" stroke-width="1.4" fill="none" opacity="${p.night ? .35 : .9}" stroke-linecap="round"/>`
    : `<path d="${CANAL}" stroke="${p.canalLine}" stroke-width="6" fill="none" stroke-dasharray="10 14"/>`;
  if (p.night) m += `<ellipse cx="250" cy="244" rx="10" ry="3" fill="#f3e6b8" opacity=".55"/>`;
  if (S.name === "lente") for (const x of [86, 236]) m += `<g class="fig" data-say="de eend" data-fr="le canard" role="button" aria-label="de eend : le canard" transform="translate(${x} ${canalY(x) + 2})" opacity="${p.night ? .7 : 1}"><g class="anim"><ellipse cx="0" cy="0" rx="7" ry="4" fill="#fff"/><circle cx="5" cy="-4" r="3" fill="#fff"/><path d="M7.5 -4l3 1-3 1z" fill="#f4b183"/><circle cx="5.8" cy="-4.6" r=".7" fill="#3a3a3a"/></g></g>`;
  if (S.name === "zomer") m += `<g class="fig" data-say="de boot" data-fr="le bateau" role="button" aria-label="de boot : le bateau" transform="translate(236 ${canalY(236) + 3})"><g class="anim"><path d="M-9 -1h18l-4 5h-10z" fill="#c4a173"/><path d="M0 -1V-15" stroke="#8a7a66" stroke-width="1.2"/><path d="M1 -14l8 12h-8z" fill="${p.night ? "#cfd8d3" : "#fff"}"/></g></g>`;
  // Les routes et le pont
  m += `<path d="M164 -8 L164 10 C150 90 184 160 160 250 S150 420 164 520" stroke="${p.road}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M84 120H160M246 120H168M84 336H158M246 336H160M70 466H150M260 466H176" stroke="${p.road}" stroke-width="10" stroke-linecap="round"/>
    <rect x="144" y="236" width="34" height="18" rx="4" fill="${p.bridge}"/>${W ? `<rect x="144" y="234" width="34" height="4" rx="2" fill="#fff"/>` : ""}`;
  // Les tulipes le long du canal au printemps
  if (S.name === "lente") {
    const clump = (x, y, k) => `<ellipse cx="${x}" cy="${y + 1}" rx="9" ry="2.6" fill="#b6d98b" opacity=".7"/>`
      + tulip(x - 5, y, 1.5, FLOWERS[k % 4]) + tulip(x + 5, y, 1.5, FLOWERS[(k + 1) % 4]) + tulip(x, y + 1, 1.8, FLOWERS[(k + 2) % 4]);
    m += `<g opacity="${p.night ? .8 : 1}">${[16, 58, 104, 214, 262, 306].map((x, k) => clump(x, Math.round(canalY(x) - 17), k)).join("")}
      ${[16, 196, 306].map((x, k) => clump(x, Math.round(canalY(x) + 30), k + 1)).join("")}</g>`;
  }
  m += [[22, 70, 9], [100, 8, 8], [306, 180, 10], [250, -4, 8], [40, -20, 9], [300, -40, 7], [24, 190, 8], [134, 380, 8], [200, 190, 7], [306, 392, 9]]
    .map(([x, y, r], k) => sign && x === 40 && y === -20 ? "" : seasonTree(p, S, x, y, r, k)).join("");   // l'arbre du coin laisse sa place au panneau
  // Le grand sapin du kerstmarkt
  if (S.kerst) m += `<g class="fig" data-say="de kerstboom" data-fr="le sapin de Noël" role="button" aria-label="de kerstboom : le sapin de Noël" transform="translate(198 306)"><g class="anim"><rect x="-2" y="-3" width="4" height="7" fill="${p.trunk}"/><path d="M0 -40L-11 -24H-6L-14 -10H-8L-17 2H17L8 -10H14L6 -24H11Z" fill="${p.night ? "#2f6b4a" : "#3f7d57"}"/>
    <path d="M0 -47l2 4.2 4.6.6-3.3 3.2.8 4.6L0 -36.6l-4.1 2 .8-4.6-3.3-3.2 4.6-.6z" fill="#f6d36b" class="${p.night ? "twinkle" : ""}"/>
    ${[[-4, -28, "#f28b82"], [5, -22, "#f6d36b"], [-7, -14, "#9cc3f0"], [8, -8, "#f2a3b3"], [-1, -5, "#f6d36b"], [1, -18, "#f2a3b3"]]
      .map(([x, y, c], i) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${c}" class="${p.night ? "twinkle" : ""}" style="animation-delay:${i * .25}s"/>`).join("")}</g></g>`;
  if (fest) m += festSVG(fest, p, S.kerst);
  if (p.night) m += `<circle cx="206" cy="420" r="3" fill="#ffe3a1"/><circle cx="206" cy="420" r="9" fill="#ffe3a1" opacity=".15"/><rect x="205" y="423" width="2" height="22" fill="#4a4236"/>`;
  m += folkSVG(p, S);
  for (const [id, [x, y, bo]] of Object.entries(SPOTS)) {
    const P = PLACES[id], n = badgeFor(id), gr = growth(id);
    const badge = bo && n ? `<circle cx="${bo[0]}" cy="${bo[1]}" r="10.5" fill="${p.badge}"/><text x="${bo[0]}" y="${bo[1] + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${p.badgeInk}">${n > 99 ? "99+" : n}</text>` : "";
    const pw = Math.max(96, Math.round(P.tag.length * 6) + 14);   // l'étiquette s'élargit pour « verbes irréguliers »
    const label = id === "sporthal" ? "à travailler" : id === "thuis" ? "une fleur te demande quelque chose" : "à revoir";
    m += `<g class="place" data-go="${id}" tabindex="0" role="link" aria-label="${esc(P.nl)} : ${esc(P.fr)}${n && bo ? `, ${n === "!" ? "" : n + " "}${label}` : ""}${id === "watertoren" ? TW_ARIA[examState()] || "" : ""}" transform="translate(${x} ${y})">
      <g>${drawPlace(id, p, S, gr ? gr.st : 0)}${badge}</g>
      <rect class="pill" x="${-pw / 2}" y="8" width="${pw}" height="34" rx="12" fill="${p.lbl}"/>
      <text x="0" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="${p.lblInk}">${esc(P.nl)}</text>
      <text x="0" y="35" text-anchor="middle" font-size="10.5" font-weight="600" fill="${p.lblMuted}">${esc(P.tag)}</text></g>`;
  }
  if (sign) m += examSign(p, W, KX);
  // La neige qui tombe
  if (W) m += `<g class="snow" aria-hidden="true">${Array.from({ length: 46 }, (_, i) => `<circle class="flake" cx="${(i * 71) % 328}" cy="${(i * 37) % 60 - 116}" r="${1 + (i % 3) * .6}" fill="#fff" opacity="${p.night ? .7 : .95}" style="animation-duration:${7 + (i % 5) * 1.6}s;animation-delay:-${(i * 1.3) % 11}s"/>`).join("")}</g>`;
  return `<svg class="map" viewBox="0 -114 328 634" role="group" aria-label="Le village">${m}</svg>`;
}
function bindMap() {
  // Un lieu de la carte a son petit son (seulement en y entrant depuis la carte)
  const enter = g => { if (g.classList.contains("place")) sfx(g.dataset.go); go(g.dataset.go); };
  $app.querySelectorAll("[data-go]").forEach(g => {
    g.addEventListener("click", () => enter(g));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); enter(g); } });
  });
  // Les habitants : leur nom s'entend (data-say, plus haut) et s'affiche dans une bulle
  $app.querySelectorAll(".map .fig").forEach(g => g.addEventListener("click", () => folkBubble(g)));
}

// ═════════════════════════ En-tête & navigation ═════════════════════════
function renderMe() {
  const L = life();
  const me = document.getElementById("me");
  me.innerHTML = `<button class="chip drop-chip ${L.wet ? "" : "cold"}" id="streak-chip" title="Jours arrosés d'affilée (record : ${Math.max(L.best, L.streak)})" aria-label="${L.streak} jours arrosés d'affilée">${drop("full")}${L.streak}</button>
     <button class="mode-btn" id="verbs-btn" title="Verbes irréguliers" aria-label="Liste des verbes irréguliers (Het station)">${ICON.book}</button>`;
  document.getElementById("verbs-btn").onclick = () => go("verbes");
  document.getElementById("streak-chip").onclick = () => { if (!inSession) go("kalender"); };
  renderTabs();
}
// ── La barre d'onglets en bas : Plantje, Kaart, Kalender (cachée pendant les exercices, voir style.css) ──
const TAB_ICON = {
  plant: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 14h11l-1.4 6.1a1.2 1.2 0 0 1-1.2.9H9.1a1.2 1.2 0 0 1-1.2-.9z"/><path d="M12 14V9.5"/><path d="M12 10.5C8.6 10.5 6.5 8.4 6.5 5c3.4 0 5.5 2.1 5.5 5.5z"/><path d="M12 9.5c0-3 2-5 5.5-5 0 3-2.1 5-5.5 5z"/></svg>`,
  kalender: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 12.6c1.4 1.6 2.1 2.7 2.1 3.6a2.1 2.1 0 0 1-4.2 0c0-.9.7-2 2.1-3.6z"/></svg>`,
  kaart: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.5 3.5 6.5v13L9 17.5l6 2 5.5-2v-13L15 6.5z"/><path d="M9 4.5v13M15 6.5v13"/></svg>`
};
const tabOf = v => v === "plant" || v === "kalender" ? v : v === "hetexamen" ? kxFrom() : "kaart";
function renderTabs() {
  let bar = document.getElementById("tabs");
  if (!bar) {
    bar = document.createElement("nav");
    bar.id = "tabs"; bar.className = "tabbar"; bar.setAttribute("aria-label", "Onglets");
    document.body.append(bar);
  }
  const cur = tabOf(view);
  // Un « ! » sur Kaart quand une fleur de Thuis demande quelque chose ou que l'examen du watertoren est ouvert
  const bang = { kaart: badgeFor("thuis") === "!" || examState() === "ready" }, fest = lesFeest();
  bar.innerHTML = [["plant", "Plantje", "ta plante"], ["kaart", "Kaart", "carte du village"], ["kalender", "Kalender", "calendrier"]].map(([id, nl, fr]) =>
    `<button data-tab="${id}" class="${id === cur ? "on" : ""}"${id === cur ? ' aria-current="page"' : ""} aria-label="${nl} : ${fr}${bang[id] ? ", quelque chose t'attend" : ""}"><span class="ic">${TAB_ICON[id]}</span><span>${nl}</span>${id === "kaart" && fest ? `<i class="tab-fest" aria-hidden="true"></i>` : ""}${bang[id] ? `<i class="tab-bang" aria-hidden="true">!</i>` : ""}</button>`).join("");
  bar.querySelectorAll("[data-tab]").forEach(b => b.onclick = () => {
    if (inSession) return;
    // Sur l'écran de fin de séance, on reste dans la même vue : l'onglet doit quand même y ramener.
    if (b.dataset.tab === view && !document.querySelector(".sess-top")) window.scrollTo({ top: 0, behavior: "smooth" });
    else go(b.dataset.tab);
  });
}
const VIEWS = { plant: home, kalender, kaart: village, thuis, reglages, markt, cafe, bib, station, park, sporthal, watertoren, hetexamen: examen };
const ALIAS = { voix: "reglages", tuin: "thuis", reglage: "reglages", parametres: "reglages", sauvegarde: "reglages", accueil: "plant", plante: "plant", plantje: "plant", calendrier: "kalender", carte: "kaart", dorp: "kaart", village: "kaart", toren: "watertoren", examen: "watertoren", exercices: "bib", cartes: "park", grammaire: "bib", lexique: "markt", verbes: "station", werkwoorden: "station", lijst: "station" };
// Ces adresses ouvrent une page directement sur une partie : la liste des verbes de Het station, l'étagère de Mijn tuin
const SCROLL_TO = { voix: "vg-guide", verbes: "verbs-list", werkwoorden: "verbs-list", lijst: "verbs-list", tuin: "tuin", sauvegarde: "sauvegarde" };
let view = "plant";
let kxRun = null;   // Het examen : le texte en cours { T, i, ok, picked, mine, heard, order } ou le sujet d'écriture { S, fase, mine, vink }, sinon null
let kxPage = "";    // Het examen : "" (la page) ou "schrijven" (la liste des trois sortes de sujets)
const backFrom = {};   // Thuis, Réglages et Het examen : l'écran d'où on y est venu (pour le bouton « retour »)
const kxFrom = () => backFrom.hetexamen === "kaart" ? "kaart" : "kalender";   // Het examen : par le panneau de la carte, ou par Kalender
function go(v, push = true, { back = false } = {}) {
  stopLiveVoice();
  const toPart = SCROLL_TO[v];
  v = ALIAS[v] || v;
  if (v !== "thuis") tuinSort = false;   // le rangement de Mijn tuin se termine quand on quitte Thuis
  if (!VIEWS[v]) v = "plant";
  if (v === "kalender" && view !== "kalender") kalOff = 0;
  if (!back && v !== view && (v === "thuis" || v === "reglages" || v === "hetexamen")) backFrom[v] = view;
  if (kxRun) kxClose(false);   // on quitte un texte de Het examen : la voix se tait
  kxPage = "";
  view = v; inSession = false; keyHandler = null; hush();
  if (push && location.hash !== "#" + v) { try { history.replaceState(history.state, "", "#" + v); } catch { location.hash = v; } }
  render();
  window.scrollTo(0, 0);
  if (toPart) { const el = document.getElementById(toPart); if (el?.tagName === "DETAILS") el.open = true; el?.scrollIntoView(); }
  syncBack();
}
function render() { renderMe(); VIEWS[view](); }
document.getElementById("home-link").onclick = () => go("plant");
addEventListener("hashchange", () => { const h = location.hash.slice(1), v = ALIAS[h] || h; if ((v !== view || SCROLL_TO[h]) && VIEWS[v]) go(h, false); });
// Les liens « #… » dans les textes passent par go(), comme les boutons (une seule entrée d'historique)
document.addEventListener("click", e => {
  const a = e.target.closest('a[href^="#"]'), h = a?.getAttribute("href").slice(1);
  if (h && VIEWS[ALIAS[h] || h]) { e.preventDefault(); go(h); }
});

// ── Le bouton « retour » (Android, ou glisser depuis le bord dans un navigateur) ──
// L'historique a au plus deux entrées à nous : « base », et « top » quand on n'est pas à l'accueil.
// Un « retour » depuis « top » revient sur « base » et déclenche popstate : on fait alors le retour dans l'app.
// À l'accueil (Plantje, sans séance), on n'a pas de « top » : le « retour » ferme l'app, comme toute app.
// Les cas : séance en cours → comme ✕ (écran de fin) ; écran de fin → l'écran normal du même endroit ;
// un lieu du village → Kaart ; Kaart et Kalender → Plantje ; Thuis et Réglages → l'écran d'où on venait.
const LIEUX = ["markt", "cafe", "bib", "station", "park", "sporthal", "watertoren"];
const backParent = v => LIEUX.includes(v) ? "kaart" : v === "kaart" || v === "kalender" ? "plant" : v === "hetexamen" ? kxFrom()
  : v === "thuis" ? (backFrom.thuis && backFrom.thuis !== "thuis" ? backFrom.thuis : "plant")
  : v === "reglages" ? (backFrom.reglages && backFrom.reglages !== "reglages" ? backFrom.reglages : "thuis") : null;
let silentPop = false;
const armed = () => history.state?.oef === "top";
function syncBack() {
  if (silentPop) return;
  try {
    const need = view !== "plant" || !!$app.querySelector(".sess-top");
    if (need && !armed()) history.pushState({ oef: "top" }, "", "#" + view);
    else if (!need && armed()) { silentPop = true; history.back(); }   // revenu à l'accueil : un seul « retour » fermera l'app
  } catch {}
}
function backAction() {
  if ($app.querySelector(".sess-top:not(.done-top)")) { document.getElementById("quit")?.click(); return syncBack(); }
  if ($app.querySelector(".sess-top")) return go(view, true, { back: true });
  if (kxRun) { kxClose(); return syncBack(); }   // dans un texte de Het examen : retour à la page Het examen
  if (view === "hetexamen" && kxPage) { kxPage = ""; examen(); window.scrollTo(0, 0); return syncBack(); }
  const p = backParent(view);
  if (p) go(p, true, { back: true }); else syncBack();
}
addEventListener("popstate", e => {
  if (e.state?.oef !== "base") return;   // entrée créée autrement (ancienne version, lien) : hashchange s'en occupe
  try { history.replaceState(e.state, "", "#" + view); } catch {}   // l'adresse reste celle de l'écran affiché (hashchange ne navigue pas)
  if (silentPop) { silentPop = false; return syncBack(); }   // (si on a changé d'écran entre-temps, le « retour » se réarme)
  backAction();
});
try { if (!armed()) history.replaceState({ oef: "base" }, "", location.href); } catch {}

// ═════════════════════════ Séances ═════════════════════════
// Questions jamais posées (tout a déjà été vu en cours) : chaque leçon cochée à tour de rôle, en alternant les types
function newQueue(pool) {
  const perLesson = LESSONS.filter(l => state.selected.includes(l.id)).map(l => {
    const groups = ["vocab", "phrase", "trou", "qcm", "verbe"].map(k => shuffle(pool.filter(it => it.lesson === l && it.kind === k && isNew(it))));
    const out = [];
    while (groups.some(g => g.length)) for (const g of groups) if (g.length) out.push(g.shift());
    return out;
  });
  const out = [];
  while (perLesson.some(q => q.length)) for (const q of perLesson) if (q.length) out.push(q.shift());
  return out;
}
// Une séance : 20 questions, ou jusqu'à 40 s'il en faut plus pour arroser tout le rebord.
// Environ la moitié jamais posées (plus s'il y a peu à revoir), le reste à revoir, en commençant par le moins connu.
const SESSION_MIN = 20, SESSION_MAX = 40;
function dailyPlan() {
  const pool = items(), L = life(), h = todayH();
  const left = Math.max(0, (h.goal || state.goal) * L.alive.length - h.total);
  const size = Math.max(SESSION_MIN, Math.min(SESSION_MAX, left));
  const dueAll = pool.filter(isDue).sort((a, b) => srsOf(a).box - srsOf(b).box || srsOf(a).due - srsOf(b).due), freshAll = newQueue(pool);
  const nf = Math.min(freshAll.length, Math.max(Math.ceil(size / 2), size - dueAll.length));
  return { pool, due: dueAll.slice(0, size - nf), fresh: freshAll.slice(0, nf) };
}
// Les questions jamais posées et celles à revoir, en alternance (plus de cartes de présentation : tout a été vu en cours)
function buildQueue(fresh, others) {
  const a = shuffle([...fresh]), b = [...others], q = [];
  while (a.length || b.length) { if (a.length) q.push({ it: a.shift() }); if (b.length) q.push({ it: b.shift() }); }
  return q;
}
function startDaily() {
  const { pool, due, fresh } = dailyPlan();
  const queue = buildQueue(fresh, shuffle(due));
  if (queue.length) runSession(queue, pool, startDaily, "plant");
  else practice("plant", "all");
}
// L'examen du watertoren : 20 questions sur ce que tu as déjà vu, pas de deuxième chance, une tentative par jour
// Avant l'examen, Moeke juf se méfie (idée du 16 décembre) : une phrase taquine au hasard, puis « Ik durf! » lance l'examen,
// ou « Nog even oefenen » : elle ricane, et l'examen du jour reste disponible (il ne compte qu'une fois commencé).
const JUF_DEUR = [
  ["Ben je wel zeker dat je het niveau hebt?", "Tu es bien sûr·e d'avoir le niveau ?"],
  ["Wat een lef om hier te komen! Ik hoop dat je me niet teleurstelt.", "Quelle audace de venir ici ! J'espère que tu ne me décevras pas."],
  ["Heb je je huiswerk gemaakt? We gaan het zien…", "Tu as fait tes devoirs ? On va voir ça…"],
  ["Je komt toch niet spieken, hé?", "Tu ne viens pas tricher, hein ?"],
  ["Nog een kandidaat… De vorige zit nog altijd te wenen.", "Encore quelqu'un… Le précédent pleure encore."],
  [`${["Nul", "Een", "Twee", "Drie", "Vier", "Vijf", "Zes", "Zeven", "Acht", "Negen", "Tien", "Elf", "Twaalf", "Dertien", "Veertien", "Vijftien", "Zestien", "Zeventien", "Achttien", "Negentien", "Twintig"][EXAM_N] || EXAM_N} vragen, ${["geen", "één", "twee", "drie", "vier", "vijf", "zes"][EXAM_ERRS] || EXAM_ERRS} fouten. Geen enkele meer. Begrepen?`,
    `${EXAM_N === 20 ? "Vingt" : EXAM_N} questions, ${EXAM_ERRS === 4 ? "quatre" : EXAM_ERRS} erreurs. Pas une de plus. Compris ?`],
];
const JUF_TERUG = ["Dat dacht ik al… Tot straks!", "C'est bien ce que je pensais… À tout à l'heure !"];
let jufLast = -1;
function examDoor() {
  const st = examState();
  if ((st !== "ready" && st !== "full") || document.querySelector(".jufpop")) return;
  let i = Math.floor(Math.random() * JUF_DEUR.length);
  if (i === jufLast) i = (i + 1) % JUF_DEUR.length;   // pas deux fois de suite la même phrase
  jufLast = i;
  const [nl, fr] = JUF_DEUR[i];
  const box = document.createElement("div");
  box.className = "jufpop"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Moeke Tulp, avant l'examen");
  box.innerHTML = `<div class="jp-card"><p class="jp-kicker">De watertoren · het examen</p><div class="jp-hero">${moekeSVG("strict")}</div>
    <div class="jp-bubble"><p class="nl">${esc(nl)}</p><p class="fr">${esc(fr)}</p></div>
    <div class="jp-btns"><button class="cta" id="jp-go">Ik durf!</button><button class="ghost" id="jp-no">Nog even oefenen</button></div></div>`;
  document.body.append(box);
  sfx("examDoubt");
  const close = () => { removeEventListener("keydown", onKey, true); box.classList.add("out"); setTimeout(() => box.remove(), 230); };
  const back = () => {
    if (box.classList.contains("leaving")) return;
    box.classList.add("leaving"); sfx("examHaha");
    box.querySelector(".jp-bubble").innerHTML = `<p class="nl">${esc(JUF_TERUG[0])}</p><p class="fr">${esc(JUF_TERUG[1])}</p>`;
    box.querySelector(".jp-hero").innerHTML = moekeSVG("tease");
    box.querySelector(".jp-btns").remove();
    setTimeout(close, 1700);
  };
  const onKey = e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); back(); } };
  addEventListener("keydown", onKey, true);
  box.querySelector("#jp-go").onclick = () => { close(); startExam(); };
  box.querySelector("#jp-no").onclick = back;
  box.querySelector("#jp-go").focus({ preventScroll: true });
}
function startExam() {
  const st = examState();
  if (st !== "ready" && st !== "full") return;
  // Surtout des questions à écrire : 3 questions de grammaire à choix au plus (les autres se complètent si besoin)
  const seen = shuffle(items().filter(it => !isNew(it))), qcm = seen.filter(it => it.kind === "qcm"), rest = seen.filter(it => it.kind !== "qcm");
  const nq = Math.max(Math.min(EXAM_QCM, qcm.length), EXAM_N - rest.length);
  const picked = shuffle([...rest.slice(0, EXAM_N - nq), ...qcm.slice(0, nq)]);
  state.exams[todayKey()] = 0; save("profil");
  runSession(picked.map(it => ({ it })), items(), null, "watertoren", { exam: true });
}
// Série de 10 questions dans un lieu, en priorité sur ce que tu connais le moins
function practice(placeId, source = placeId) {
  const sel = poolFor[source]();
  const picked = shuffle(sel).sort((a, b) => (srsOf(a)?.box ?? -1) - (srsOf(b)?.box ?? -1)).slice(0, 10);
  if (!picked.length) return;
  const queue = buildQueue(shuffle(picked.filter(isNew)), shuffle(picked.filter(it => !isNew(it))));
  runSession(queue, items(), () => practice(placeId, source), placeId);
}

// ═════════════════════════ Questions ═════════════════════════
let oralLeft = 5;   // questions à voix haute encore possibles dans cette séance
// À l'examen (exam), pas de choix entre plusieurs mots : on écrit la réponse
function makeQuestion(it, pool, exam = false) {
  const box = srsOf(it)?.box || 0;
  // À voix haute, si tu peux parler : des expressions (toutes vues en cours) et des mots bien connus, 5 par séance au plus
  if (talkOn() && oralLeft > 0 && ((it.kind === "phrase" && Math.random() < 0.35) || (it.kind === "vocab" && box >= 2 && Math.random() < 0.2))) {
    oralLeft--;
    const nl = it.kind === "vocab" ? withArt(it) : it.nl;
    return { type: "oral", it, label: "Dis-le à voix haute", prompt: esc(frQ(it.fr)) + (it.kind === "vocab" && it.article ? `<span class="hint">avec de / het</span>` : ""), show: nl, say: nl };
  }
  if (it.kind === "vocab") {
    const others = pool.filter(i => i.kind === "vocab" && i.key !== it.key);
    if (exam || box >= 2 || others.length < 3)
      return { type: "write", it, label: "Traduis en néerlandais" + (it.article ? " (avec de / het)" : ""), prompt: esc(frQ(it.fr)),
        answers: [withArt(it)], partial: it.article ? [it.nl] : [], show: withNote(withArt(it), it), say: it.nl };
    const r = Math.random();
    if (it.article && r < 0.3)
      return { type: "choice", it, label: "De ou het ?", prompt: esc(it.nl), sayFirst: true, say: it.nl, options: ["de", "het"], answer: it.article, show: withArt(it) };
    if (r < 0.65) {
      const opts = shuffle([frQ(it.fr), ...shuffle(others.filter(v => frQ(v.fr) !== frQ(it.fr))).slice(0, 3).map(v => frQ(v.fr))]);
      return { type: "choice", it, label: "Que veut dire…", prompt: esc(withArt(it)), sayFirst: true, say: it.nl, options: opts, answer: frQ(it.fr), show: `${withArt(it)} = ${it.fr}` };
    }
    const opts = shuffle([withArt(it), ...shuffle(others.filter(v => v.nl !== it.nl)).slice(0, 3).map(withArt)]);
    return { type: "choice", it, label: "Comment dit-on…", prompt: esc(frQ(it.fr)), options: opts, answer: withArt(it), show: withNote(withArt(it), it), say: it.nl };
  }
  if (it.kind === "phrase") {
    // Dictée (s'il y a une voix néerlandaise) : juste après la première bonne réponse, puis de temps en temps
    const dictee = { type: "write", listen: true, it, label: "Dictée · écris ce que tu entends", answers: [it.nl], show: it.nl, say: it.nl, explication: `« ${it.fr} »`,
      prompt: `<span class="dictee"><button class="ghost" data-say="${esc(it.nl)}">${ICON.speak}Réécouter</button><button class="ghost" data-say="${esc(it.nl)}" data-slow="1" aria-label="Écouter plus lentement">${ICON.speak}Plus lent</button></span>` };
    if (nlVoice && (box === 1 || (box >= 2 && Math.random() < 0.25))) return dictee;
    if (box >= 2) return { type: "write", it, label: "Traduis en néerlandais", prompt: esc(frQ(it.fr)), answers: [it.nl, ...(it.alt || [])], main: it.nl, show: withNote(it.nl, it), say: it.nl };
    return { type: "order", it, label: "Remets la phrase dans l'ordre", prompt: esc(frQ(it.fr)), answer: it.nl, answers: orderAnswers(it), main: it.nl, show: withNote(it.nl, it), say: it.nl };
  }
  if (it.kind === "trou") {
    const full = it.phrase.replace("___", it.reponse);
    return { type: "write", it, label: "Complète la phrase", prompt: esc(it.phrase).replace("___", "<u>&emsp;&emsp;</u>") + (it.indice ? `<span class="hint">${esc(it.indice)}</span>` : ""),
      answers: [it.reponse, ...(it.alt || [])], main: it.reponse, show: full, say: full, explication: it.explication };
  }
  if (it.kind === "verbe") {
    const asks = [
      { label: "Imparfait (OVT) singulier", q: `ik / hij … ?`, answers: it.sg },
      ...(noPP(it) ? [] : [{ label: "Participe passé", q: `${auxWord(it.aux).split(" / ")[0]} … ?`, answers: [it.pp] }])
    ];
    if (box >= 2) asks.push({ label: "Imparfait (OVT) pluriel", q: `wij / zij … ?`, answers: it.pl });
    if (box >= 3) asks.push({ label: "Traduis en néerlandais (infinitif)", q: null, answers: [it.inf, it.inf.replace(/\s*\(.*?\)/g, "")] });
    const a = asks[Math.floor(Math.random() * asks.length)];
    const prompt = a.q ? `${esc(it.inf)}<span class="hint">${esc(it.fr)} · ${esc(a.q)}</span>` : esc(it.fr);
    // « houden van » : « hield » ou « gehouden » sans le « van » sont justes aussi
    const answers = [...new Set(a.answers.flatMap(x => [x, x.replace(/\s+\(?van\)?$/, "")]))];
    return { type: "write", it, label: a.label, prompt, answers, show: verbLine(it), say: verbSpeech(it) };
  }
  const fill = it.question.includes("___") ? it.question.replace("___", it.reponse) : it.reponse;
  return { type: "choice", it, label: "Choisis la bonne réponse", prompt: esc(it.question).replace("___", "<u>&emsp;&emsp;</u>"), options: shuffle(it.options), answer: it.reponse, show: fill, say: fill, explication: it.explication };
}

// Des formes toujours équivalentes (relecture du 16 décembre) : we = wij, me = mij, u hebt = u heeft, u kunt = u kan,
// half uur = halfuur, wel eens = weleens. Pas je / jij ni ze / zij ici (« je » peut aussi vouloir dire « ton », « te » ou
// « on », « ze » des choses) : jij et zij sont acceptés comme sujet d'une personne par des formes « alt » écrites dans
// les leçons (ajoutées le 17 décembre, relues par le relecteur flamand).
// Sauf en dictée : on écrit ce qu'on entend.
const SAME = [[/\bwij\b/g, "we"], [/\bmij\b/g, "me"], [/\bheeft u\b/g, "hebt u"], [/\bu heeft\b/g, "u hebt"], [/\bkan u\b/g, "kunt u"],
  [/\bu kan\b/g, "u kunt"], [/\bhalfuur\b/g, "half uur"], [/\bweleens\b/g, "wel eens"]];
const canon = s => SAME.reduce((t, [r, x]) => t.replace(r, x), norm(s));
const sameForm = s => canon(s).replace(/\bjij\b/g, "je").replace(/\bzij\b/g, "ze");   // pour le message « On peut aussi dire » seulement
function check(q, value) {
  const n = q.listen ? norm : canon, v = n(value);
  if (!v) return [false, ""];
  if (q.answers.some(a => n(a) === v)) return [true, ""];
  if ((q.partial || []).some(a => n(a) === v)) return ["almost", "Bijna! Il manque l'article."];
  if (q.answers.some(a => n(a).length >= 4 && lev(n(a), v) === 1)) return ["almost", "Bijna! Attention à l'orthographe."];
  return [false, ""];
}

// ═════════════════════════ La tige de progression & la plante pendant la séance ═════════════════════════
// Une feuille par bonne réponse, une tulipe au bout quand la séance est finie
function paintVine(el, done, total, leaves, { pop = -1, bloom = false } = {}) {
  if (!el) return;
  el._v = [done, total, leaves, { bloom }];
  const w = Math.max(120, Math.round(el.clientWidth || 300)), H = 48, night = isNight();
  const x0 = 6, x1 = w - 24, yAt = x => 28 + 5 * Math.sin(x / 24);
  const pts = []; for (let x = x0; x <= x1; x += 3) pts.push([x, yAt(x)]);
  const end = x0 + (x1 - x0) * Math.min(1, total ? done / total : 0);
  const line = a => a.map(([x, y]) => `${x},${y.toFixed(1)}`).join(" ");
  const stem = night ? "#8fd1a3" : "#4f8a62", faint = night ? "#3a4a43" : "#cfdcc9", lc = night ? ["#6fb887", "#a8dcb6"] : ["#7fbf8f", "#9ad3a6"];
  let s = `<polyline points="${line(pts)}" fill="none" stroke="${faint}" stroke-width="3.4" stroke-linecap="round" stroke-dasharray=".1 8"/>`;
  const grown = pts.filter(([x]) => x <= end);
  if (grown.length > 1) s += `<polyline points="${line(grown)}" fill="none" stroke="${stem}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  leaves.forEach((k, j) => {
    const x = x0 + (x1 - x0) * (k + .5) / total;
    if (x > end + 1) return;
    s += `<g transform="translate(${x.toFixed(1)} ${yAt(x).toFixed(1)}) scale(1.3 ${j % 2 ? -1.3 : 1.3})"><path class="${k === pop ? "leaf-new" : ""}" d="M0 0C-1 -5 3 -9.5 8 -10C8 -4.5 4.5 -0.5 0 0Z" fill="${lc[j % 3 ? 0 : 1]}"/></g>`;
  });
  const fx = x1 + 12, fy = yAt(x1), flower = `transform="translate(${fx} ${(fy - 20).toFixed(1)}) scale(1.1) translate(-12 -3)" d="${TULIP}"`;
  s += bloom ? `<g class="bloom"><path d="M${x1} ${fy.toFixed(1)}Q${fx - 4} ${(fy - 3).toFixed(1)} ${fx} ${(fy - 8).toFixed(1)}" stroke="${stem}" stroke-width="3" fill="none"/><path ${flower} fill="#f28b9b"/></g>`
    : `<path ${flower} fill="none" stroke="${faint}" stroke-width="1.6" stroke-dasharray="2 2.2"/>`;
  el.innerHTML = `<svg viewBox="0 0 ${w} ${H}" width="${w}" height="${H}" aria-hidden="true">${s}</svg>`;
}
addEventListener("resize", () => { const el = document.getElementById("vine"); if (el && el._v) paintVine(el, ...el._v); });
const vineBox = (done, total) => `<div class="vine" id="vine" role="progressbar" aria-label="Progression de la séance" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"></div>`;

const SAY = {
  start: ["Allee, daar gaan we!", "Allez, c'est parti !"],
  think: [["Hmm… jij kan dat!", "Tu peux le faire !"], ["Neem je tijd.", "Prends ton temps."], ["Even nadenken…", "On réfléchit un instant…"], ["Komaan, probeer maar!", "Allez, essaie !"]],
  cheer: [["Amai, goed zo!", "Waouh, bien joué !"], ["Straf!", "Impressionnant !"], ["Allee, zo gaat dat!", "Allez, c'est comme ça qu'on fait !"], ["Super, dat zit erin!", "Super, c'est acquis !"], ["Chapeau!", "Chapeau !"]],
  almost: ["Bijna! Nog een klein detail.", "Presque ! Il manque un petit détail."],
  again: ["Geen erg, we zien dat straks nog eens.", "Pas grave, on le revoit tout à l'heure."],
  hint: ["Geen probleem, hier is een geheugensteuntje.", "Pas de souci, voici un petit rappel."],
  hintBack: ["Weet je het nog? Dat zagen we daarnet.", "Tu t'en souviens ? On l'a vu tout à l'heure."],
  oops: [["Oei! Volgende keer beter.", "Oups ! Ce sera pour la prochaine fois."], ["Niet erg, zo leer je het!", "Pas grave, c'est comme ça qu'on apprend !"]]
};
let sessPlant = null;   // pendant une demande de Mijn tuin, c'est cette tulipe qui t'accompagne
// L'examen du watertoren : Moeke en juf exigeante, et les pastilles des erreurs encore permises
const JUF = {
  start: ["Zo! Geef het beste van jezelf, want hier lachen we niet!", "Donne le meilleur de toi-même, parce qu'ici, on ne rigole pas !"],
  ok: [["Hm. Niet slecht…", "Hum. Pas mal…"], ["Mja, dat was te makkelijk.", "Bof, c'était trop facile."], ["Goed. Maar het examen is nog niet gedaan!", "Bien. Mais l'examen n'est pas fini !"]],
  passed: ["Hmpf… Je bent geslaagd. Maar we doen verder!", "Hmpf… Tu as réussi. Mais on continue !"],
  left: [["Tss tss… Nog één fout en je bent gebuisd!", "Tss tss… Encore une erreur et c'est raté !"], ["Tss tss… Nog één fout mag je maken.", "Tss tss… Plus qu'une erreur permise."],
    ["Tss tss… Nog twee fouten mag je maken.", "Tss tss… Plus que deux erreurs permises."], ["Tss tss… Nog drie fouten mag je maken.", "Tss tss… Plus que trois erreurs permises."]],
  failed: ["Jammer, gebuisd voor vandaag! Morgen mag je opnieuw, hé!", "Dommage, c'est raté pour aujourd'hui ! Tu retenteras demain !"],
  won: ["Hmpf… Geslaagd. Proficiat!", "Hmpf… Réussi. Bravo !"]
};
const livesBox = (errs, pop = false) => { const left = Math.max(0, EXAM_ERRS - errs);
  return `<span class="lives" id="lives" role="img" aria-label="${left ? `Encore ${left} erreur${left > 1 ? "s" : ""} permise${left > 1 ? "s" : ""}` : "Plus aucune erreur permise"}">${Array.from({ length: EXAM_ERRS }, (_, k) => `<i class="${k >= left ? "off" : ""}${pop && k === left ? " lost" : ""}"></i>`).join("")}</span>`; };
let sessJuf = false, sessCan = false, canRelay = null;   // l'arrosoir pendant les séances ordinaires (pas l'examen ni les demandes de Mijn tuin)
// mood null = sa mine du moment (soif, drame…), sans la mettre au lit la nuit pendant une séance
function setBuddy(mood, cls, [nl, fr], who = null) {
  const sb = document.getElementById("sb");
  if (!sb) return;
  const w = sessCan && !sessPlant ? waterNow() : null, p = who || w?.p || mainOf();
  const m = mood || (p && dramaOf(p) ? DRAMA_MOOD[dramaOf(p)] : "awake");
  if (sessJuf) { sb.innerHTML = `<div class="sb-scene"><div class="sb-pic">${moekeSVG(m)}</div></div><div class="bubble">${esc(nl)}<small>${frNb(fr)}</small></div>`; return; }
  if (!sb.querySelector(".sb-pic")) sb.innerHTML = `<div class="sb-scene${w ? " with-can" : ""}"><div class="sb-pic"></div>${w ? canBox(w) : ""}</div><div class="bubble"></div>`;
  sb.querySelector(".sb-pic").innerHTML = sessPlant ? potSVG(sessPlant, m, cls) : mascotOf(p, m, cls);
  if (w) setCan(sb.querySelector(".can"), w.done ? 0 : w.c / w.goal, canLabel(w));
  sb.querySelector(".bubble").outerHTML = `<div class="bubble">${esc(nl)}<small>${frNb(fr)}</small></div>`;
}
// À l'objectif : l'arrosoir plein se penche et verse sur la plante, puis revient vide pour la suivante
function pourCan(goal) {
  const box = document.querySelector("#sb .can");
  if (!box) return;
  const w = waterNow();
  setCan(box, 1, `${goal}/${goal}`);
  // il se place pour que l'eau (dessinée à x = -17 dans l'arrosoir) tombe au milieu du pot (x = 32 sur 88 dans la plante)
  const pic = document.querySelector("#sb .sb-pic svg")?.getBoundingClientRect(), cr = box.getBoundingClientRect();
  if (pic && cr.width) box.style.translate = `${Math.round(pic.left + pic.width * 44 / 88 - (cr.left - .17 * cr.width))}px ${-Math.round(cr.width * .55)}px`;
  box.classList.add("pour");
  setTimeout(() => setCan(box, 0, `${goal}/${goal}`), 500);
  setTimeout(() => { box.classList.remove("pour"); box.style.translate = ""; setCan(box, 0, canLabel(w)); }, 2300);
}
function dripCan() {
  const d = document.querySelector("#sb .can-in");
  if (d) { d.classList.remove("go"); void d.getBoundingClientRect(); d.classList.add("go"); }
}

// ═════════════════════════ Déroulement d'une séance ═════════════════════════
function runSession(queue, pool, again, back, opts = {}) {
  inSession = true; oralLeft = opts.exam ? 0 : 5;   // pas d'autocorrection pendant l'examen
  sessCan = !opts.exam && !opts.quest; canRelay = null;
  let i = 0, ok = 0, asked = 0, combo = 0, best = 0, xpGained = 0;
  const before = life();
  const retried = new Set(), hinted = new Set(), mistakes = [], leaves = [];
  let errs = 0, failed = false;   // l'examen : les erreurs (EXAM_N - EXAM_PASS permises), puis c'est raté
  sessJuf = !!opts.exam;
  const top = () => `<div class="sess-top">
      <button class="x" id="quit" aria-label="Quitter la séance">${ICON.close}</button>
      ${vineBox(i, queue.length)}
      ${opts.exam ? livesBox(errs) : `<span class="combo" id="combo">${combo >= 3 ? "×" + combo : ""}</span>`}</div>`;
  const vineNow = (extra = 0, pop = -1) => paintVine(document.getElementById("vine"), i + extra, queue.length, leaves, { pop });
  const bindQuit = () => document.getElementById("quit").onclick = () => finish();
  const next = () => { i++; if (failed) return finish(); step(); };
  // Après un rappel : pas encore sue, elle revient quatre questions plus loin, puis demain
  const remindLater = it => {
    hinted.add(it.key); retried.add(it.key);
    queue.splice(Math.min(queue.length, i + 5), 0, { it });
    state.srs[it.key] = { box: 0, lapses: 0, due: startOfToday() + DAY, last: Date.now() };
    save("srs-" + it.lesson.id);
  };
  const addXp = n => { xpGained += n; state.xp += n; };
  const finish = () => done({ ok, asked, best, mistakes, again, back, before, exam: opts.exam, quest: opts.quest, prep: opts.prep, failed,
    vine: { leaves, total: queue.length, done: i, completed: i >= queue.length } });

  function step() {
    keyHandler = null;
    if (i >= queue.length) return finish();
    const { it } = queue[i];
    const onAnswer = result => {
      document.getElementById("hint")?.remove();
      asked++;
      let say;
      if (result === true) {
        ok++; combo++; best = Math.max(best, combo); sfxRun = combo;
        addXp(10 + (combo >= 5 ? 5 : 0));
        leaves.push(i);
        const c = document.getElementById("combo");
        if (c && combo >= 3) { c.textContent = "×" + combo; c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
        say = ["happy", "bounce", combo >= 3 && combo % 2 ? [`${combo} op een rij, straf!`, `${combo} d'affilée, impressionnant !`] : SAY.cheer[(ok - 1) % SAY.cheer.length]];
      } else {
        combo = 0; sfxRun = 0; addXp(result === "almost" ? 5 : 2);
        const c = document.getElementById("combo"); if (c) c.textContent = "";
        if (!mistakes.includes(it)) mistakes.push(it);
        const requeued = !opts.exam && !retried.has(it.key);
        if (requeued) { retried.add(it.key); queue.push({ it }); }
        say = result === "almost" ? ["awake", "", SAY.almost] : ["oops", "wobble", requeued ? SAY.again : SAY.oops[asked % SAY.oops.length]];
      }
      if (opts.exam) {
        state.exams[todayKey()] = ok;
        if (result !== true) { errs++; failed = errs > EXAM_ERRS; const lv = document.getElementById("lives"); if (lv) lv.outerHTML = livesBox(errs, true); }
        // Son petit son va avec sa phrase : « Hm-hm » (pas mal), « Mwoah… » (trop facile), « Hmpf ! » (pas fini / réussi)
        if (result === true) jufSnd = ok === EXAM_PASS ? ["jufHmpf", 650] : [["jufHmhm", 950], ["jufMwoah", 1200], ["jufHmpf", 650]][(ok - 1) % JUF.ok.length];
        say = result === true ? ["doubt", "", ok === EXAM_PASS ? JUF.passed : JUF.ok[(ok - 1) % JUF.ok.length]]
          : failed ? ["tease", "", JUF.failed] : ["tss", "", JUF.left[EXAM_ERRS - errs]];
        if (failed) setTimeout(() => { const nx = document.getElementById("next"); if (nx) nx.textContent = "Voir le résultat"; });
      }
      grade(it, result);
      renderMe();
      vineNow(1, result === true ? i : -1);
      // L'arrosoir : une goutte de plus, et aux paliers la plante parle d'eau
      const wl = sessCan && !sessPlant ? waterLine(life(), todayH().total) : null;
      if (wl) { setBuddy("happy", "bounce", wl.line, wl.p); if (wl.pour) { pourCan(todayH().goal || state.goal); canRelay = wl.next; } }
      else setBuddy(...say);
      if (sessCan) dripCan();
    };
    // « Je ne peux pas parler maintenant » : la même question revient, en silence
    const ask = () => {
      // L'examen : un son pour le début, la dernière question, ou la dernière chance (plus qu'une erreur permise) ;
      // la question attend qu'il soit fini pour lire le mot à voix haute
      examSfx = !!opts.exam;
      if (opts.exam) {
        const s = asked === 0 ? ["examStart", 2900] : asked === EXAM_N - 1 ? ["examFinal", 1100] : errs === EXAM_ERRS ? ["examLast", 1300] : null;
        if (s && sfx(s[0])) sayAfter = s[1];
      }
      showQuestion(makeQuestion(it, pool, !!opts.exam), top(), onAnswer, next, ask);
      bindQuit(); vineNow();
      // Une question jamais posée : un petit « Rappel » si ça fait longtemps qu'on l'a vue en cours
      if (!opts.exam && isNew(it) && needsHint(it)) {
        document.querySelector(".qcard").insertAdjacentHTML("beforeend", `<p class="hint-row"><button class="hint-btn" id="hint">💡 Rappel</button></p>`);
        document.getElementById("hint").onclick = () => {
          hush(); stopLiveVoice(); remindLater(it);
          showReminder(it, top(), next); bindQuit(); vineNow();
          setBuddy(null, "", SAY.hint);
        };
      }
      if (hinted.has(it.key)) { hinted.delete(it.key); return setBuddy(null, "", SAY.hintBack); }
      if (canRelay) { const p = canRelay; canRelay = null; return setBuddy(null, "bounce", pickOf(WATER_SAY.turn[waterKind(p) === "calm" ? "calm" : "soif"], asked), p); }
      setBuddy(opts.exam ? "strict" : null, "", opts.exam ? (asked === 0 ? JUF.start : [`${ok} op ${asked} tot nu toe. Concentreer je!`, `${ok} sur ${asked} jusqu'ici. Concentre-toi !`])
        : asked === 0 ? (opts.kx ? ["Op naar het examen! Allee!", "En route pour l'examen ! C'est parti !"] : opts.prep ? ["We frissen de vorige les op. Allee!", "On révise le dernier cours. C'est parti !"] : opts.miss ? ["We halen de les samen in. Allee!", "On rattrape le cours ensemble. C'est parti !"] : SAY.start) : SAY.think[i % SAY.think.length]);
    };
    ask();
  }
  step();
}


// Le rappel d'une question jamais posée : le mot (ou l'expression, le verbe), sa traduction, un exemple, le son
const needsHint = it => it.kind === "vocab" || it.kind === "phrase" || it.kind === "verbe";
function showReminder(it, top, onNext) {
  let body;
  if (it.kind === "verbe") {
    body = `<div class="prompt">${esc(it.inf)} ${speakBtn(it.inf)}</div><p class="sub-prompt">${esc(it.fr)}</p>
      <div class="verb-row"><span><small>OVT sing.</small>${esc(it.sg.join(" / "))}</span><span><small>OVT plur.</small>${esc(it.pl.join(" / "))}</span>
      <span><small>Participe</small>${esc(ppLine(it))}</span></div>`;
  } else {
    const nl = it.kind === "vocab" ? withArt(it) : it.nl;
    body = `<div class="prompt">${esc(nl)} ${speakBtn(nl)}</div><p class="sub-prompt">${esc(it.fr)}</p>
      ${it.ex ? `<p class="ex">« ${esc(it.ex)} » ${speakBtn(it.ex)}</p>` : ""}`;
  }
  $app.innerHTML = `${top}<div class="qcard reminder"><div class="kind new">Rappel · ${esc(it.lesson.titre)}</div>${body}
    <p class="note" style="text-align:center">La question revient un peu plus loin.</p>
    <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="cta" id="next">Compris</button></div></div>
    <div class="sess-buddy" id="sb" aria-hidden="true"></div>`;
  speak(it.kind === "verbe" ? verbSpeech(it) : it.nl);
  document.getElementById("next").onclick = onNext;
  document.getElementById("next").focus();
  keyHandler = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onNext(); } else if (e.key === "Escape") document.getElementById("quit")?.click(); };
}

// ── Où est l'erreur : ta réponse et la bonne, lettre par lettre ──
// Les majuscules, les accents et la ponctuation ne comptent pas (comme pour la correction).
const PUNCT = /[.,!?;:¿¡"'’«»()]/;
const plainCh = c => c.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
function diffMarks(given, right) {
  const a = [...given.trim().replace(/\s+/g, " ")], b = [...right], n = a.length, m = b.length;
  const eq = (x, y) => plainCh(x) === plainCh(y);
  const T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = eq(a[i], b[j]) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
  const you = [], fix = [];
  let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && eq(a[i], b[j])) { you.push([a[i++], 0]); fix.push([b[j++], 0]); }
    else if (j < m && (i >= n || T[i][j + 1] >= T[i + 1][j])) { const c = b[j++]; fix.push([c, PUNCT.test(c) ? 0 : 1]); }
    else { const c = a[i++]; you.push([c, PUNCT.test(c) ? 0 : 1]); }
  }
  // Les lettres en trop (barrées) et celles qui manquent (surlignées), regroupées
  const html = (arr, tag) => {
    let out = "", run = "";
    const flush = () => { if (run) out += `<${tag}>${esc(run)}</${tag}>`; run = ""; };
    for (const [c, bad] of arr) { if (bad) run += c; else { flush(); out += esc(c); } }
    flush(); return out;
  };
  return [html(you, "del"), html(fix, "mark")];
}

function showQuestion(q, top, onAnswer, onNext, redo) {
  let answered = false; hush(); stopLiveVoice();
  $app.innerHTML = `${top}<div class="qcard">
      <div class="kind">${esc(q.label)}</div>
      <div class="prompt">${q.prompt}${q.sayFirst ? " " + speakBtn(q.say) : ""}</div>
      <div class="zone" id="zone"></div></div>
    <div class="fb" id="fb" aria-live="polite"></div>
    <div class="sess-buddy" id="sb" aria-hidden="true"></div>`;
  const zone = document.getElementById("zone");
  const finish = (result, msg = "", given = "") => {
    if (answered) return; answered = true;
    onAnswer(result);
    const fb = document.getElementById("fb");
    const cls = result === true ? "ok" : result === "almost" ? "almost" : "ko";
    const head = result === true ? ["Goed zo!", ICON.ok] : result === "almost" ? [msg, ICON.almost] : ["Pas tout à fait…", ICON.ko];
    const sounded = sfx(result === true ? "ok" : examSfx ? "examKo" : result === "almost" ? "almost" : "ko", sfxRun);
    fb.className = `fb show ${cls}`;
    // Réponse écrite fausse ou presque : on montre ta réponse et la correction, lettres en trop barrées, lettres manquantes surlignées
    let ans = esc(q.show), diff = "";
    if (q.type === "write" && given.trim() && result !== true) {
      const g = norm(given), target = q.answers.reduce((x, y) => lev(norm(y), g) < lev(norm(x), g) ? y : x);
      const [you, fix] = diffMarks(given, target), same = norm(target) === norm(q.show);
      diff = `<div class="fb-diff"><p><small>Ta réponse</small><span>${you}</span></p>${same ? "" : `<p><small>Correction</small><span>${fix}</span></p>`}</div>`;
      if (same) ans = fix;
    }
    // Juste, mais écrit autrement que la forme de la leçon (une forme « alt », un autre ordre) : on le dit, sinon on se demande
    // si sa phrase était juste (idée du 18 décembre). Pas pour we / wij, me / mij… ni je / jij, ze / zij : c'est la même phrase.
    const also = result === true && q.main && given.trim() && sameForm(given) !== sameForm(q.main);
    fb.innerHTML = `<div class="fb-head">${head[1]}${esc(head[0])}</div>${diff}${also ? `<div class="fb-also">${frNb("On peut aussi dire :")}</div>` : ""}
      <div class="fb-ans">${ans} ${q.say ? speakBtn(q.say) : ""}</div>
      ${q.explication ? `<div class="fb-expl">${esc(q.explication)}</div>` : ""}
      <div class="row"><button class="cta" id="next">Continuer</button></div>`;
    // La voix lit la réponse juste après le petit son, pour qu'ils ne se chevauchent pas
    // À l'examen, Moeke réagit à une bonne réponse juste après le ding : la voix attend qu'elle ait fini
    const juf = examSfx && result === true && sounded && jufSnd && sfx(jufSnd[0]) ? jufSnd[1] : 0;
    jufSnd = null;
    if (sounded && q.say) sayTimer = setTimeout(() => speak(q.say), juf ? juf + 150 : examSfx && result !== true ? 1300 : 280); else speak(q.say);
    const nx = document.getElementById("next");
    nx.onclick = onNext; nx.focus({ preventScroll: true });
    (document.getElementById("sb") || fb).scrollIntoView({ block: "nearest", behavior: "smooth" });
    keyHandler = e => { if (e.key === "Enter") { e.preventDefault(); onNext(); } else if (e.key === "Escape") document.getElementById("quit")?.click(); };
  };
  keyHandler = e => { if (e.key === "Escape") document.getElementById("quit")?.click(); };

  // Un son d'examen joue : on lit le mot quand il est fini
  const wait = sayAfter; sayAfter = 0;
  const sayNow = () => { if (wait) sayTimer = setTimeout(() => speak(q.say), wait); else speak(q.say); };
  if (q.type === "write") {
    if (q.listen) sayNow();
    // Une case qui passe à la ligne et s'agrandit : on voit toute sa phrase, même longue (remarque du 15 décembre).
    // « Retour » valide toujours la réponse ; un retour à la ligne collé devient un espace.
    zone.innerHTML = `<textarea id="inp" rows="1" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.listen ? "Écris la phrase…" : "Ta réponse…"}" aria-label="Ta réponse"></textarea>
      <div class="row" style="justify-content:space-between;margin-top:12px"><button class="ghost" id="idk">Je ne sais pas</button><button class="cta" id="go">Vérifier</button></div>`;
    const inp = document.getElementById("inp");
    const grow = () => { inp.style.height = "auto"; inp.style.height = inp.scrollHeight + (inp.offsetHeight - inp.clientHeight) + "px"; };
    inp.oninput = () => { if (/[\r\n]/.test(inp.value)) inp.value = inp.value.replace(/\s*[\r\n]+\s*/g, " "); grow(); };
    grow(); inp.focus();
    const lock = () => ["inp", "go", "idk"].forEach(id => document.getElementById(id).disabled = true);
    const submit = () => {
      if (answered || !inp.value.trim()) return;
      const [res, msg] = check(q, inp.value);
      lock(); finish(res, msg, inp.value);
    };
    inp.onkeydown = e => { if (e.key === "Enter" && !answered) { e.preventDefault(); e.stopPropagation(); submit(); } };
    document.getElementById("go").onclick = submit;
    document.getElementById("idk").onclick = () => { lock(); finish(false); };
  } else if (q.type === "choice") {
    if (q.sayFirst) sayNow();
    zone.innerHTML = `<div class="choices">${q.options.map((o, k) => `<button data-o="${esc(o)}"><kbd>${k + 1}</kbd><span>${esc(o)}</span></button>`).join("")}</div>`;
    const btns = [...zone.querySelectorAll("button")];
    const pick = b => {
      if (answered) return;
      btns.forEach(x => { x.disabled = true; if (x.dataset.o === q.answer) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); });
      finish(b.dataset.o === q.answer);
    };
    btns.forEach(b => b.onclick = () => pick(b));
    keyHandler = e => {
      if (e.key === "Escape") return document.getElementById("quit")?.click();
      const b = btns[+e.key - 1]; if (b) pick(b);
    };
  } else if (q.type === "oral") {
    // Dis-le à voix haute : tu parles, tu regardes la réponse, tu dis honnêtement si c'était juste
    const voice = liveVoice = makeRecorder();
    $app.querySelector(".qcard").classList.add("oral");
    zone.innerHTML = `<p class="sub-prompt" id="say-hint">Dis-le en néerlandais, à voix haute.</p>
      <div class="oral-tools">${voice.button()}<button class="cta" id="reveal">Voir la réponse</button></div>
      <div class="back-side" id="back-side"></div>
      <div class="row oral-grade" id="grade" hidden><button class="ghost" id="ko">Pas encore <kbd>1</kbd></button><button class="cta" id="ok">Je l'ai bien dit <kbd>2</kbd></button></div>
      ${redo ? `<p class="no-talk"><button class="linklike" id="no-talk">Je ne peux pas parler maintenant</button></p>` : ""}`;
    voice.bind();
    let revealed = false;
    const reveal = () => {
      if (revealed || answered) return; revealed = true;
      voice.stop();
      ["reveal", "say-hint"].forEach(id => document.getElementById(id)?.remove());
      document.querySelector(".no-talk")?.remove();
      document.getElementById("back-side").innerHTML = oralReveal(q.show, q.say);
      const rb = document.getElementById("rec");
      if (rb) { document.querySelector(".voice-row").prepend(rb); document.querySelector(".oral-tools")?.remove(); }
      voice.showVoice();
      document.getElementById("grade").hidden = false;
      document.getElementById("ok").focus({ preventScroll: true });
      speak(q.say);
    };
    const judge = good => {
      if (!revealed || answered) return; answered = true;
      voice.close(); liveVoice = null;
      ["ok", "ko"].forEach(id => document.getElementById(id).disabled = true);
      onAnswer(good);
      if (good) sfx("ok", sfxRun);
      setTimeout(onNext, good ? 420 : 250);
    };
    document.getElementById("reveal").onclick = reveal;
    document.getElementById("ok").onclick = () => judge(true);
    document.getElementById("ko").onclick = () => judge(false);
    document.getElementById("no-talk")?.addEventListener("click", () => { setTalk(false); redo(); });
    keyHandler = e => {
      if (e.key === " ") { e.preventDefault(); reveal(); }
      else if (revealed && e.key === "1") judge(false);
      else if (revealed && e.key === "2") judge(true);
      else if (e.key === "Escape") document.getElementById("quit")?.click();
    };
  } else {
    const words = orderTiles(q.answer);
    zone.innerHTML = `<div class="words" id="built" aria-label="Ta phrase"></div>
      <div class="words" id="pool">${shuffle(words).map(w => `<button>${esc(w)}</button>`).join("")}</div>
      <div class="row" style="justify-content:space-between;margin-top:8px"><button class="ghost" id="reset">Recommencer</button><button class="cta" id="go">Vérifier</button></div>`;
    const built = document.getElementById("built"), poolEl = document.getElementById("pool");
    poolEl.onclick = e => { const b = e.target.closest("button"); if (b && !answered) built.appendChild(b); };
    built.onclick = e => { const b = e.target.closest("button"); if (b && !answered) poolEl.appendChild(b); };
    document.getElementById("reset").onclick = () => [...built.children].forEach(b => poolEl.appendChild(b));
    document.getElementById("go").onclick = () => {
      if (answered || !built.children.length) return;
      document.getElementById("go").disabled = true; document.getElementById("reset").disabled = true;
      const mine = norm([...built.children].map(b => b.textContent).join(" "));
      finish((q.answers || [q.answer]).some(a => norm(a) === mine), "", mine);
    };
  }
}

// « Remets la phrase dans l'ordre » : des étiquettes sans indice, ni ponctuation (le point collé au dernier mot),
// ni majuscule en début de phrase (« Ik » dit par où commencer), sauf pour les noms propres (België, Brugge…).
// Les noms propres : les mots écrits avec une majuscule au milieu d'une phrase des leçons, et quelques lieux.
const TILE_PUNCT = /[.,!?;:¿¡"«»()…]|^[—–-]+$/g;
const sentenceStart = (toks, i) => i === 0 || /[.!?…]$|^[—–-]+$/.test(toks[i - 1]);   // après un point, ou après le tiret d'un dialogue
let properNames = null;
const NAME_PLACES = ["België", "Brussel", "Brugge", "Gent", "Antwerpen", "Leuven", "Luik", "Namen", "Bergen", "Mechelen", "Oostende", "Kortrijk", "Hasselt", "Vlaanderen", "Wallonië", "Nederland", "Frankrijk", "Duitsland", "Amsterdam", "Parijs", "Europa"];
function isProperName(w) {
  if (!properNames) {
    properNames = new Set(NAME_PLACES);
    for (const it of items()) for (const t of [it.nl, it.phrase].filter(Boolean)) {
      const toks = t.split(/\s+/);
      toks.forEach((tok, i) => { const w = tok.replace(TILE_PUNCT, ""); if (!sentenceStart(toks, i) && /^[A-ZÀ-Þ]/.test(w)) properNames.add(w); });
    }
  }
  return properNames.has(w);
}
// Les ordres acceptés : la phrase de la leçon, et ses autres formes (alt) faites exactement des mêmes étiquettes
// (« Volgend jaar wordt het huis verbouwd. » pour « Het huis wordt volgend jaar verbouwd. ») ; une autre forme
// qui change de mots ne vaut que pour « Traduis en néerlandais ».
const tileKey = s => orderTiles(s).map(norm).sort().join(" ");
function orderAnswers(it) {
  const key = tileKey(it.nl);
  return [it.nl, ...(it.alt || []).filter(a => tileKey(a) === key)];
}
function orderTiles(sentence) {
  const toks = sentence.split(/\s+/).filter(Boolean);
  return toks.map((tok, i) => {
    const w = tok.replace(TILE_PUNCT, "");
    const start = sentenceStart(toks, i);
    return start && !isProperName(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
  }).filter(Boolean);
}

function describe(it) {
  if (it.kind === "vocab") return `<b>${esc(withArt(it))}</b> — ${esc(it.fr)}`;
  if (it.kind === "phrase") return `<b>${esc(it.nl)}</b> — ${esc(it.fr)}`;
  if (it.kind === "verbe") return `<b>${esc(verbLine(it))}</b> — ${esc(it.fr)}`;
  if (it.kind === "trou") return `<b>${esc(it.phrase.replace("___", it.reponse))}</b>${it.explication ? ` <span class="muted">· ${esc(it.explication)}</span>` : ""}`;
  return `${esc(it.question)} → <b>${esc(it.reponse)}</b>${it.explication ? ` <span class="muted">· ${esc(it.explication)}</span>` : ""}`;
}

function done({ ok, asked, best, mistakes, again, back, before, vine, exam, quest, prep, failed }) {
  stopLiveVoice();
  inSession = false; keyHandler = null; sessPlant = null; sessCan = false; canRelay = null; sessJuf = false;
  const k = todayKey(), pot = quest ? state.pots.find(p => p.id === quest) : null;
  if (exam && !asked) delete state.exams[k];   // quitté avant la première question : la tentative ne compte pas
  const prepDone = !!(prep && asked && vine?.completed), lesToday = prep === k;   // séance finie jusqu'au bout
  if (prepDone) state.prep = { key: prep, ok, asked };
  const completed = !!(vine && vine.completed && asked);
  let qres = null, seed = null;
  if (pot && completed && potState(pot).asking) qres = finishQuest(pot, "water");
  else if (!exam && !pot && completed) seed = maybeSeed();
  save("profil");
  const L = life(), pct = asked ? Math.round(ok / asked * 100) : 0, goal = state.goal, th = todayH();
  const was = id => before.plants.find(b => b.id === id);
  // Les plantes arrosées pendant cette séance ; c'est la dernière qui parle (ou celle qui attend encore de l'eau)
  const newly = L.alive.filter(p => p.wet && !was(p.id)?.wet);
  const F = newly[newly.length - 1] || L.next || L.main, fb = (F && was(F.id)) || F || { g: 0 }, fg = F?.g ?? 0;
  const watered = newly.length > 0, passed = exam && ok >= EXAM_PASS;
  const leaf = fg > fb.g && fg < 11 && Math.floor(fg / 2) > Math.floor(fb.g / 2);
  const bud = fb.g < 11 && fg >= 11 && fg < BLOOM, bloomed = fb.g < BLOOM && fg >= BLOOM;
  const fi = L.alive.indexOf(F), left = Math.max(0, goal * (fi + 1) - th.total), nog = `${left} réponse${left > 1 ? "s" : ""}`;
  const together = newly.length > 1;
  // Le réveil : une plante faisait son drame (2 jours sans eau ou plus) et cette séance vient de l'arroser.
  // Si plusieurs se réveillent, c'est la plus dramatique qui parle.
  const R = pot || exam ? null : newly.filter(p => p.dryStart >= 2).sort((a, b) => b.dryStart - a.dryStart)[0] || null, revived = !!R;
  // Le petit air de fin : plus festif pour une fleur, un bouton ou un examen réussi
  examSfx = false;
  if (asked) { if (exam && passed) sfx("examWin"); else if (exam && failed) sfx("examFail"); else if (bloomed || bud || passed) sfx("bloom"); else if (watered || qres) sfx("water"); }
  const nv = myName() ? `, ${myName()}` : "";   // ton prénom, pour le merci et le bravo
  const [nl, fr, mood] = !asked ? ["Tot straks!", "À tout à l'heure !"]
    : pot ? (qres ? questLine(pot, qres) : ["Tot straks! Ik wacht op je.", "À tout à l'heure ! Je t'attends."])
    : exam ? (passed ? JUF.won : JUF.failed)   // Moeke juf : fausse bougonne si c'est réussi, taquine si c'est raté
    : bloomed ? ["Kijk, ik bloei!", "Regarde, je fleuris !", "happy"]
    : bud ? ["Kijk, een knopje!", "Regarde, un bouton de fleur !", "happy"]
    : prepDone ? (lesToday ? ["Tot straks in de les!", "À tout à l'heure au cours !", "happy"] : ["Tot morgen in de les!", "À demain au cours !", "happy"])
    : revived ? ["Ik leef nog! Merci, merci!", "Je suis vivante ! Merci, merci !", "happy"]
    : together ? [`Amai, we hebben ${newly.length === 2 ? "allebei" : "allemaal"} genoeg water!`, `Waouh, nous avons ${newly.length === 2 ? "toutes les deux" : "toutes"} assez d'eau !`, "happy"]
    : watered && leaf ? ["Amai, ik heb genoeg water! Kijk, een nieuw blaadje!", "Waouh, j'ai assez d'eau ! Regarde, une nouvelle feuille !", "happy"]
    : watered ? [`Mmm, lekker! Dank je wel${nv}. Ik heb genoeg water voor vandaag.`, `Miam ! Merci beaucoup${nv}. J'ai assez d'eau pour aujourd'hui, je grandis.`, "happy"]
    : F && !F.wet && !F.dried ? ["Merci! Nog een beetje water en ik groei.", `Merci ! Encore ${nog} et je grandis.`]
    : pct >= 85 ? [`Proficiat${nv}! Dat was straf.`, `Bravo${nv} ! C'était impressionnant.`, "happy"]
    : pct >= 60 ? ["Goed bezig!", "Bien joué !", "happy"] : ["Niet opgeven! Zo leer je het.", "On ne lâche rien ! C'est comme ça qu'on apprend."];
  const title = exam ? (passed ? `${ok}/${EXAM_N}` : "Gebuisd!") : !asked ? "Tot straks!" : prepDone ? "Klaar voor de les!" : pot ? (qres ? "Dankjewel!" : "Tot straks!") : pct >= 85 ? "Proficiat!" : pct >= 60 ? "Goed bezig!" : "Niet opgeven!";
  const sub = exam ? (passed ? "Examen réussi : +1 jour de réserve." : failed ? `${EXAM_ERRS + 1} erreurs : l'examen s'arrête là. ${ok} bonne(s) réponse(s) sur ${asked}.` : `${ok}/${EXAM_N} : il fallait ${EXAM_PASS} bonnes réponses.`)
    : !asked ? "Séance interrompue avant la première question."
    : pot && qres ? `${pot.name} est arrosée : ${ok} bonne(s) réponse(s) sur ${asked}.${qres.grew ? ` Sa fleur est maintenant ${SIZE_FR[potState(pot).size]}.` : ""}`
    : pot ? `${pot.name} attend toujours : termine les ${QUEST_N} questions pour l'arroser.`
    : `${ok} bonne(s) réponse(s) sur ${asked}.`;
  const backLabel = back === "plant" ? `Retour à ${nmOf(mainOf())}` : back === "kaart" ? "Retour à la carte" : back === "kalender" ? "Retour au calendrier" : `Retour : ${PLACES[back].nl}`;
  const bloom = !!(vine && vine.completed && asked) && !exam;
  const eng = asked && L.foundToday && L.stock > 0 && state.engSeen !== k && !L.dried;
  const toTower = !exam && !pot && L.wet && examState(L) === "ready";
  const seedC = seed ? seed.id : qres?.r.startsWith("seed:") ? qres.r.slice(5) : null;
  const who = pot ? { name: pot.name } : R || F;
  const pic = exam && asked ? moekeSVG(passed ? "proud" : "tease") : pot ? potSVG(pot, mood, "bounce") : revived ? `<span class="revive">${mascotOf(was(R.id), DRAMA_MOOD[dramaOf(was(R.id))] || "thirsty", "rv-old", { after: DR_DROPS })}${mascotOf(R, "happy", "rv-new")}</span>`
    : mascotOf(F, mood, watered || bloomed || passed ? "bounce" : "", { newLeaf: leaf, bloom: bloomed });
  $app.innerHTML = `${vine ? `<div class="sess-top done-top">${vineBox(vine.done, vine.total)}</div>` : ""}<div class="qcard done">
    <div class="done-plant" data-plant>${exam && asked ? `<div class="ph-plant juf-pic">${pic}</div>` : `<button class="ph-plant" data-tap aria-label="Chatouiller ${esc(nmOf(who))}">${pic}${pnameTag(who)}</button>`}
      <div class="bubble">${esc(nl)}<small>${frNb(fr)}</small></div></div>
    ${watered ? `<span class="badge-goal">${drop("full")} ${esc(et(newly.map(nmOf)))} ${newly.length > 1 ? "sont arrosées" : "est arrosée"} !</span>` : ""}${exam ? `<div class="done-tower">${towerSVG(L.reserve)}<small>${L.reserve}/${RESERVE_MAX} jour${L.reserve > 1 ? "s" : ""} de réserve</small></div>` : ""}
    <div class="big">${esc(title)}</div>
    <p class="muted">${esc(sub)}</p>
    <div class="done-stats">
      <div><span class="num">${asked}</span><span>goutte${asked > 1 ? "s" : ""} d'eau</span></div>
      <div><span class="num">${pct}%</span><span>de réussite</span></div>
      <div><span class="num">×${best}</span><span>meilleure série</span></div>
    </div>
    ${prep && asked ? (mistakes.length ? `<h3>À relire avant le cours</h3><ul class="mistakes prep-list">${mistakes.map(m => `<li><span>${describe(m)}</span>${speakBtn(sayOf(m))}</li>`).join("")}</ul>`
      : `<p class="prep-ok">Tout est juste : rien à relire avant le cours.</p>`) : ""}
    ${seedC ? seedCard(seedC, L) : ""}
    ${eng ? engCard(L) : ""}
    ${mistakes.length && !prep ? `<h3>À retenir</h3><ul class="mistakes">${mistakes.slice(0, 8).map(m => `<li>${describe(m)}</li>`).join("")}</ul>
      ${mistakes.length > 8 ? `<details class="more"><summary>Voir les ${mistakes.length - 8} autres</summary><ul class="mistakes">${mistakes.slice(8).map(m => `<li>${describe(m)}</li>`).join("")}</ul></details>` : ""}` : ""}
    <div class="row" style="justify-content:center"><button class="cta" id="home">${esc(backLabel)}</button>${toTower ? `<button class="ghost" id="to-tower">De watertoren</button>` : ""}${again ? `<button class="ghost" id="again">Encore une série${!exam && !pot && L.allWet && !seedC ? SEED_HINT : ""}</button>` : ""}</div></div>`;
  renderMe();
  if (vine) paintVine(document.getElementById("vine"), bloom ? vine.total : vine.done, vine.total, vine.leaves, { bloom });
  window.scrollTo(0, 0);
  if (asked && (pct >= 60 || watered || passed || bloomed || qres)) confetti();
  bindTickle();
  $app.querySelectorAll("[data-plant-seed]").forEach(b => b.onclick = () => { if (plantSeed(b.dataset.plantSeed, true)) go("plant"); });
  document.getElementById("seed-keep")?.addEventListener("click", () => document.getElementById("seed-card")?.remove());
  bindEng(id => {
    const f = plantFlash || ["", ""]; plantFlash = null;
    const box = $app.querySelector(".done-plant"), p = id && life().plants.find(x => x.id === id);
    if (p) box.querySelector(".ph-plant").innerHTML = mascotOf(p, "happy", "bounce", { bloom: p.g >= BLOOM }) + pnameTag(p);
    box.querySelector(".bubble").innerHTML = `${esc(f[0])}<small>${frNb(f[1])}</small>`;
    document.getElementById("eng-card")?.remove();
    renderMe();
  });
  document.getElementById("home").onclick = () => go(back);
  document.getElementById("to-tower")?.addEventListener("click", () => go("watertoren"));
  document.getElementById("again")?.addEventListener("click", again);
  document.getElementById("home").focus();
  keyHandler = e => { if (e.key === "Enter" && e.target.tagName !== "BUTTON") { e.preventDefault(); go(back); } };
}

// ═════════════════════════ Prépare ton cours : la veille, 12 questions sur le dernier cours ═════════════════════════
// Chaque leçon (ou chaque mot, phrase, exercice) porte « cours: "AAAA-MM-JJ" », le jeudi où on l'a vu en classe.
// On reprend ce qui a été vu au dernier cours ; s'il n'est pas encore dans l'app, le dernier cours qui y est.
// Les plus fragiles d'abord ; s'il en manque, celles pas encore vues dans l'app (avec présentation).
const PREP_N = 12;
const BOOK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.5C10 5 7.3 4.5 4 4.8v13.4c3.3-.3 6 .2 8 1.8 2-1.6 4.7-2.1 8-1.8V4.8c-3.3-.3-6 .2-8 1.7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6.5V20" stroke="currentColor" stroke-width="1.8"/></svg>`;
const coursOf = it => it.cours || it.lesson.cours || "";
function prevLes(t = nu()) {
  for (let n = 0; n < 400; n++) { const d = addDays(t, -n); if (isLesDay(d) && atTime(d, LES.end) <= t) return d; }
  return null;
}
function prepPlan() {
  const I = lesInfo();
  if (!I) return null;
  const prev = prevLes(I.t), since = prev ? dayKey(prev) : LES_START;
  const tagged = items().filter(it => coursOf(it) && coursOf(it) <= dayKey(I.t));
  if (!tagged.length) return null;
  const last = tagged.map(coursOf).sort().pop(), from = last >= since ? since : last;
  const pool = tagged.filter(it => coursOf(it) >= from);
  const fragile = (a, b) => srsOf(a).box - srsOf(b).box || (srsOf(b).lapses || 0) - (srsOf(a).lapses || 0) || (srsOf(a).last || 0) - (srsOf(b).last || 0);
  const seen = pool.filter(it => !isNew(it)).sort(fragile).slice(0, PREP_N);
  const fresh = pool.filter(isNew).slice(0, PREP_N - seen.length);
  return { I, key: dayKey(I.L.day), seen, fresh, n: seen.length + fresh.length, what: `le cours du ${dateFr(fromKey(last))}` };
}
// La carte de l'accueil : la veille du cours, et le jeudi jusqu'au début du cours
function prepCard() {
  const K = klasExamen();
  if (K && !K.during && K.dd <= 1) {
    const done = state.prep?.key === "kx:" + K.day ? state.prep : null;
    return `<section class="card prep kx${done ? " is-done" : ""}">
    <span class="prep-ico">${done ? ICON.ok : PEN}</span>
    <div class="prep-txt"><b>${done ? "Klaar voor het examen!" : K.dd ? "Morgen examen!" : `Vandaag examen om ${hm(LES.start)}!`}</b>
      <span>${done ? `${done.ok} sur ${done.asked} · tu peux recommencer` : `Une dernière révision ? ${KX_N} questions sur les points de l'examen (als, omdat, zou kunnen, les temps).`}</span></div>
    <button class="${done ? "ghost" : "cta"}" data-kx="plant">${done ? "Encore" : "Réviser"}</button></section>`;
  }
  const P = prepPlan();
  if (!P || P.I.during || P.I.dd > 1) return "";
  const kicker = P.I.dd === 1 ? "Morgen les!" : `Vandaag les om ${hm(LES.start)}!`;
  const done = state.prep?.key === P.key ? state.prep : null;
  return `<section class="card prep${done ? " is-done" : ""}">
    <span class="prep-ico">${done ? ICON.ok : BOOK}</span>
    <div class="prep-txt"><b>${done ? "Klaar voor de les!" : esc(kicker)}</b>
      <span>${done ? `${done.ok} sur ${done.asked} · tu peux recommencer` : `Prépare ton cours : ${P.n} questions sur ${esc(P.what)}`}</span></div>
    <button class="${done ? "ghost" : "cta"}" data-prep="plant">${done ? "Encore" : "Préparer"}</button></section>`;
}
function startPrep(back = "plant") {
  const P = prepPlan();
  if (!P) return;
  runSession(buildQueue(P.fresh, shuffle(P.seen)), items(), () => startPrep(back), back, { prep: P.key });
}
const bindPrep = () => { $app.querySelectorAll("[data-prep]").forEach(b => b.onclick = () => startPrep(b.dataset.prep)); bindKx(); };
// « Réviser » pour l'examen : la série de l'examen, les plus fragiles d'abord, puis celles jamais vues
function kxPlan() {
  const K = klasExamen();
  if (!K) return null;
  const pool = items([K.lesson]);
  const fragile = (a, b) => srsOf(a).box - srsOf(b).box || (srsOf(b).lapses || 0) - (srsOf(a).lapses || 0) || (srsOf(a).last || 0) - (srsOf(b).last || 0);
  const seen = pool.filter(it => !isNew(it)).sort(fragile).slice(0, KX_N), fresh = shuffle(pool.filter(isNew)).slice(0, KX_N - seen.length);
  return { K, pool, seen, fresh };
}
function startKx(back = "plant") {
  const P = kxPlan();
  if (P) runSession(buildQueue(P.fresh, shuffle(P.seen)), P.pool, () => startKx(back), back, { prep: "kx:" + P.K.day, kx: 1 });
}
function bindKx() { $app.querySelectorAll("[data-kx]").forEach(b => b.onclick = () => startKx(b.dataset.kx)); }
// Ce que la voix lit pour un élément (pour réécouter les erreurs)
const sayOf = m => m.kind === "vocab" ? withArt(m) : m.kind === "phrase" ? m.nl : m.kind === "verbe" ? verbSpeech(m)
  : m.kind === "trou" ? m.phrase.replace("___", m.reponse) : m.question.includes("___") ? m.question.replace("___", m.reponse) : m.reponse;

// ═════════════════════════ La carte (accueil) ═════════════════════════
function talkAsk() {
  const t = talkToday();
  return `<div class="talk-ask${t === null ? " waiting" : ""}" role="group" aria-label="Kunnen we praten? Des exercices à voix haute pendant la séance">
    <span class="talk-mic" aria-hidden="true">${MIC}</span>
    <span class="talk-q"><b>Kunnen we praten?</b><small>${t === null ? "Des exercices à voix haute aujourd'hui ?" : t ? "Oui : à voix haute aujourd'hui" : "Non : en silence aujourd'hui"}</small></span>
    <span class="talk-yn"><button data-talk="1" class="${t === true ? "on" : ""}" aria-pressed="${t === true}">Ja!</button><button data-talk="" class="${t === false ? "on" : ""}" aria-pressed="${t === false}">Nee</button></span>
  </div>`;
}
// Kunnen we praten? Ja! ou Nee, pour aujourd'hui ; la plante te répond
function bindTalk() {
  $app.querySelectorAll("[data-talk]").forEach(btn => btn.onclick = () => {
    setTalk(!!btn.dataset.talk);
    $app.querySelector(".talk-ask").outerHTML = talkAsk();
    bindTalk();
    const b = $app.querySelector(".plant-hero .bubble");
    const [nl, fr] = state.talk ? ["Fijn! Dan oefenen we ook je uitspraak.", "Chouette ! Alors on travaille aussi ta prononciation."] : ["Oké, dan oefenen we vandaag in stilte.", "D'accord, aujourd'hui on s'exerce en silence."];
    if (b) b.innerHTML = `${esc(nl)}<small>${frNb(fr)}</small>`;
  });
}
function home() {
  const { due, fresh } = dailyPlan();
  const L = life(), I = lesInfo(), th = todayH(), n = due.length + fresh.length;
  const M = L.main, A = L.alive, goal = state.goal, name = esc(pName());
  const left = Math.max(0, goal * A.length - th.total), minutes = Math.max(1, Math.round(left * .25));
  const nx = L.next, ni = A.indexOf(nx), thirsty = A.filter(p => !p.wet);
  const [say, sayFr, mood, cls] = plantSays(L, I);
  const ex = examState(L);
  // Les réponses remplissent les plantes l'une après l'autre : la jauge montre celle qu'on arrose maintenant
  const sub = L.today === "c" ? `Le cours compte comme arrosage : <b>${esc(et(A.map(nmOf)))}</b> ${A.length > 1 ? "sont arrosées" : "est arrosée"}`
    : L.allWet ? `<b>${th.total}</b> réponses · ${A.length > 1 ? "toutes tes plantes sont arrosées" : `${name} est arrosée`} pour aujourd'hui`
    : `<b>${Math.max(0, th.total - goal * ni)}/${goal}</b> réponses · encore ${goal * (ni + 1) - th.total} pour arroser ${esc(nmOf(nx))}${ni > 0 ? ` (${esc(et(A.slice(0, ni).map(nmOf)))} : arrosée${ni > 1 ? "s" : ""})` : ""}`;
  const more = n ? "Continuer la séance" : "Encore une série";
  const cta = L.dried ? "" : !L.allWet ? `<button class="cta" id="go-water">Arroser ${esc(et(thirsty.map(nmOf)))} · ${minutes} min</button>${L.wet && ex === "ready" ? `<button class="ghost" data-go="watertoren">De watertoren</button>` : ""}`
    : ex === "ready" ? `<button class="cta" data-go="watertoren">Passer à De watertoren</button><button class="ghost" id="go-water">${more}${SEED_HINT}</button>`
    : `<button class="ghost" id="go-water">${more}${SEED_HINT}</button>`;
  const lead = n ? `<b>${due.length}</b> à revoir · <b>${fresh.length}</b> jamais posée${fresh.length > 1 ? "s" : ""}` : "Rien de prévu aujourd'hui : une série dans tout ce que tu as vu.";
  const pots = state.pots, asking = potsAsking().length;
  const others = L.plants.filter(p => p !== M);
  const row = others.length ? `<div class="garden-row">${others.map(p => `<button class="gr-plant" data-tap data-who="${esc(nmOf(p))}" aria-label="Chatouiller ${esc(nmOf(p))}">${mascotOf(p)}${pnameTag(p)}${p.dried ? "" : `<i class="gr-w" title="${esc(DAY_FR[p.today] ?? "")}">${drop(p.wet ? "full" : p.today === "p" ? "half" : "empty")}</i>`}</button>`).join("")}</div>` : "";
  $app.innerHTML = `<div class="plant-home">
    <section class="hero plant-hero" data-plant>
      <h1 class="sr-only">Oefentuin</h1>
      <div class="ph-row">
        <button class="ph-plant" data-tap aria-label="Chatouiller ${name}">${mascotOf(M, mood, cls || "")}${pnameTag(M)}</button>
        <div class="ph-side${row ? " with-row" : ""}"><div class="bubble" aria-live="polite">${esc(say)}<small>${frNb(sayFr)}</small></div>${row}</div>
      </div>
      ${L.dried ? "" : `<div class="water can-row">${canBox(waterNow(L), "home-can")}<p>${sub}</p></div>`}
      ${cta && state.talkMode !== "never" ? talkAsk() : ""}
      ${cta ? `<div class="row cta-row">${cta}</div>` : ""}
      ${!L.allWet && !L.dried ? `<p class="lead">${lead}</p>` : ""}
    </section>
    ${prepCard()}
    ${askCard(L)}
    <div class="quick q3">
        <button data-go="thuis" class="q-icon"><span class="num">${BAG}${L.stock}</span><span>engrais${state.seeds.length ? ` · ${state.seeds.length} graine${state.seeds.length > 1 ? "s" : ""}` : ""}</span></button>
        <button data-go="watertoren" class="q-icon"><span class="num">${TOWER_I}${L.reserve}/${RESERVE_MAX}</span><span>jours de réserve</span></button>
        <button data-go="${asking ? "tuin" : "thuis"}" class="q-icon"><span class="num">${asking ? `<i class="bang">!</i>` : ""}${pots.length}</span><span>Mijn tuin${asking ? " · une demande" : ""}</span></button>
    </div>
  </div>`;
  document.getElementById("go-water")?.addEventListener("click", startDaily);
  bindTalk();
  bindMap(); bindTickle(); bindAsk(render); bindPrep();
  keyHandler = e => { if (e.key === "Enter" && !L.allWet && !L.dried && e.target === document.body) { e.preventDefault(); startDaily(); } };
}

// ═════════════════════════ Kaart : le village ═════════════════════════
// ═════════════════════════ Sur la carte : le moment de la journée, Moeke Tulp, la fête du jeudi ═════════════════════════
// En Flandre, 's middags = vers midi et 's namiddags = l'après-midi (aux Pays-Bas, 's middags veut dire l'après-midi).
function dayPart(t = nu()) {
  const h = t.getHours();
  return h >= 23 || h < 5 ? ["'s nachts", "la nuit"] : h < 12 ? ["'s morgens", "le matin"] : h < 14 ? ["'s middags", "vers midi"]
    : h < 18 ? ["'s namiddags", "l'après-midi"] : ["'s avonds", "le soir"];
}
// Le jour du cours, du matin jusqu'à la fin du cours : fête au village. "voor" avant le cours, "bezig" pendant.
function lesFeest() { const I = lesInfo(); return I && I.dd === 0 ? (I.during ? "bezig" : "voor") : null; }
// Moeke Tulp est sur la carte à la première visite de chaque jour, puis une fois sur deux (toujours le jour du cours),
// avec l'expression flamande du jour : la même toute la journée, une autre le lendemain. Pas de dialecte trop marqué ; « familier » quand c'est de la langue parlée.
// nl : l'expression · fr : l'équivalent en français · lit : le mot à mot (vide s'il est le même) · quand : quand on le dit
// tags : familier (langue parlée), flamand (typique de la Flandre). Touche Moeke (ou « Wat betekent dat? ») pour l'explication.
const MOEKE_ZEGT = [
  { nl: "Al doende leert men.", fr: "C'est en forgeant qu'on devient forgeron.", lit: "En faisant, on apprend.",
    quand: "Pour encourager quelqu'un qui débute : c'est en pratiquant qu'on apprend, pas seulement avec la théorie." },
  { nl: "Amai, goed bezig!", fr: "Ouah, tu t'en sors bien !", lit: "Amai, bien occupé !", tags: ["familier", "flamand"],
    quand: "Pour féliciter quelqu'un qui travaille bien. « Amai » dit l'étonnement ou l'admiration : on l'entend partout en Flandre." },
  { nl: "Het is hier geen duivenkot!", fr: "On n'est pas dans un moulin !", lit: "Ce n'est pas un pigeonnier, ici !", tags: ["familier", "flamand"],
    quand: "Quand les gens entrent et sortent sans arrêt, ou laissent la porte ouverte." },
  { nl: "Rome is ook niet op één dag gebouwd.", fr: "Rome ne s'est pas faite en un jour.", lit: "Rome non plus n'a pas été construite en un jour.",
    quand: "Pour rappeler que les grandes choses prennent du temps. Apprendre une langue aussi !" },
  { nl: "Dat is nu eens plezant!", fr: "Ça, c'est chouette !", lit: "Ça, c'est vraiment plaisant !", tags: ["flamand"],
    quand: "Quand quelque chose fait plaisir : une sortie, une soirée, une bonne nouvelle. « Plezant » (agréable, amusant) est très courant en Flandre." },
  { nl: "Een goed begin is het halve werk.", fr: "Un bon début, c'est la moitié du travail.", lit: "",
    quand: "Pour encourager à bien commencer : une fois lancé, le reste suit plus facilement." },
  { nl: "Zever in pakskes!", fr: "N'importe quoi !", lit: "Des bêtises en petits paquets !", tags: ["familier", "flamand"],
    quand: "Pour dire que ce que quelqu'un raconte n'a aucun sens. « Zever » = bêtises, radotage ; « een pakske » = un petit paquet." },
  { nl: "Iets onder de knie hebben.", fr: "Maîtriser quelque chose.", lit: "Avoir quelque chose sous le genou.",
    quand: "Quand on maîtrise bien une chose : « Ik heb de werkwoorden onder de knie. » (Je maîtrise les verbes.)" },
  { nl: "Ik heb er goesting in!", fr: "J'en ai bien envie !", lit: "", tags: ["familier", "flamand"],
    quand: "Pour dire qu'on a envie de quelque chose, ou qu'on est motivé : « Ik heb goesting in frietjes. » Le mot rappelle le français « goût »." },
  { nl: "Na regen komt zonneschijn.", fr: "Après la pluie, le beau temps.", lit: "Après la pluie vient le soleil.",
    quand: "Pour consoler : après un moment difficile, ça va aller mieux." },
  { nl: "Wablief?", fr: "Pardon ? Vous dites ?", lit: "Qu'est-ce qui vous plaît ? (de « Wat belieft u? »)", tags: ["flamand"],
    quand: "Quand on n'a pas bien entendu ce que quelqu'un vient de dire. C'est poli, et typiquement flamand." },
  { nl: "Twee vliegen in één klap slaan.", fr: "Faire d'une pierre deux coups.", lit: "Frapper deux mouches d'un seul coup.",
    quand: "Quand une seule action règle deux choses à la fois." },
  { nl: "Wat een schone dag!", fr: "Quelle belle journée !", lit: "", tags: ["flamand"],
    quand: "Quand il fait beau, ou qu'on passe une belle journée. En Flandre, « schoon » veut dire « beau » (et aussi « propre »)." },
  { nl: "Haastige spoed is zelden goed.", fr: "La précipitation est rarement bonne.", lit: "La hâte pressée est rarement bonne.",
    quand: "Pour dire de prendre son temps : quand on se dépêche trop, on fait des erreurs." },
  { nl: "Allee, komaan!", fr: "Allez, vas-y !", lit: "Allez, viens ! (« komaan » = « kom aan »)", tags: ["familier", "flamand"],
    quand: "Pour encourager quelqu'un, ou le presser un peu. « Allee » vient du français « allez » : on l'entend partout en Flandre." },
  { nl: "Met de deur in huis vallen.", fr: "Aller droit au but.", lit: "Tomber dans la maison avec la porte.",
    quand: "Quand on aborde tout de suite le sujet important, sans préambule." },
  { nl: "Het is weer van dat.", fr: "Et c'est reparti !", lit: "C'est de nouveau de ça.", tags: ["familier", "flamand"],
    quand: "Quand un ennui recommence : une panne, la pluie, une dispute…" },
  { nl: "Wie niet waagt, die niet wint.", fr: "Qui ne risque rien n'a rien.", lit: "Qui n'ose pas ne gagne pas.",
    quand: "Pour encourager à oser. Parler néerlandais au magasin, par exemple !" },
  { nl: "Zalig!", fr: "Génial ! Délicieux !", lit: "Bienheureux !", tags: ["flamand"],
    quand: "Pour dire que quelque chose est merveilleux : un plat, des vacances, un moment. Très courant en Flandre." },
  { nl: "Een kat in een zak kopen.", fr: "Acheter les yeux fermés (et se faire avoir).", lit: "Acheter un chat dans un sac.",
    quand: "Quand on achète quelque chose sans l'avoir bien regardé, et qu'on est déçu." },
  { nl: "Doe maar op je gemak.", fr: "Prends ton temps, rien ne presse.", lit: "Fais seulement à ton aise.",
    quand: "Pour rassurer quelqu'un : il n'y a pas d'urgence. En Flandre, on dit aussi « op uw gemak »." },
  { nl: "Van een mug een olifant maken.", fr: "En faire tout un plat.", lit: "Faire d'un moustique un éléphant.",
    quand: "Quand quelqu'un exagère un petit problème." },
  { nl: "Straf, hè!", fr: "Fort, hein ! Impressionnant !", lit: "Sévère, hein !", tags: ["familier", "flamand"],
    quand: "Pour dire que quelque chose est impressionnant ou incroyable : « Dat is straf! » En Flandre, « straf » veut dire « fort »." },
  { nl: "Beter een vogel in de hand dan tien in de lucht.", fr: "Un tiens vaut mieux que deux tu l'auras.", lit: "Mieux vaut un oiseau dans la main que dix dans les airs.",
    quand: "Pour dire qu'il vaut mieux garder ce qu'on a que risquer de tout perdre en voulant plus." },
  { nl: "Ik zie je graag.", fr: "Je t'aime.", lit: "Je te vois volontiers.", tags: ["flamand"],
    quand: "En Flandre, c'est la façon courante de dire « je t'aime » à quelqu'un qu'on aime : son amoureux, ses enfants, ses proches." },
  { nl: "Het regent pijpenstelen.", fr: "Il pleut des cordes.", lit: "Il pleut des tuyaux de pipe.",
    quand: "Quand il pleut très fort. En Belgique, ça sert souvent !" },
  { nl: "Ambetant, hè!", fr: "Embêtant, hein !", lit: "", tags: ["familier", "flamand"],
    quand: "Quand quelque chose est ennuyeux ou contrariant. Le mot vient tout droit du français « embêtant »." },
  { nl: "Zijn beste beentje voorzetten.", fr: "Faire de son mieux.", lit: "Avancer sa meilleure petite jambe.",
    quand: "Quand on fait un effort particulier pour bien faire : à un examen, à un entretien…" },
  { nl: "Mijn gedacht!", fr: "C'est bien ce que je pense !", lit: "Ma pensée !", tags: ["familier", "flamand"],
    quand: "Pour dire qu'on est tout à fait d'accord avec ce qui vient d'être dit." },
  { nl: "Het ijs breken.", fr: "Briser la glace.", lit: "",
    quand: "Quand on fait le premier pas pour détendre l'atmosphère avec des gens qu'on ne connaît pas." },
  { nl: "Een tas koffie, iemand?", fr: "Une tasse de café, quelqu'un ?", lit: "", tags: ["flamand"],
    quand: "Pour proposer un café. En Flandre, on dit « een tas koffie » (une tasse de café), ou simplement « een koffie »." },
  { nl: "Eerst zien, dan geloven.", fr: "Il faut le voir pour le croire.", lit: "D'abord voir, ensuite croire.",
    quand: "Quand on doute de ce qu'on nous raconte." },
  { nl: "Ik ben het beu.", fr: "J'en ai marre.", lit: "J'en suis las.", tags: ["flamand"],
    quand: "Quand on en a assez de quelque chose : « Ik ben die regen beu! » « Beu » est typiquement flamand." },
  { nl: "Hoe meer zielen, hoe meer vreugde.", fr: "Plus on est de fous, plus on rit.", lit: "Plus il y a d'âmes, plus il y a de joie.",
    quand: "Pour inviter quelqu'un à se joindre au groupe." },
  { nl: "Niet getreurd!", fr: "Ne te désole pas, ça va aller !", lit: "Pas de tristesse ! (« treuren » = être triste)",
    quand: "Pour consoler après un petit échec : ce n'est pas grave, on continue." },
  { nl: "De kat uit de boom kijken.", fr: "Attendre de voir comment les choses tournent.", lit: "Regarder le chat descendre de l'arbre.",
    quand: "Quand on attend prudemment avant d'agir ou de donner son avis." },
  { nl: "Proficiat!", fr: "Félicitations !", lit: "", tags: ["flamand"],
    quand: "Pour féliciter : un anniversaire, une réussite, une naissance. C'est le mot habituel en Flandre (du latin : « que cela te profite »)." },
  { nl: "Door de bomen het bos niet meer zien.", fr: "Ne plus s'y retrouver.", lit: "Ne plus voir la forêt à cause des arbres.",
    quand: "Quand il y a tellement de détails qu'on perd la vue d'ensemble." },
  { nl: "Dat is de max!", fr: "C'est génial !", lit: "C'est le max !", tags: ["familier", "flamand"],
    quand: "Pour dire que quelque chose est super. C'est la langue des jeunes, très familière." },
  { nl: "In de wolken zijn.", fr: "Être aux anges.", lit: "Être dans les nuages.",
    quand: "Quand on est très heureux. Attention : en français, « être dans les nuages » veut dire rêvasser ; ici, c'est la joie !" },
  { nl: "Hou je goed!", fr: "Prends soin de toi ! Tiens bon !", lit: "Tiens-toi bien !",
    quand: "Pour dire au revoir chaleureusement, ou pour encourager quelqu'un dans un moment difficile." },
  { nl: "Iemand een hart onder de riem steken.", fr: "Remonter le moral de quelqu'un.", lit: "Glisser un cœur sous la ceinture de quelqu'un.",
    quand: "Quand on encourage quelqu'un qui traverse un moment difficile." },
  { nl: "Smakelijk!", fr: "Bon appétit !", lit: "Savoureux !",
    quand: "Avant de manger, ou en servant un plat. En entier : « Smakelijk eten! »" },
  { nl: "Dat is niet van de poes.", fr: "Ce n'est pas rien !", lit: "Ce n'est pas du chat.",
    quand: "Quand quelque chose est plus difficile, plus grand ou plus fort qu'on ne pensait : un examen, une facture salée…" },
  { nl: "Santé!", fr: "Santé !", lit: "", tags: ["flamand"],
    quand: "Pour trinquer. En Flandre, on dit souvent « santé », comme en français, ou « schol! ». « Gezondheid! », c'est quand quelqu'un éternue." },
  { nl: "Een appeltje voor de dorst.", fr: "Une poire pour la soif.", lit: "Une petite pomme pour la soif.",
    quand: "De l'argent mis de côté pour plus tard, en cas de besoin. Comme la réserve d'eau du watertoren !" },
  { nl: "Goed gedaan!", fr: "Bien joué !", lit: "Bien fait !",
    quand: "Pour féliciter quelqu'un qui a réussi quelque chose. Attention : ça ne veut pas dire « bien fait pour toi » !" },
  { nl: "Daar kan ik kop noch staart aan krijgen.", fr: "Je n'y comprends rien.", lit: "Je n'arrive à y trouver ni tête ni queue.",
    quand: "Quand une explication ou un texte est trop confus pour être compris." },
  { nl: "Oefening baart kunst.", fr: "C'est en s'exerçant qu'on progresse.", lit: "L'exercice donne naissance à l'art.",
    quand: "Pour encourager à continuer de s'entraîner. Comme dans l'Oefentuin !" },
  { nl: "Een babbeltje doen.", fr: "Faire un brin de causette.", lit: "Faire un petit bavardage.",
    quand: "Quand on discute un peu, sans sujet précis, avec un voisin ou un collègue. Parfait pour pratiquer son néerlandais !" }
];
// Le jour du cours, Moeke dit autre chose (avec son explication aussi)
const MOEKE_LES = {
  voor: { nl: "Vandaag les! Ik ben fier op jou!", fr: "Cours aujourd'hui ! Je suis fière de toi !", lit: "", mood: "happy", tags: ["flamand"],
    quand: "Moeke est fière que tu ailles au cours. En Flandre, on dit « fier op iemand zijn » plutôt que « trots »." },
  bezig: { nl: "Sst… de les is bezig!", fr: "Chut… le cours a commencé !", lit: "Chut… le cours est occupé !", mood: "wink",
    quand: "« Bezig » veut dire « en train de se faire » : « Ik ben bezig » = je suis occupé·e, je suis en train." }
};
// Moeke demande ton prénom une fois, sur la carte, si tu ne l'as pas vu dans l'histoire ; puis elle te répond
const MOEKE_NAAM = { ask: true, nl: "Hoe heet jij eigenlijk?", fr: "Au fait, comment tu t'appelles ?", mood: "talk" };
const moekeHello = n => ({ nl: `Aangenaam, ${n}!`, fr: `Enchantée, ${n} !`, lit: "Agréable !", mood: "happy",
  quand: "Quand on fait connaissance : on se serre la main et on dit « Aangenaam! ». On peut aussi dire « Leuk je te leren kennen! »." });
const MOEKE_NONAME = { nl: "Geen probleem!", fr: "Pas de problème !", lit: "", mood: "wink",
  quand: "Pour dire que ce n'est pas grave, que ça ne dérange pas. Tu pourras toujours donner ton prénom plus tard, dans Thuis › Réglages." };
// La première visite de la carte : Moeke présente le village en 3 bulles (les lieux dont elle parle bougent)
const MOEKE_TOUR = [
  { nl: "Welkom in ons dorp!", fr: "Bienvenue dans notre village ! Chaque endroit est un exercice : touche-le pour y entrer.", hl: ["markt", "bib", "station", "cafe", "sporthal", "park", "thuis", "watertoren"] },
  { nl: "Hoe meer je oefent, hoe groter het dorp wordt!", fr: "Plus tu t'entraînes, plus le village grandit ! Chaque lieu grandit à son rythme, quand tu maîtrises ses mots : de markt, de bib, het station et het café ont chacun 3 tailles.", hl: ["markt", "bib", "station", "cafe"] },
  { nl: "Zie je het lichtje op de watertoren?", fr: "Tu vois la petite lumière en haut du château d'eau ? Quand elle brille, l'examen du jour t'attend. Et les petits chiffres disent ce que tu peux revoir aujourd'hui.", hl: ["watertoren"] }
];
const tourStep = (i, hi = "") => ({ ...MOEKE_TOUR[i], tour: i, mood: i === MOEKE_TOUR.length - 1 ? "happy" : "talk", hi });
function moekeOnMap(fest) {
  const n = myName();
  if (fest === "voor" && n) return { ...MOEKE_LES.voor, nl: `Vandaag les, ${n}! Ik ben fier op jou!`, fr: `Cours aujourd'hui, ${n} ! Je suis fière de toi !` };
  if (fest) return MOEKE_LES[fest];
  if (!state.nameAsked) return MOEKE_NAAM;
  if (!state.mapTour) return tourStep(0, n ? greeting(n)[0] : "");
  const k = dayKey(nu()), first = state.moekeDay !== k;
  if (first) { state.moekeDay = k; save(); }   // première visite du jour : elle est toujours là (et te dit bonjour par ton prénom)
  else if (Math.random() >= 1 / 2) return null;
  return { ...MOEKE_ZEGT[((daysBetween(new Date(2026, 0, 1), nu()) % MOEKE_ZEGT.length) + MOEKE_ZEGT.length) % MOEKE_ZEGT.length], mood: "talk",
    hi: first && n ? greeting(n)[0] : "", alt: folkHint() };   // alt : « Tik eens op… », en alternance avec l'expression (startFolkCycle)
}
// La bulle de Moeke sur la carte (et Moeke elle-même, qu'on touche pour l'explication)
function moekeBubble(mk) {
  const say = mk.hi ? `${mk.hi} ${mk.nl}` : mk.nl;
  if (mk.tour !== undefined) {
    const last = mk.tour === MOEKE_TOUR.length - 1;
    return `<div class="mk-bubble">${mk.hi ? `<p class="mk-hi">${esc(mk.hi)}</p>` : ""}<p class="nl">${esc(mk.nl)}${speakBtn(say)}</p><p class="fr">${frNb(mk.fr)}</p>
      <div class="mk-tour"><span class="mk-dots" role="img" aria-label="Étape ${mk.tour + 1} sur ${MOEKE_TOUR.length}">${MOEKE_TOUR.map((_, i) => `<i class="${i === mk.tour ? "on" : ""}"></i>`).join("")}</span>
        <button class="cta" id="mk-next">${last ? `Begrepen! <span class="mk-fr">(compris)</span>` : `Verder <span class="mk-fr">(suivant)</span>`}</button></div></div>
    <button class="mk-btn" aria-label="Moeke Tulp : la suite">${moekeSVG(mk.mood)}</button>`;
  }
  const tik = mk.alt ? `</div><div class="mk-pane mk-tik" aria-hidden="true"><p class="nl">${esc(mk.alt.nl)}${speakBtn(mk.alt.nl)}</p><p class="fr">${frNb(mk.alt.fr)}</p></div></div>` : "";
  return `<div class="mk-bubble">${tik ? `<div class="mk-panes"><div class="mk-pane on">` : ""}${mk.hi ? `<p class="mk-hi">${esc(mk.hi)}</p>` : ""}<p class="nl">${esc(mk.nl)}${speakBtn(say)}</p><p class="fr">${frNb(mk.fr)}</p>
      ${mk.ask ? `<div class="own show mk-name"><input type="text" id="mk-name" maxlength="16" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" placeholder="Je voornaam…" aria-label="Ton prénom"><button class="cta" id="mk-name-ok">Oké</button></div>
        <button class="mk-why" id="mk-noname">Liever niet <span class="mk-fr">(plutôt pas)</span></button>`
      : `<button class="mk-why" aria-expanded="false" aria-controls="mk-uitleg">${MK_WHY}</button>
        <div class="mk-uitleg" id="mk-uitleg" hidden>${mk.lit ? `<p><b>Mot à mot :</b> ${frNb(mk.lit)}</p>` : ""}<p><b>Quand on le dit :</b> ${frNb(mk.quand)}</p>${mk.tags?.length ? `<p class="mk-tags">${mk.tags.map(t => `<span>${t}</span>`).join("")}</p>` : ""}</div>`}${tik}</div>
    <button class="mk-btn" ${mk.ask ? `aria-label="Moeke Tulp te demande ton prénom"` : `aria-expanded="false" aria-controls="mk-uitleg" aria-label="Moeke Tulp : ce que veut dire « ${esc(mk.nl)} »"`}>${moekeSVG(mk.mood)}</button>`;
}
// Les fanions de la fête, tendus entre deux points
function festFlags(x1, y1, x2, y2, sag, n, night) {
  const cols = ["#f28b82", "#f6d36b", "#7fbf8f", "#9cc3f0", "#f2a3b3", "#c9a7f0"];
  const at = u => [(1 - u) ** 2 * x1 + 2 * u * (1 - u) * (x1 + x2) / 2 + u * u * x2, (1 - u) ** 2 * y1 + 2 * u * (1 - u) * ((y1 + y2) / 2 + sag * 2) + u * u * y2];
  let flags = "";
  for (let i = 0; i < n; i++) {
    const [ax, ay] = at((i + .2) / n), [bx, by] = at((i + .8) / n), mx = (ax + bx) / 2, my = (ay + by) / 2;
    flags += `<path d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}L${mx.toFixed(1)} ${(my + 9).toFixed(1)}Z" fill="${cols[i % cols.length]}"/>`;
  }
  return `<g class="fest-flags" opacity="${night ? .8 : 1}"><path d="M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + sag * 2} ${x2} ${y2}" stroke="${night ? "#8a8f8c" : "#9b8a75"}" stroke-width="1" fill="none"/>${flags}</g>`;
}
function festSVG(fest, p, kerst) {
  const text = fest === "bezig" ? "De les is bezig" : `Vandaag les! · ${hm(LES.start)}`;
  const confetti = [[60, 168], [92, 196], [118, 160], [212, 162], [238, 198], [270, 170], [150, 150], [184, 206]]
    .map(([x, y], i) => `<rect x="${x}" y="${y}" width="4" height="2.4" rx="1" transform="rotate(${i * 47} ${x} ${y})" fill="${["#f28b82", "#f6d36b", "#9cc3f0", "#7fbf8f"][i % 4]}"/>`).join("");
  return `<g class="fest" aria-hidden="true">${festFlags(116, 62, 214, 62, 7, 9, p.night)}${kerst ? festFlags(118, 282, 178, 282, 5, 6, p.night) : festFlags(118, 280, 212, 280, 7, 9, p.night)}
    <g opacity="${p.night ? .85 : 1}">${confetti}
      <path d="M100 172V206M228 172V206" stroke="${p.night ? "#8a8f8c" : "#9b8a75"}" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M100 176Q164 168 228 176" stroke="${p.night ? "#8a8f8c" : "#9b8a75"}" stroke-width="1" fill="none"/>
      <rect x="108" y="173" width="112" height="22" rx="6" fill="${p.night ? "#c8554f" : "#e0665f"}"/>
      <text x="164" y="188" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${esc(text)}</text></g></g>`;
}

const MK_WHY = `Wat betekent dat? <span class="mk-fr">(l'explication)</span>`, MK_OK = `Begrepen! <span class="mk-fr">(compris)</span>`;
function bindMoeke(mk) {
  if (mk?.ask) return bindMoekeAsk();
  if (mk?.tour !== undefined) return bindMoekeTour(mk);
  const why = $app.querySelector(".mk-why");
  if (!why) return;
  const box = document.getElementById("mk-uitleg"), moeke = $app.querySelector(".mk-btn");
  const toggle = () => {
    const open = box.hidden;
    box.hidden = !open;
    [why, moeke].forEach(b => b.setAttribute("aria-expanded", open));
    why.innerHTML = open ? MK_OK : MK_WHY;
    moeke.innerHTML = moekeSVG(open ? "wink" : mk.mood);   // elle fait un clin d'œil en expliquant
  };
  why.onclick = toggle; moeke.onclick = toggle;
}

// Moeke demande ton prénom : « Oké » (ou Entrée) l'enregistre, « Liever niet » passe ; sa bulle te répond
// La visite du village : « Verder » passe à la bulle suivante ; à la dernière, c'est vu (même sans toucher « Begrepen! »)
function bindMoekeTour(mk) {
  const box = $app.querySelector(".map-moeke"), last = mk.tour === MOEKE_TOUR.length - 1;
  $app.querySelectorAll(".map .place").forEach(g => g.classList.toggle("tour-hl", MOEKE_TOUR[mk.tour].hl.includes(g.dataset.go)));
  if (last && !state.mapTour) { state.mapTour = 1; save(); }
  const next = () => {
    if (last) return village();
    const n = tourStep(mk.tour + 1);
    box.innerHTML = moekeBubble(n); bindMoeke(n);
  };
  box.querySelector("#mk-next").onclick = next;
  box.querySelector(".mk-btn").onclick = next;
}
function bindMoekeAsk() {
  const box = $app.querySelector(".map-moeke"), inp = box.querySelector("#mk-name");
  const reply = mk => { box.innerHTML = moekeBubble(mk); bindMoeke(mk); };
  const ok = () => { const n = setMyName(inp.value); if (n) reply(moekeHello(n)); else inp.focus(); };
  box.querySelector("#mk-name-ok").onclick = ok;
  inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); inp.blur(); ok(); } };
  box.querySelector("#mk-noname").onclick = () => { setMyName(""); reply(MOEKE_NONAME); };
  box.querySelector(".mk-btn").onclick = () => inp.focus();
}

function village() {
  const night = isNight(), hour = nu().getHours(), fest = lesFeest(), [dp, dpFr] = dayPart(), mk = moekeOnMap(fest);
  const where = night && (hour >= 21 || hour < 5) ? ["Nog even oefenen voor het slapengaan?", "Un dernier petit entraînement avant de dormir ?"] : ["Waar gaan we vandaag naartoe?", "Où va-t-on aujourd'hui ?"];
  $app.innerHTML = `<div class="village">
    <section class="map-card${fest ? " is-fest" : ""}">
      <h1 class="sr-only">Kaart</h1>
      <p class="map-moment">${night ? ICON.moon : ICON.sun}<b>${esc(dp)}</b><span>· ${esc(dpFr)}</span>${speakBtn(dp)}</p>
      ${mk ? `<div class="map-moeke">${moekeBubble(mk)}</div>` : `<p class="map-title">${esc(where[0])}<small>${esc(where[1])}</small></p>`}
      ${mapSVG(fest)}
    </section>
  </div>`;
  bindMap(); bindMoeke(mk);
  const pk = mk?.alt?.poke; startFolkCycle(mk);
  if (pk) $app.querySelectorAll(".map .fig").forEach(g => { if (g.dataset.say === pk || (/schaats/.test(pk) && /schaats/.test(g.dataset.say))) g.classList.add("poke"); });
}

// ═════════════════════════ Kalender : les jours d'affilée, le prochain cours, les congés ═════════════════════════
let kalOff = 0;   // le mois affiché, compté depuis le mois en cours
function kalender() {
  const L = life(), I = lesInfo(), t0 = nu(), rec = Math.max(L.best, L.streak), s = L.streak > 1 ? "s" : "";
  const firstKey = [state.since, ...state.history.map(h => h.date)].filter(Boolean).sort()[0] || todayKey(), f0 = fromKey(firstKey);
  const minOff = Math.min(0, (f0.getFullYear() - t0.getFullYear()) * 12 + f0.getMonth() - t0.getMonth()), maxOff = 12;
  kalOff = Math.max(minOff, Math.min(maxOff, kalOff));
  const first = new Date(t0.getFullYear(), t0.getMonth() + kalOff, 1), y = first.getFullYear(), m = first.getMonth();
  const n = new Date(y, m + 1, 0).getDate(), k0 = dayKey(first), k1 = dayKey(new Date(y, m, n));
  const cells = Array.from({ length: (first.getDay() + 6) % 7 }, () => `<i class="pad" aria-hidden="true"></i>`);
  let wet = 0, past = 0;
  const nos = [];
  for (let dn = 1; dn <= n; dn++) {
    const d = new Date(y, m, dn), k = dayKey(d), rel = daysBetween(t0, d), c = rel > 0 ? undefined : L.codes[k];
    const v = vakantieOf(d), f = FEESTDAGEN[k], kx = EXAMENS.find(E => E.day === k);
    // Un jeudi de cours à venir (ou aujourd'hui, tant qu'il n'est pas noté) porte la pastille « les »
    const les = isLesDay(d) && (rel > 0 || (rel === 0 && c !== "w" && c !== "c"));
    if (c === "w" || c === "c") wet++;
    const no = isLesDay(d) ? lessonNo(d) : 0;
    if (no) nos.push(no);
    if (rel <= 0) past++;
    const what = (no ? `cours n° ${no} · ` : "") + (kx ? `${kx.fr} · ` : "") + (les ? (rel > 0 ? "à venir" : "aujourd'hui") : c !== undefined ? DAY_FR[c] ?? "—" : v ? v[3] : f ? f[1] : rel > 0 ? "à venir" : "—");
    const cls = [rel === 0 && "today", rel > 0 && "future", (v || f) && "off", les && "les"].filter(Boolean).join(" ");
    cells.push(`<i class="${cls}" title="${dateFr(d)} : ${esc(what)}">${les ? `<b class="les-dot${kx ? " ex" : ""}">${kx ? "ex" : "les"}</b>` : c !== undefined ? dayIcon(c) : ""}<span>${dn}</span></i>`);
  }
  const kxs = EXAMENS.filter(E => E.day >= k0 && E.day <= k1);
  const offs = [
    ...kxs.map(E => `<li class="ex"><b>Schriftelijk examen</b> · ${frNb(`${cap(E.fr)} le jeudi ${dateFr(fromKey(E.day))} : ${E.wat}.`)}</li>`),
    ...VAKANTIES.filter(([a, b]) => a <= k1 && b >= k0).map(([a, b, nl, fr]) => `<li><b>${esc(cap(nl))}</b> · ${frNb(`${cap(fr)}, du ${dateFr(fromKey(a))} au ${dateFr(fromKey(b))} : pas de cours.`)}</li>`),
    ...Object.entries(FEESTDAGEN).filter(([k]) => k >= k0 && k <= k1).map(([k, [nl, fr]]) => `<li><b>${esc(nl)}</b> · ${frNb(`${fr}, le jeudi ${dateFr(fromKey(k))} : pas de cours.`)}</li>`)
  ];
  const sum = [past ? `${wet} jour${wet > 1 ? "s" : ""} arrosé${wet > 1 ? "s" : ""}` : "",
    nos.length ? `${nos.length} cours (n° ${nos[0]}${nos.length > 1 ? ` à ${nos[nos.length - 1]}` : ""})` : "pas de cours"].filter(Boolean).join(" · ");
  $app.innerHTML = `<div class="kal">
    <h1 class="sr-only">Kalender</h1>
    <section class="kal-hero">
      <div class="kal-streak">${drop("full")}<div><span class="num">${L.streak}</span><b>jour${s} arrosé${s} d'affilée</b><small>record : ${rec}</small></div></div>
      <button class="kal-res" data-go="watertoren">${towerSVG(L.reserve)}<span><b>${L.reserve}/${RESERVE_MAX}</b>jour${L.reserve > 1 ? "s" : ""} de réserve<small>De watertoren ›</small></span></button>
    </section>
    ${lesCard(I, false)}
    ${I && !I.kx && prepPlan() ? `<p class="row prep-row"><button class="ghost" data-prep="kalender">${BOOK}Prépare le cours du ${dateFr(I.L.day)}</button></p>` : ""}
    <section class="panel kal-month">
      <div class="kal-nav">
        <button class="kal-arrow" id="kal-prev" aria-label="Mois précédent"${kalOff <= minOff ? " disabled" : ""}>${ICON.back}</button>
        <h2 class="sec">${cap(MAANDEN[m])} ${y}<small>${MOIS[m]}</small></h2>
        <button class="kal-arrow next" id="kal-next" aria-label="Mois suivant"${kalOff >= maxOff ? " disabled" : ""}>${ICON.back}</button>
      </div>
      <div class="dgrid">${["ma", "di", "wo", "do", "vr", "za", "zo"].map(x => `<b>${x}</b>`).join("")}${cells.join("")}</div>
      <p class="kal-sum">${sum}${kalOff ? ` <button class="kal-now" id="kal-now">Terug naar vandaag</button>` : ""}</p>
      ${offs.length ? `<ul class="kal-off">${offs.join("")}</ul>` : ""}
      <p class="dlegend"><span>${drop("full")}arrosée</span><span>${drop("half")}un peu d'eau</span><span>${drop("miss")}sans eau</span><span>${TOWER_I}réserve</span><span>${STAR}au cours</span><span><b class="les-dot">les</b>cours prévu</span>${kxs.length ? `<span><b class="les-dot ex">ex</b>examen</span>` : ""}<span><i class="sw-off"></i>congé</span></p>
    </section>
    <details class="rules panel"><summary>Comment ça marche ?</summary><table>${RULES.map(([t, d]) => `<tr><th>${esc(t)}</th><td>${frNb(d)}</td></tr>`).join("")}</table></details>
  </div>`;
  const move = dm => { kalOff += dm; kalender(); };
  document.getElementById("kal-prev").onclick = () => move(-1);
  document.getElementById("kal-next").onclick = () => move(1);
  document.getElementById("kal-now")?.addEventListener("click", () => move(-kalOff));
  bindMap(); bindPrep(); bindKx();
  keyHandler = e => { if (e.key === "ArrowLeft" && kalOff > minOff) move(-1); else if (e.key === "ArrowRight" && kalOff < maxOff) move(1); };
}

// ═════════════════════════ Het examen : la page qui regroupe la préparation de l'examen de la classe ═════════════════════════
// De vorm (la série de l'examen), Lezen (un texte à lire), Luisteren (un texte lu par la voix). Les textes : window.TEKSTEN.
const TEKSTEN = window.TEKSTEN || [], SCHRIJVEN = window.SCHRIJVEN || [], SX = window.SCHRIJF_SOORT || {};
const SCHRIFT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h9l4 4V20a.5.5 0 0 1-.5.5h-12A.5.5 0 0 1 6 20z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 11h7M9 14.5h7M9 18h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const kxTile = (attr, ico, t, sub, st) => `<button class="kx-tile" ${attr}><span class="kx-ic">${ico}</span><span class="kx-tx"><b>${t}</b><small>${sub}</small></span>${st ? `<span class="kx-st">${st}</span>` : ""}</button>`;
const HEADSET = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="3.5" y="13" width="4.5" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="16" y="13" width="4.5" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`;
const KX_SOORT = { lezen: ["Lezen", "Lees de tekst"], luisteren: ["Luisteren", "Luister naar het fragment"] };
const KX_WRITE = {   // on écrit d'abord le sien (comme à l'examen), puis on compare : pas de note
  titel: ["Schrijf eerst zelf een titel.", "Écris d'abord ton propre titre.", "Jouw titel"],
  zin: { lezen: ["Schrijf eerst zelf één zin over de tekst.", "Écris d'abord ta propre phrase de résumé.", "Jouw zin"],
    luisteren: ["Schrijf eerst zelf één zin over het fragment.", "Écris d'abord ta propre phrase de résumé.", "Jouw zin"] }
};
const kxOf = soort => TEKSTEN.filter(t => t.soort === soort);
const kxDone = soort => kxOf(soort).filter(t => state.teksten[t.id]).length;
// Le prochain texte : le premier pas encore fait, sinon celui fait il y a le plus longtemps (jamais celui qu'on vient de finir, s'il y en a d'autres)
function kxNext(soort, not = "") {
  const ts = kxOf(soort).filter(t => t.id !== not || kxOf(soort).length === 1);
  return ts.find(t => !state.teksten[t.id]) || ts.slice().sort((a, b) => (state.teksten[a.id].t || 0) - (state.teksten[b.id].t || 0))[0] || null;
}
function kxOpen(soort, not = "") {
  const T = kxNext(soort, not);
  if (!T) return;
  stopSpeech();
  // Les propositions sont mélangées, sauf Juist / Fout
  kxRun = { T, i: 0, ok: 0, picked: null, mine: null, heard: 0, order: T.vragen.map(v => v.o.length > 2 ? shuffle(v.o.map((_, k) => k)) : v.o.map((_, k) => k)) };
  examen(); window.scrollTo(0, 0); syncBack();
}
function kxClose(draw = true) { kxRun = null; stopSpeech(); if (draw) { examen(); window.scrollTo(0, 0); } }
// La voix lit tout le texte, phrase par phrase (une longue phrase d'un bloc est parfois coupée par l'appareil)
function speakLong(text, rate = 0) {
  const parts = (text.match(/[^.!?]+[.!?]+/g) || [text]).map(x => x.trim()).filter(Boolean);
  speak(parts[0], rate);
  try {
    for (const x of parts.slice(1)) {
      const u = new SpeechSynthesisUtterance(x);
      u.lang = nlVoice?.lang || "nl-BE"; if (nlVoice) u.voice = nlVoice;
      u.rate = rate || state.rate || 1; u.pitch = 1.08;
      speechSynthesis.speak(u);
    }
  } catch {}
}
function kxHeroText(K) {
  return K.during ? ["Het examen is bezig", "Bonne chance !"] : K.dd === 0 ? [`Vandaag examen om ${hm(LES.start)}!`, "Une dernière révision, et bonne chance !"]
    : K.dd === 1 ? ["Morgen examen!", "Une dernière révision ce soir, puis dors bien."]
    : [`Schriftelijk examen over ${K.dd} dagen`, `Le jeudi ${dateFr(K.d)} · ${K.wat}. Un peu chaque semaine, et tu seras prêt.`];
}
function examen() {
  const K = klasExamen();
  if (!K) return go("kalender");   // pas d'examen annoncé (ou il est passé)
  if (kxRun) return kxRun.S ? sxDraw() : kxDraw();
  if (kxPage === "schrijven") return sxList();
  const pool = items([K.lesson]), seen = pool.filter(it => !isNew(it)).length, [nl, fr] = kxHeroText(K), tile = kxTile;
  $app.innerHTML = `<div class="kx-page">
    <div class="kx-head"><button class="back" id="back">${ICON.back}${kxFrom() === "kaart" ? "Kaart" : "Kalender"}</button><h1>Het examen</h1></div>
    <div class="kx-hero"><b>${esc(nl)}</b><span>${frNb(fr)}</span></div>
    ${tile('id="kx-vorm"', PEN, "De vorm", `als, omdat, zou kunnen, les temps · ${KX_N} questions`, `${seen} / ${pool.length} vus`)}
    ${tile('data-kxs="lezen"', BOOK, "Lezen", "Un petit texte : un titre, un résumé, des détails", `${kxDone("lezen")} / ${kxOf("lezen").length} lus`)}
    ${tile('data-kxs="luisteren"', HEADSET, "Luisteren", "Un texte à écouter, puis les mêmes questions", `${kxDone("luisteren")} / ${kxOf("luisteren").length} écoutés`)}
    ${tile('id="kx-schrijven"', SCHRIFT, "Schrijven", "Donner ton avis, un conseil, résumer un petit texte", `${sxDone()} / ${SCHRIJVEN.length} écrits`)}
    <div class="kx-tekst kx-tip"><p class="kx-kick">Le conseil de Christine</p><p>Kijk naar de groene pagina's op het einde van elk hoofdstuk!<br><span>Regarde les pages vertes à la fin de chaque chapitre.</span></p></div>
  </div>`;
  document.getElementById("back").onclick = () => go(kxFrom(), true, { back: true });
  document.getElementById("kx-vorm").onclick = () => startKx("hetexamen");
  $app.querySelectorAll("[data-kxs]").forEach(b => b.onclick = () => kxOpen(b.dataset.kxs));
  document.getElementById("kx-schrijven").onclick = () => { kxPage = "schrijven"; examen(); window.scrollTo(0, 0); };
}
// ── Schrijven : un sujet, on écrit, puis on se contrôle soi-même avec une liste de points et un exemple (pas de note) ──
// Les sujets : window.SCHRIJVEN ; les trois sortes (consigne, phrases utiles, points à contrôler) : window.SCHRIJF_SOORT.
const SX_MERK = { mening: "omdat|als", advies: "zou|zouden|kunnen|als", samenvatten: "omdat" };   // les mots de forme mis en évidence
const sxOf = soort => SCHRIJVEN.filter(x => x.soort === soort);
const sxDone = soort => (soort ? sxOf(soort) : SCHRIJVEN).filter(x => state.schrijf[x.id]).length;
// Le prochain sujet d'une sorte : le premier pas encore écrit, sinon le plus ancien (jamais celui qu'on vient de finir)
function sxNext(soort, not = "") {
  const ss = sxOf(soort).filter(x => x.id !== not || sxOf(soort).length === 1);
  return ss.find(x => !state.schrijf[x.id]) || ss.slice().sort((a, b) => (state.schrijf[a.id].t || 0) - (state.schrijf[b.id].t || 0))[0] || null;
}
function sxOpen(soort, not = "") {
  const S = sxNext(soort, not);
  if (!S) return;
  kxPage = "schrijven"; kxRun = { S, fase: "schrijf", mine: "", vink: [] };
  examen(); window.scrollTo(0, 0); syncBack();
}
const woorden = t => (t.trim().match(/\S+/g) || []).length;
const sxFind = (text, re) => text.match(new RegExp(`(^|[^\\p{L}])(${re})(?![\\p{L}])`, "iu"));
const sxMark = (text, re) => esc(text).replace(new RegExp(`(^|[^\\p{L}])(${re})(?![\\p{L}])`, "giu"), "$1<mark>$2</mark>");
function sxList() {
  $app.innerHTML = `<div class="kx-page">
    <div class="kx-head"><button class="back" id="kx-back">${ICON.back}Het examen</button><h1>Schrijven</h1></div>
    <div class="kx-tekst kx-tip"><p class="kx-kick">Ce que Christine regarde</p><p>Les mots du thème, et la forme : le présent et le passé (OTT, VTT, OVT), des phrases avec <b lang="nl">als</b> et <b lang="nl">omdat</b>, et <b lang="nl">zou kunnen</b> + infinitif.</p></div>
    ${Object.entries(SX).map(([k, X]) => kxTile(`data-sx="${k}"`, SCHRIFT, esc(X.nl), esc(X.fr), `${sxDone(k)} / ${sxOf(k).length}`)).join("")}
    <p class="kx-foot">Tu écris, puis tu te contrôles toi-même avec une liste de points et un exemple. Pas de note.</p>
  </div>`;
  document.getElementById("kx-back").onclick = () => { kxPage = ""; examen(); window.scrollTo(0, 0); };
  $app.querySelectorAll("[data-sx]").forEach(b => b.onclick = () => sxOpen(b.dataset.sx));
}
function sxDraw() {
  const R = kxRun, S = R.S, X = SX[S.soort], all = sxOf(S.soort), nr = all.indexOf(S) + 1, merk = SX_MERK[S.soort];
  const sujet = `<div class="kx-tekst${S.soort === "samenvatten" ? "" : " sx-kort"}"><p class="kx-kick">${esc(X.kop)}</p><p lang="nl">${esc(S.tekst)}</p>${S.fr ? `<p class="sx-fr">${frNb(S.fr)}</p>` : ""}</div>`;
  const lab = `<p class="kx-lab">${esc(X.nl)} · opdracht ${nr} van ${all.length}</p>`;
  let body;
  if (R.fase === "schrijf") {
    body = `<div class="kx-q">${lab}<h2>${esc(X.opdracht)}<small>${frNb(X.opdrachtFr)}</small></h2>
      <details class="sx-hulp"><summary>Nuttige zinnen <small>· phrases utiles</small></summary><ul>${X.hulp.map(([nl, fr]) => `<li><b lang="nl">${esc(nl)}</b><small>${frNb(fr)}</small></li>`).join("")}</ul></details>
      <textarea id="sx-own" rows="7" lang="nl" maxlength="2000" placeholder="Schrijf hier je tekst…" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="Ton texte">${esc(R.mine)}</textarea>
      <div class="sx-row"><small id="sx-n"></small><button class="cta" id="sx-klaar">Klaar</button></div></div>`;
  } else {
    const n = woorden(R.mine);
    const punt = (P, i) => {
      let auto = "";
      if (P.zoek) { const m = sxFind(R.mine, P.zoek); auto = m ? `Repéré dans ton texte : « ${m[2]} ». À toi de vérifier que la phrase est juste.` : "Pas repéré dans ton texte."; }
      if (P.korter) auto = `Ton texte : ${n} mot${n > 1 ? "s" : ""} · le texte de départ : ${woorden(S.tekst)} mots.`;
      return `<label class="sx-punt"><input type="checkbox" data-p="${i}"${R.vink[i] ? " checked" : ""}><span><b>${frNb(P.fr)}</b><small lang="nl">${esc(P.vb)}</small>${auto ? `<em>${frNb(auto)}</em>` : ""}</span></label>`;
    };
    body = `<div class="kx-q">${lab}<p class="kx-mine sx-mine"><b>Jouw tekst</b><span lang="nl">${sxMark(R.mine, merk)}</span></p>
        <h2>Controleer zelf<small>Coche ce que tu as fait. Pas de note : c'est toi qui juges.</small></h2>
        <div class="sx-punten">${X.punten.map(punt).join("")}</div></div>
      <div class="kx-tekst"><p class="kx-kick">Een voorbeeld</p><p lang="nl">${sxMark(S.vb, merk)}</p><p class="sx-fr">Un exemple parmi d'autres : ton texte peut être juste sans lui ressembler.</p></div>
      <div class="kx-erow"><button class="ghost" id="sx-her">Herschrijven</button><button class="cta" id="sx-more">Volgende opdracht</button></div>`;
  }
  $app.innerHTML = `<div class="kx-page kx-run" data-schrijf="${S.id}">
    <div class="kx-head"><button class="back" id="kx-back">${ICON.back}Schrijven</button><h1>Schrijven</h1></div>${sujet}${body}</div>`;
  const $ = id => document.getElementById(id);
  $("kx-back").onclick = () => kxClose();
  const own = $("sx-own");
  if (own) {
    const count = () => { const n = woorden(own.value); R.mine = own.value; $("sx-n").textContent = n === 1 ? "1 woord" : `${n} woorden`; $("sx-klaar").disabled = !n; };
    own.oninput = count; count();
    $("sx-klaar").onclick = () => {
      R.mine = own.value.trim(); R.fase = "check"; R.vink = [];
      state.schrijf[S.id] = { t: nu().getTime(), n: woorden(R.mine), tekst: R.mine }; save("profil");
      sxDraw(); window.scrollTo(0, 0);
    };
  } else {
    $app.querySelectorAll(".sx-punt input").forEach(c => c.onchange = () => { R.vink[+c.dataset.p] = c.checked; });
    $("sx-her").onclick = () => { R.fase = "schrijf"; sxDraw(); window.scrollTo(0, 0); };
    $("sx-more").onclick = () => sxOpen(S.soort, S.id);
  }
}
// Un texte et ses questions, l'une après l'autre. Le texte à lire reste affiché ; le texte écouté ne s'affiche qu'à la fin.
function kxDraw() {
  const R = kxRun, T = R.T, listen = T.soort === "luisteren", n = T.vragen.length, done = R.i >= n, q = T.vragen[R.i];
  const full = T.tekst.join(" ");
  const tekst = kick => `<div class="kx-tekst"><p class="kx-kick">${kick}</p>${T.tekst.map(x => `<p>${esc(x)}</p>`).join("")}</div>`;
  const player = `<div class="kx-player"><p class="kx-kick">${KX_SOORT.luisteren[1]}</p><button class="kx-play" id="kx-play" aria-label="Écouter le texte">${ICON.speak}</button>
    <div class="kx-prow"><button class="ghost" id="kx-slow">Plus lentement</button><button class="ghost" id="kx-stop">Stop</button></div>
    <small id="kx-heard">${done ? "Réécoute en suivant le texte des yeux." : R.heard ? `Écouté ${R.heard} fois` : "Écoute une première fois en entier, puis réponds."}</small></div>`;
  const W = !done && (q.soort === "titel" ? KX_WRITE.titel : q.soort === "zin" ? KX_WRITE.zin[T.soort] : null);
  const lab = done ? "" : `<p class="kx-lab">${q.soort === "detail" ? "Details" : "De hoofdgedachte"} · vraag ${R.i + 1} van ${n}</p>`;
  let card;
  if (done) {
    card = `<div class="kx-q kx-end"><b>${R.ok} op ${n}</b><span>${R.ok} sur ${n}${listen ? " · voici le texte, pour vérifier ce que tu as compris." : " · texte lu !"}</span>
      <div class="kx-erow"><button class="ghost" id="kx-home">Het examen</button><button class="cta" id="kx-more">${listen ? "Nog een fragment" : "Nog een tekst"}</button></div></div>`;
  } else if (W && R.mine === null) {
    card = `<div class="kx-q">${lab}<h2>${esc(W[0])}<small>${frNb(W[1] + " Pas de note : tu compares ensuite.")}</small></h2>
      <textarea id="kx-own" rows="2" lang="nl" autocapitalize="sentences" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="${esc(W[1])}"></textarea>
      <div class="kx-erow"><button class="ghost" id="kx-skip">Overslaan</button><button class="cta" id="kx-cmp">Vergelijk</button></div></div>`;
  } else {
    const o = R.order[R.i];
    card = `<div class="kx-q">${lab}${W && R.mine ? `<p class="kx-mine"><b>${W[2]}</b>${esc(R.mine)}</p>` : ""}<h2>${esc(q.q)}<small>${frNb(q.fr)}</small></h2>
      <div class="kx-opts">${o.map(k => `<button data-k="${k}" class="${R.picked === null ? "" : k === q.a ? "good" : k === R.picked ? "bad" : ""}"${R.picked !== null ? " disabled" : ""}>${esc(q.o[k])}</button>`).join("")}</div>
      ${R.picked !== null ? `<p class="kx-why"><b>${R.picked === q.a ? "Juist!" : "Niet juist."}</b> ${frNb(q.why)}</p><button class="cta kx-next" id="kx-next">${R.i + 1 < n ? "Volgende" : "Klaar"}</button>` : ""}</div>`;
  }
  const dots = `<div class="kx-dots" aria-hidden="true">${T.vragen.map((_, k) => `<i class="${k < R.i || (k === R.i && R.picked !== null) ? "on" : ""}"></i>`).join("")}</div>`;
  $app.innerHTML = `<div class="kx-page kx-run" data-tekst="${T.id}">
    <div class="kx-head"><button class="back" id="kx-back">${ICON.back}Het examen</button><h1>${KX_SOORT[T.soort][0]}</h1></div>
    ${listen ? player + (done ? tekst("De tekst van het fragment") : "") : tekst(KX_SOORT.lezen[1])}${card}${dots}</div>`;
  const $ = id => document.getElementById(id), redraw = (toCard = true) => { kxDraw(); if (toCard) $app.querySelector(".kx-q")?.scrollIntoView({ block: "nearest" }); };
  $("kx-back").onclick = () => kxClose();
  const heard = slow => { R.heard++; speakLong(full, slow ? 0.75 : 0); if (!done) $("kx-heard").textContent = `Écouté ${R.heard} fois`; };
  if ($("kx-play")) { $("kx-play").onclick = () => heard(false); $("kx-slow").onclick = () => heard(true); $("kx-stop").onclick = stopSpeech; }
  $app.querySelectorAll(".kx-opts [data-k]").forEach(b => b.onclick = () => {
    R.picked = +b.dataset.k;
    if (R.picked === q.a) { R.ok++; sfx("ok"); } else sfx("ko");
    redraw();
  });
  if ($("kx-cmp")) { $("kx-cmp").onclick = () => { R.mine = $("kx-own").value.trim(); redraw(); }; $("kx-skip").onclick = () => { R.mine = ""; redraw(); }; }
  if ($("kx-next")) $("kx-next").onclick = () => {
    R.i++; R.picked = null; R.mine = null;
    if (R.i >= n) { stopSpeech(); state.teksten[T.id] = { ok: R.ok, n, t: nu().getTime() }; save("profil"); }
    redraw();
  };
  if ($("kx-home")) { $("kx-home").onclick = () => kxClose(); $("kx-more").onclick = () => kxOpen(T.soort, T.id); }
}

// ═════════════════════════ De watertoren : l'examen du jour et la réserve ═════════════════════════
function watertoren() {
  const L = life(), st = examState(L), sc = state.exams[todayKey()], th = todayH(), name = esc(pName());
  const res = `${L.reserve}/${RESERVE_MAX} jour${L.reserve > 1 ? "s" : ""} de réserve`;
  const T = {
    locked: ["Geef eerst je plantje water.", `La lumière s'allume quand ${pName()} est arrosée pour aujourd'hui (${Math.min(th.total, state.goal)}/${state.goal}).`, `<button class="cta" id="tw-water">Arroser ${name}</button>`],
    few: ["Nog niet genoeg woordjes gezien", `L'examen pioche dans ce que tu as déjà vu : il faut au moins ${EXAM_N} éléments. Ça vient vite !`, ""],
    ready: ["Het examen van de dag", `La lumière est allumée : l'examen t'attend ! ${EXAM_N} questions, ${EXAM_PASS} bonnes réponses pour gagner un jour de réserve. Attention : à la ${EXAM_ERRS + 1}e erreur, Moeke arrête l'examen.`, `<button class="cta" id="tw-start">Commencer l'examen</button>`],
    full: ["De watertoren zit vol!", `${RESERVE_MAX}/${RESERVE_MAX} : réserve pleine. L'examen reste possible pour le plaisir, sans réserve en plus.`, `<button class="ghost" id="tw-start">Faire l'examen quand même</button>`],
    done: sc >= EXAM_PASS ? [`Geslaagd! ${sc}/${EXAM_N}`, "Bravo ! Reviens demain pour un nouvel examen.", ""]
      : [`Gebuisd! ${sc}/${EXAM_N}`, `Il fallait ${EXAM_PASS} bonnes réponses. Morgen mag je opnieuw ! (demain, nouvelle tentative)`, ""]
  }[st];
  const now = st === "done" ? "done" : st === "ready" || st === "full" ? "ready" : "locked", p = pal();
  const mini = s => `<svg viewBox="-22 -20 44 31" aria-hidden="true"><path d="M-20 9Q0 -9 20 9z" fill="${p.tw[2]}"/><rect x="-25" y="7" width="50" height="16" rx="8" fill="${p.tw[0]}"/>${beacon(s, p.tw[2], p.night)}</svg>`;
  const legend = [["locked", "Éteinte", "arrose d'abord"], ["ready", "Allumée", "l'examen t'attend"], ["done", "Drapeau", "fait, à demain"]]
    .map(([s, a, b]) => `<li class="${s === now ? "now" : ""}">${mini(s)}<b>${a}</b><span>${b}</span></li>`).join("");
  placeView("watertoren", `
    <section class="panel tw-card">${towerSVG(L.reserve, "", st)}<div><p class="tw-res">${res}</p><h2 class="sec">${esc(T[0])}</h2><p class="sec-sub">${frNb(T[1])}</p>${T[2] ? `<div class="row">${T[2]}</div>` : ""}</div></section>
    <section class="panel tw-how"><h2 class="sec">Comment ça marche ?</h2>
      <ul class="tw-legend" aria-label="La lumière en haut de la tour">${legend}</ul>
      <ol class="st-steps">
        ${[`Arrose **${pName()}** pour aujourd'hui : la lumière en haut de la tour s'allume.`,
          `L'examen : **${EXAM_N} questions** sur ce que tu as déjà vu, surtout des réponses à écrire, sans deuxième chance. Moeke Tulp fait la juf : **à la ${EXAM_ERRS + 1}e erreur, c'est raté** et l'examen s'arrête. **Une seule tentative par jour.**`,
          `**${EXAM_PASS} bonnes réponses** ou plus : +1 jour de réserve dans le château d'eau (${RESERVE_MAX} au maximum).`,
          `Un jour sans exercices, ${pName()} boit dans la réserve au lieu de rester sans eau, et ta série est en pause au lieu de repartir à zéro.`]
          .map(t => `<li><span>${frNb(t).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</span></li>`).join("")}
      </ol>
      <p class="tw-week">Tes 7 derniers jours</p>
      ${dropsRow(Array.from({ length: 7 }, (_, j) => addDays(nu(), j - 6)))}</section>`);
  document.getElementById("tw-start")?.addEventListener("click", examDoor);
  document.getElementById("tw-water")?.addEventListener("click", startDaily);
}

// ═════════════════════════ Les lieux ═════════════════════════
function placeView(id, body) {
  const P = PLACES[id], p = pal(), gr = growth(id);
  let note = "";
  if (gr && gr.total) {
    const [one, many] = GROW_UNIT[id], left = gr.next ? gr.next - gr.m : 0;
    note = `<p class="grow-note"><span class="steps" aria-hidden="true">${[0, 1, 2].map(k => `<i class="${k <= gr.st ? "on" : ""}"></i>`).join("")}</span>
      ${gr.next ? `Encore ${left} ${left > 1 ? many : one} maîtrisé${GROW_UNIT[id][2] || ""}${left > 1 ? "s" : ""} pour que ${esc(P.nl)} s'agrandisse` : `${esc(P.nl)} est au complet. Amai!`}</p>`;
  }
  $app.innerHTML = `<section class="place-head" style="--place:${P.bg[p.night ? 1 : 0]}">
      <button class="back" id="back">${ICON.back}Kaart</button>${id === "thuis" ? `<button class="head-btn" id="to-settings">${ICON.gear}Réglages</button>` : ""}
      <h1>${esc(P.nl)} ${speakBtn(P.nl)}</h1>
      <p class="sub">${esc(P.fr)}</p>${note}
      <svg class="scene" viewBox="-86 -88 172 96" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-86" y="2" width="172" height="5" rx="2.5" fill="${p.road}"/>${drawPlace(id, p, seasonOf(), gr ? gr.st : 0, true)}</svg>
    </section>
    ${buddy(P.say[0], P.say[1])}
    ${body}`;
  document.getElementById("back").onclick = () => go("kaart");
  document.getElementById("to-settings")?.addEventListener("click", () => go("reglages"));
  keyHandler = e => { if (e.key === "Escape") go("kaart"); };
}
const countsLine = pool => {
  const d = pool.filter(isDue).length, nw = pool.filter(isNew).length, m = pool.filter(isMastered).length;
  return `<p class="counts"><b>${d}</b> à revoir · <b>${nw}</b> jamais vus · <b>${m}</b> maîtrisés sur ${pool.length}</p>`;
};
const mark = it => isMastered(it) ? `<span class="mark-ok" title="Maîtrisé">✓</span>` : isWeak(it) ? `<span class="mark-weak" title="Point faible">!</span>` : "";
function lexicon(el, kinds, query) {
  const nf = norm(query || "");
  el.innerHTML = LESSONS.filter(l => state.selected.includes(l.id)).map(l => {
    const its = items([l.id]).filter(it => kinds.includes(it.kind) &&
      (!nf || norm(it.kind === "verbe" ? verbLine(it) + " " + it.fr : it.nl + " " + it.fr).includes(nf)));
    if (!its.length) return "";
    const rows = its.map(v => v.kind === "verbe"
      ? `<tr><td><b>${esc(v.inf)}</b> ${speakBtn(v.inf)}</td><td>${esc(v.sg.join("/"))} – ${esc(v.pl.join("/"))}</td><td>${esc(ppLine(v))}</td><td>${esc(v.fr)}</td><td>${mark(v)}</td></tr>`
      : `<tr><td>${v.article ? `<span class="art-${v.article}">${v.article}</span> ` : ""}${esc(v.nl)} ${speakBtn(v.nl)}</td><td>${esc(v.fr)}</td><td>${mark(v)}</td></tr>`).join("");
    return `<h3>${esc(l.titre)}</h3><div class="scroll"><table>${rows}</table></div>`;
  }).join("") || `<p class="muted">Aucun résultat.</p>`;
}
function practicePanel(id, pool, label, intro) {
  return `<section class="panel">${intro ? `<p style="margin-top:0">${intro}</p>` : ""}${countsLine(pool)}
    <div class="row"><button class="cta" id="practice" ${pool.length ? "" : "disabled"}>${label}</button></div>
    ${pool.length ? "" : `<p class="note">Coche au moins une leçon dans <a href="#reglages">Thuis › Réglages</a>.</p>`}</section>`;
}
function lexPanel(title, kinds) {
  return `<section class="panel lex"><h2 class="sec">${title}</h2>
    <input type="search" id="q" placeholder="Rechercher en néerlandais ou en français…" aria-label="Rechercher"><div id="list"></div></section>`;
}
function bindLex(kinds) {
  const list = document.getElementById("list");
  lexicon(list, kinds, "");
  document.getElementById("q").oninput = e => lexicon(list, kinds, e.target.value);
}
function fiches(lessons) {
  return lessons.map(l => (l.grammaire || []).map(f =>
    `<details class="fiche"${f.cours ? ` data-cours="${esc(f.cours)}"` : ""}><summary>${esc(f.titre)}${norm(f.titre).includes(norm(l.titre)) ? "" : ` <span class="muted" style="font-weight:600;font-size:14px">· ${esc(l.titre)}</span>`}</summary><div>${f.texte}</div></details>`).join("")).join("");
}

function markt() {
  const pool = poolFor.markt();
  placeView("markt", practicePanel("markt", pool, "S'entraîner · 10 mots") + lexPanel("Tous les mots", ["vocab"]));
  document.getElementById("practice").onclick = () => practice("markt");
  bindLex(["vocab"]);
}
// ═════════════════════════ Dis-le à voix haute (het café, et dans les séances si tu peux parler) ═════════════════════════
// Tu lis la phrase en français, tu la dis en néerlandais à voix haute, puis tu écoutes la voix flamande
// et tu dis honnêtement si c'était juste. Tu peux t'enregistrer pour comparer : l'enregistrement reste sur l'appareil,
// il est effacé à la phrase suivante.
const MIC = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const STOP = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/></svg>`;
const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
const setAudioSession = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} };
// Les exercices à voix haute dans les séances : proposés (la plante demande sur la carte « Arroser ») ou jamais (Thuis).
// La réponse à « Kunnen we praten? » vaut pour la journée (on ne peut pas parler partout) : demain, la question revient.
const talkToday = () => state.talkDay === dayKey() ? state.talk === true : null;   // oui, non, ou pas encore répondu
function setTalk(on) { state.talk = on; state.talkDay = dayKey(); save(); }
const talkOn = () => state.talkMode !== "never" && talkToday() === true;
const talkNote = () => state.talkMode === "never"
  ? "Aucun exercice à voix haute dans les séances. « Dis-le à voix haute » reste dans Het café."
  : "Sur la carte « Arroser », la plante te demande chaque jour si tu peux parler. Ta réponse vaut pour la journée.";
let liveVoice = null;   // l'enregistreur de l'exercice en cours : on coupe le micro dès qu'on le quitte
function stopLiveVoice() { liveVoice?.close(); liveVoice = null; }
// S'enregistrer pour comparer : un bouton #rec, et « Écouter ma voix » dans #voice-slot une fois la réponse montrée
function makeRecorder() {
  let rec = null, stream = null, voiceUrl = null, player = null, closed = false, card = 0;
  const releaseMic = () => { stream?.getTracks().forEach(t => t.stop()); stream = null; setAudioSession("ambient"); };
  const dropVoice = () => { player?.pause(); player = null; if (voiceUrl) URL.revokeObjectURL(voiceUrl); voiceUrl = null; };
  const recording = () => rec?.state === "recording";
  const halt = () => { if (recording()) rec.stop(); else releaseMic(); };
  const paint = on => {
    const b = document.getElementById("rec");
    if (!b) return;
    b.classList.toggle("on", on);
    b.innerHTML = on ? `${STOP}Arrêter` : `${MIC}${voiceUrl ? "Recommencer" : "M'enregistrer"}`;
  };
  const showVoice = () => {
    const slot = document.getElementById("voice-slot");
    if (!slot || !voiceUrl) return;
    slot.innerHTML = `<button class="ghost" id="play-me">${ICON.speak}Écouter ma voix</button>`;
    document.getElementById("play-me").onclick = () => {
      stopSpeech();
      player?.pause(); player = new Audio(voiceUrl); player.play().catch(() => {});
    };
  };
  async function start() {
    const b = document.getElementById("rec"), mine = card;   // l'enregistrement appartient à cette phrase-ci
    try {
      setAudioSession("play-and-record");
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (closed || mine !== card) return releaseMic();   // le temps d'autoriser le micro, on est passé à autre chose
      const chunks = [], r = new MediaRecorder(stream);
      rec = r;
      r.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      r.onstop = () => {
        releaseMic();
        if (closed || mine !== card) return;   // séance finie ou phrase suivante : on n'en fait rien
        dropVoice();
        voiceUrl = URL.createObjectURL(new Blob(chunks, { type: r.mimeType || "audio/mp4" }));
        paint(false); showVoice();
      };
      r.start(); paint(true);
    } catch {
      releaseMic();
      if (b) { b.disabled = true; b.innerHTML = `${MIC}Micro non disponible`; }
    }
  }
  return {
    button: () => canRecord() ? `<button class="ghost rec" id="rec">${MIC}M'enregistrer</button>` : "",
    bind: () => document.getElementById("rec")?.addEventListener("click", () => recording() ? halt() : start()),
    stop: () => { if (recording()) halt(); },
    next: () => { card++; halt(); dropVoice(); rec = null; },   // nouvelle phrase : on oublie l'enregistrement
    close: () => { closed = true; halt(); dropVoice(); },
    showVoice
  };
}
// La réponse montrée : la phrase, la voix (normale, plus lente), et ta voix si tu t'es enregistré
function oralReveal(nl, say = nl) {
  return `<p class="sub-prompt oral-answer">${esc(nl)} ${speakBtn(say)}</p>
    <div class="voice-row"><button class="ghost" data-say="${esc(say)}" data-slow="1">${ICON.speak}Plus lent</button><span id="voice-slot"></span></div>`;
}
function oral() {
  inSession = true;
  const pool = poolFor.cafe();
  // D'abord les phrases déjà rencontrées, les plus fragiles en premier ; les nouvelles à la fin
  const rank = it => srsOf(it) ? srsOf(it).box : 99;
  const deck = shuffle(pool).sort((a, b) => rank(a) - rank(b)).slice(0, 10);
  if (!deck.length) { inSession = false; return; }
  let i = 0, ok = 0, combo = 0, best = 0, popAt = -1;
  const mistakes = [], leaves = [], before = life(), voice = liveVoice = makeRecorder();
  const finish = () => {
    voice.close();
    done({ ok, asked: i, best, mistakes, again: oral, back: "cafe", before, vine: { leaves, total: deck.length, done: i, completed: i >= deck.length } });
  };
  function show() {
    if (i >= deck.length) return finish();
    const it = deck[i];
    voice.next();
    $app.innerHTML = `<div class="sess-top"><button class="x" id="quit" aria-label="Quitter">${ICON.close}</button>
      ${vineBox(i, deck.length)}<span class="combo">${combo >= 3 ? "×" + combo : ""}</span></div>
      <div class="qcard oral">
        <div class="kind">Dis-le à voix haute</div>
        <div class="prompt">${esc(frQ(it.fr))}</div>
        <p class="sub-prompt" id="say-hint">Dis la phrase en néerlandais, à voix haute.</p>
        <div class="oral-tools">${voice.button()}<button class="cta" id="reveal">Voir la réponse</button></div>
        <div class="back-side" id="back-side"></div>
      </div>
      <div class="row" id="grade" style="justify-content:center;margin-top:14px;visibility:hidden">
        <button class="ghost" id="ko">Pas encore <kbd>1</kbd></button><button class="cta" id="ok">Je l'ai bien dit <kbd>2</kbd></button></div>`;
    document.getElementById("quit").onclick = finish;
    paintVine(document.getElementById("vine"), i, deck.length, leaves, { pop: popAt });
    voice.bind();
    let revealed = false;
    const reveal = () => {
      if (revealed) return; revealed = true;
      voice.stop();
      document.getElementById("reveal").remove(); document.getElementById("say-hint").remove();
      document.getElementById("back-side").innerHTML = oralReveal(it.nl);
      // Le bouton d'enregistrement rejoint les boutons d'écoute : écouter le modèle, se réenregistrer, comparer
      const rb = document.getElementById("rec");
      if (rb) { document.querySelector(".voice-row").prepend(rb); document.querySelector(".oral-tools")?.remove(); }
      voice.showVoice();
      document.getElementById("grade").style.visibility = "visible";
      speak(it.nl);
    };
    const answer = good => {
      if (!revealed) return;
      voice.stop();
      grade(it, good);
      popAt = good ? i : -1;
      if (good) { leaves.push(i); ok++; combo++; best = Math.max(best, combo); state.xp += 6; sfx("ok", combo); }
      else { combo = 0; state.xp += 1; if (!mistakes.includes(it)) mistakes.push(it); }
      renderMe(); i++; show();
    };
    document.getElementById("reveal").onclick = reveal;
    document.getElementById("ok").onclick = () => answer(true);
    document.getElementById("ko").onclick = () => answer(false);
    keyHandler = e => {
      if (e.key === " ") { e.preventDefault(); reveal(); }
      else if (revealed && e.key === "1") answer(false);
      else if (revealed && e.key === "2") answer(true);
      else if (e.key === "Escape") finish();
    };
  }
  show();
}

function cafe() {
  const pool = poolFor.cafe();
  placeView("cafe", practicePanel("cafe", pool, "S'entraîner · 10 phrases")
    + `<section class="panel oral-panel"><h2 class="sec">Dis-le à voix haute</h2>
       <p class="sec-sub">Tu lis la phrase en français et tu la dis en néerlandais, à voix haute. Puis tu écoutes la voix flamande et tu dis honnêtement si c'était juste. Tu peux aussi t'enregistrer pour comparer ta prononciation.</p>
       <div class="row"><button class="cta" id="oral" ${pool.length ? "" : "disabled"}>${MIC}Parler · 10 phrases</button></div></section>`
    + lexPanel("Toutes les expressions", ["phrase"]));
  document.getElementById("practice").onclick = () => practice("cafe");
  document.getElementById("oral").onclick = () => oral();
  bindLex(["phrase"]);
}
function bib() {
  const pool = poolFor.bib();
  const ls = LESSONS.filter(l => l.id !== PIEGES && l.id !== VERBES && (l.grammaire || []).length);
  placeView("bib", practicePanel("bib", pool, "S'entraîner · 10 exercices")
    + `<section><h2 class="sec">Fiches de grammaire</h2><p class="sec-sub">Des résumés courts, à relire avant de t'entraîner.</p>${fiches(ls)}</section>`);
  document.getElementById("practice").onclick = () => practice("bib");
}
// Het station, la seule page des verbes irréguliers : l'entraînement en haut, les fiches, puis la liste complète.
// L'icône livre (en haut de l'écran) y mène aussi, directement à la liste, pour chercher un verbe en plein cours.
function station() {
  const pool = poolFor.station();
  const vl = LESSONS.filter(l => l.id === VERBES);
  placeView("station", practicePanel("station", pool, "S'entraîner · 10 verbes")
    + (vl.some(l => (l.grammaire || []).length) ? `<section><h2 class="sec">Fiches</h2>${fiches(vl)}</section>` : "")
    + verbsPanel());
  document.getElementById("practice").onclick = () => practice("station");
  bindVerbs();
}

// ═════════════════════════ La liste des verbes irréguliers ═════════════════════════
// Toujours complète (même si la leçon n'est pas cochée), triée, avec recherche et filtres
function allVerbs() {
  const seen = new Set();
  return items(LESSONS.map(l => l.id)).filter(it => it.kind === "verbe" && !seen.has(it.inf) && seen.add(it.inf))
    .sort((a, b) => a.inf.localeCompare(b.inf, "nl"));
}
const verbSay = v => `${bare(v)}, ${v.sg[0]}, ${v.pl[0]}${noPP(v) ? "" : `, ${v.aux === "z" ? "is" : "heeft"} ${v.pp}`}`;
let verbFilter = "";
function verbsPanel() {
  return `<section class="panel verbs" id="verbs-list">
      <h2 class="sec">Onregelmatige werkwoorden ${speakBtn("onregelmatige werkwoorden")}</h2>
      <p class="sec-sub">Les ${allVerbs().length} verbes irréguliers, avec recherche et prononciation.</p>
      <div class="verbs-tools">
        <input type="search" id="vq" placeholder="Chercher : gaan, partir, ging…" aria-label="Chercher un verbe en néerlandais ou en français">
        <div class="seg" role="group" aria-label="Filtrer la liste">
          <button data-f="">Tous</button><button data-f="z">Avec « is »</button><button data-f="todo">À apprendre</button>
        </div>
      </div>
      <p class="verbs-hint"><b>OVT</b> = imparfait (<i>ging – gingen</i>) · <b>VTT</b> = passé composé (<i>is gegaan</i>) · <span class="art-de">is</span> = avec <i>zijn</i></p>
      <div id="vlist" class="vlist"></div>
      <div class="row"><button class="cta" id="vpractice">S'entraîner sur les verbes</button></div>
    </section>`;
}
function bindVerbs() {
  const all = allVerbs(), list = document.getElementById("vlist"), q = document.getElementById("vq");
  const draw = () => {
    const nf = norm(q.value);
    const vs = all.filter(v => (!verbFilter || (verbFilter === "z" ? v.aux !== "h" : !isMastered(v)))
      && (!nf || norm([v.inf, ...v.sg, ...v.pl, v.pp, v.fr].join(" ")).includes(nf)));
    let letter = "";
    list.innerHTML = vs.map(v => {
      const l = v.inf[0].toUpperCase(), head = !nf && l !== letter ? `<h3 class="vletter">${(letter = l)}</h3>` : "";
      const aux = noPP(v) ? "" : auxWord(v.aux).replace(/\bis\b/, `<span class="art-de">is</span>`);
      return `${head}<div class="vrow">
        <div class="v-inf"><b>${esc(v.inf)}</b>${speakBtn(verbSay(v))}<span class="v-fr">${esc(v.fr)}</span>${mark(v)}</div>
        <div class="v-f"><small>OVT</small>${esc(v.sg.join(" / "))} – ${esc(v.pl.join(" / "))}</div>
        <div class="v-f"><small>VTT</small>${noPP(v) ? `<span class="muted">pas de participe</span>` : `${aux} ${esc(v.pp)}`}</div>
      </div>`;
    }).join("") || `<p class="muted">Aucun verbe trouvé.</p>`;
    $app.querySelectorAll(".seg button").forEach(b => b.classList.toggle("on", b.dataset.f === verbFilter));
  };
  q.oninput = draw;
  $app.querySelectorAll(".seg button").forEach(b => b.onclick = () => { verbFilter = b.dataset.f; draw(); });
  draw();
  document.getElementById("vpractice").onclick = () => practice("station");
}
function park() {
  const pool = poolFor.park();
  placeView("park", practicePanel("park", pool, "Retourner 20 cartes",
    "Une carte, tu la retournes, et tu dis honnêtement si tu savais. Pas de clavier, pas de pression."));
  document.getElementById("practice").onclick = () => cards();
}
function sporthal() {
  const weak = poolFor.weak(), traps = poolFor.pieges();
  const pl = LESSONS.filter(l => l.id === PIEGES);
  placeView("sporthal", `<section class="panel">
      <p style="margin-top:0">${weak.length ? `Tu as <b>${weak.length}</b> point${weak.length > 1 ? "s" : ""} faible${weak.length > 1 ? "s" : ""} : les éléments où tu t'es trompé·e plusieurs fois.` : "Aucun point faible pour l'instant. Amai, goed bezig!"}</p>
      <div class="row"><button class="cta" id="weak" ${weak.length ? "" : "disabled"}>Entraîner mes points faibles</button>
      <button class="ghost" id="traps" ${traps.length ? "" : "disabled"}>Les pièges (${traps.length})</button></div></section>
    ${pl.length ? `<section><h2 class="sec">Les pièges à connaître</h2><p class="sec-sub">Les erreurs typiques des francophones, tirées de tes notes.</p>${fiches(pl)}</section>` : ""}`);
  document.getElementById("weak").onclick = () => practice("sporthal", "weak");
  document.getElementById("traps").onclick = () => practice("sporthal", "pieges");
}

// ═════════════════════════ Cartes (het park) ═════════════════════════
function cards() {
  inSession = true;
  const pool = poolFor.park();
  const deck = shuffle(pool).sort((a, b) => (srsOf(a)?.box ?? -1) - (srsOf(b)?.box ?? -1)).slice(0, 20);
  if (!deck.length) { inSession = false; return; }
  let i = 0, ok = 0, combo = 0, best = 0, xpGained = 0;
  const mistakes = [], leaves = [], before = life();
  let popAt = -1;
  const finish = () => done({ ok, asked: i, best, mistakes, again: cards, back: "park", before,
    vine: { leaves, total: deck.length, done: i, completed: i >= deck.length } });
  function show() {
    if (i >= deck.length) return finish();
    const it = deck[i], nlFirst = Math.random() < 0.5;
    const nl = it.kind === "vocab" ? withArt(it) : it.kind === "verbe" ? it.inf : it.nl;
    const backNl = it.kind === "verbe" ? verbLine(it) : nl;
    const front = nlFirst ? nl : frQ(it.fr), backTxt = nlFirst ? it.fr : withNote(backNl, it);
    $app.innerHTML = `<div class="sess-top"><button class="x" id="quit" aria-label="Quitter">${ICON.close}</button>
      ${vineBox(i, deck.length)}<span class="combo">${combo >= 3 ? "×" + combo : ""}</span></div>
      <div class="qcard flash" id="flash" tabindex="0">
        <div class="kind">${nlFirst ? "Néerlandais → français" : "Français → néerlandais"}</div>
        <div class="prompt">${esc(front)} ${nlFirst ? speakBtn(nl) : ""}</div>
        <div class="back-side" id="back-side"><p class="reveal">Touche la carte ou appuie sur Espace pour la retourner</p></div>
      </div>
      <div class="row" id="grade" style="justify-content:center;margin-top:14px;visibility:hidden">
        <button class="ghost" id="ko">Je ne savais pas <kbd>1</kbd></button><button class="cta" id="ok">Je savais <kbd>2</kbd></button></div>`;
    document.getElementById("quit").onclick = finish;
    paintVine(document.getElementById("vine"), i, deck.length, leaves, { pop: popAt });
    if (nlFirst) speak(nl);
    let revealed = false;
    const reveal = () => {
      if (revealed) return; revealed = true;
      document.getElementById("back-side").innerHTML = `<p class="sub-prompt" style="font-size:24px;color:var(--ink);font-weight:800">${esc(backTxt)} ${!nlFirst ? speakBtn(nl) : ""}</p>${it.ex ? `<p class="ex">« ${esc(it.ex)} »</p>` : ""}`;
      document.getElementById("grade").style.visibility = "visible";
      if (!nlFirst) speak(nl);
    };
    const answer = good => {
      grade(it, good);
      popAt = good ? i : -1;
      if (good) { leaves.push(i); ok++; combo++; best = Math.max(best, combo); xpGained += 6; state.xp += 6; sfx("ok", combo); }
      else { combo = 0; xpGained += 1; state.xp += 1; deck.push(it); if (!mistakes.includes(it)) mistakes.push(it); }
      renderMe(); i++; show();
    };
    document.getElementById("flash").onclick = reveal;
    document.getElementById("ok").onclick = () => answer(true);
    document.getElementById("ko").onclick = () => answer(false);
    keyHandler = e => {
      if (e.key === " ") { e.preventDefault(); reveal(); }
      else if (revealed && e.key === "1") answer(false);
      else if (revealed && e.key === "2") answer(true);
      else if (e.key === "Escape") finish();
    };
  }
  show();
}

// ═════════════════════════ Thuis : progression & réglages ═════════════════════════
const RULES = [
  ["Arroser", "Chaque réponse est une goutte d'eau, juste ou fausse. Avec l'objectif du jour (20 réponses, réglable plus bas), ta plante est arrosée."],
  ["Grandir", "Chaque jour arrosé, elle grandit un peu : une feuille tous les 2 jours, un bouton au 11e jour, la fleur au 14e."],
  ["Un peu d'eau", "5 à 19 réponses : ni perte ni croissance, et ta série est en pause."],
  ["Jour sans exercices", "Moins de 5 réponses : elle a soif et fait son petit drame. Dès le 2e jour d'affilée, elle perd un jour de pousse par jour (une plante en fleur garde sa fleur). Après trois semaines sans rien, elle sèche. S'il ne reste aucune plante, une graine t'attend, gratuite."],
  ["Jeudi de cours", "À partir de 17 h 45, elle te demande si tu étais au cours. « Ja! » compte comme un arrosage pour toutes tes plantes (sur l'honneur). Pas de question pendant les vacances."],
  ["De watertoren", "Un examen par jour, une seule tentative, ouvert après l'arrosage. 16/20 = +1 jour de réserve (3 au maximum). La réserve protège un jour raté."],
  ["Engrais", "Trouvé au hasard, environ une fois par semaine si tu arroses chaque jour. Un jour de pousse en plus et une fleur plus grosse (petite, belle, magnifique)."],
  ["Série", "Les jours arrosés d'affilée, avec ton record. Les jours « un peu d'eau » et ceux protégés par la réserve ne la cassent pas."],
  ["Graines", "Une graine de couleur environ toutes les dix séances terminées, et parfois en cadeau d'une fleur de Mijn tuin. Jusqu'à 3 plantes poussent en même temps."],
  ["Plusieurs plantes", "Les réponses arrosent les plantes l'une après l'autre : avec 2 plantes, 20 réponses pour la première, puis 20 de plus pour la deuxième. La série suit la première."],
  ["Rempoter", "Une plante en fleur peut aller dans un grand pot, à la maison : elle rejoint Mijn tuin et ne sèche plus jamais. Sa place est libre pour une nouvelle graine."],
  ["Demandes", "Tous les 4 à 6 jours, une fleur de Mijn tuin demande de l'eau (10 questions sur les leçons de l'époque où elle poussait) ou de l'engrais : un « ! » apparaît sur Thuis. Parfois, elle t'offre une graine ou un engrais. Toutes les 3 demandes d'eau, ou avec l'engrais demandé, sa fleur grossit. Si tu l'oublies, elle boude un peu, rien de plus."]
];
// ── Thuis : le rebord de fenêtre (3 emplacements) et l'étagère de Mijn tuin ──
const EMPTY_POT = `<svg class="empty-pot" viewBox="0 0 80 64" aria-hidden="true"><path d="M15 24h50l-6 38H21z" fill="#e3a27c"/><path d="M15 24h50l-1 6H16z" fill="#c9845e" opacity=".5"/><rect x="11" y="16" width="58" height="10" rx="4" fill="#d48d65"/><ellipse cx="40" cy="18.5" rx="25" ry="3" fill="#7a5a43"/></svg>`;
let thuisSel = null, potSel = null, tuinSort = false, tuinMoved = null;   // tuinSort : Mijn tuin en mode « Changer l'ordre » ; tuinMoved : la fleur qu'on vient de déplacer   // la plante du rebord dont on voit la fiche (ou « empty » : un pot vide), la tulipe de l'étagère ouverte
function sill(L, sel) {
  const free = !L.alive.length, n = Math.max(0, MAX_PLANTS - L.alive.length);
  const empty = on => `<button class="sill-slot empty${on ? " on" : ""}" data-sill="empty"><span class="sill-pic">${EMPTY_POT}<i class="sill-plus" aria-hidden="true">+</i></span><small>${free ? "Graine gratuite" : state.seeds.length ? "Planter une graine" : "Il faut une graine"}</small></button>`;
  const slot = p => {
    return `<button class="sill-slot${p.id === sel ? " on" : ""}" data-sill="${p.id}" aria-label="${esc(nmOf(p))}">
      <span class="sill-pic">${mascotOf(p)}${p.dried ? "" : `<i class="sill-w" title="${esc(DAY_FR[p.today] ?? "")}">${drop(p.wet ? "full" : p.today === "p" ? "half" : "empty")}</i>`}</span>${pnameTag(p)}</button>`;
  };
  return `<section class="sill" id="sill">
    <h2 class="sec">Mijn plantjes <small>· ${L.alive.length}/${MAX_PLANTS}</small></h2>
    <div class="sill-win"><div class="sill-row">${L.plants.map(slot).join("")}${Array.from({ length: n }, (_, i) => empty(sel === "empty" && i === 0)).join("")}</div><div class="sill-board"></div></div></section>`;
}
// Sous le rebord : la fiche de la plante choisie, ou (pot vide) le choix d'une graine
function sillDetail(L, sel) {
  if (sel !== "empty") { const p = L.plants.find(x => x.id === sel); return p ? gardenPanel(p, L) : ""; }
  const groups = seedGroups();
  return `<section class="panel sill-pick" id="sill-pick"><h2 class="sec">Een zaadje planten <small>· planter une graine</small></h2>
    ${!L.alive.length ? `<p class="sec-sub">${frNb("Une graine de tulipe t'attend, gratuite.")}</p><div class="row"><button class="cta" data-plant-seed="${SEED0}">Planter la graine gratuite</button></div>` : ""}
    ${groups.length ? `<p class="sec-sub">Choisis une graine dans tes sachets :</p><div class="seed-pick">${groups.map(g => `<button class="ghost" data-plant-seed="${g.id}" data-stock="1">${seedPacket(g.id)}<span>${esc(cap(flowerFr(g)))}${g.n > 1 ? ` ×${g.n}` : ""}</span></button>`).join("")}</div>`
      : L.alive.length ? `<p class="sec-sub">${frNb("Pas encore de graine. Tu en trouves au hasard en terminant des séances (environ une sur sept, jamais plus de 8 séances sans graine), et parfois grâce aux fleurs de Mijn tuin.")}</p>` : ""}</section>`;
}
// « Changer l'ordre » (à partir de 2 fleurs) : des flèches ◀ ▶ déplacent une fleur d'une place ; l'ordre est celui de state.pots
// (il ne sert qu'à l'affichage et à l'image partagée). Pendant le rangement, les fleurs ne s'ouvrent pas.
function shelf(pots, L, sel) {
  const sorting = tuinSort && pots.length >= 2;
  const n = sorting ? Math.ceil(pots.length / 3) * 3 : Math.max(6, Math.ceil((pots.length + 1) / 3) * 3), rows = [];
  for (let r = 0; r < n / 3; r++) rows.push(`<div class="shelf-row">${[0, 1, 2].map(j => {
    const i = r * 3 + j, pot = pots[i];
    if (sorting) return pot ? `<div class="shelf-slot sorting${pot.id === tuinMoved ? " on" : ""}">${potSVG(pot)}${pnameTag(pot)}<span class="tuin-arr">`
      + `<button data-mv="-1" data-mv-id="${pot.id}" aria-label="Avancer ${esc(pot.name)} d'une place"${i === 0 ? " hidden" : ""}>◀</button>`
      + `<button data-mv="1" data-mv-id="${pot.id}" aria-label="Reculer ${esc(pot.name)} d'une place"${i === pots.length - 1 ? " hidden" : ""}>▶</button></span></div>` : `<span class="shelf-slot gap"></span>`;
    return pot ? `<button class="shelf-slot${pot.id === sel ? " on" : ""}" data-pot="${pot.id}" aria-label="${esc(pot.name)}" aria-expanded="${pot.id === sel}">${potSVG(pot)}${potState(pot).asking ? `<i class="bang">!</i>` : ""}${pnameTag(pot)}</button>` : `<span class="shelf-slot empty" aria-hidden="true"></span>`;
  }).join("")}</div><div class="shelf-board"></div>`);
  if (sorting) return `<section class="panel shelf-panel sorting" id="tuin">
    <h2 class="sec">Mijn tuin <small>· ${pots.length} ${tuinCount(pots)}</small></h2>
    <p class="sec-sub"><b>Range tes fleurs :</b> ${frNb("touche ◀ ou ▶ pour déplacer une fleur d'une place.")}</p>
    <div class="tuin-ord"><button class="cta" id="tuin-done">✓ Terminé</button></div>
    <div class="shelf">${rows.join("")}</div></section>`;
  return `<section class="panel shelf-panel" id="tuin">
    <h2 class="sec">Mijn tuin${pots.length ? ` <small>· ${pots.length} ${tuinCount(pots)}</small>` : ""}</h2>
    <p class="sec-sub">${frNb(pots.length ? "Tes fleurs rempotées vivent ici, sans jamais sécher. De temps en temps, l'une d'elles te demande de l'eau ou de l'engrais (elle a un « ! »). Touche-en une pour la voir." : "Vide pour l'instant : quand une plante a fleuri, rempote-la et elle viendra vivre ici, sur l'étagère.")}</p>
    ${pots.length >= 2 ? `<div class="tuin-ord"><button class="ghost" id="tuin-order">⇄ Changer l'ordre</button></div>` : ""}
    <div class="shelf">${rows.join("")}</div>
    ${(() => { const open = pots.filter(p => p.id === sel || potState(p).asking); return open.length ? `<div class="pots" id="pot-cards">${open.map(p => potCard(p, L)).join("")}</div>` : ""; })()}
    <div class="tuin-foot"><button class="ghost" id="share">Partager mon jardin</button></div>
    <div id="share-box" class="share-box"></div></section>`;
}
function thuis() {
  const all = items(LESSONS.map(l => l.id)), L = life();
  const last7 = state.history.filter(h => daysBetween(fromKey(h.date), nu()) < 7);
  const tot7 = last7.reduce((s, h) => s + h.total, 0), ok7 = last7.reduce((s, h) => s + h.ok, 0);
  const full = L.alive.length >= MAX_PLANTS, groups = seedGroups(), pots = state.pots, rec = Math.max(L.best, L.streak);
  const seeds = `<section class="panel seeds-panel"><h2 class="sec">Mijn zaadjes${groups.length ? ` <small>· ${state.seeds.length} sachet${state.seeds.length > 1 ? "s" : ""}</small>` : ""}</h2>
      <p class="sec-sub">${frNb(`${groups.length ? (full ? "Tes 3 emplacements sont pris : rempote une fleur pour faire de la place. " : "Pour en planter une, touche un pot vide sur le rebord. ") : "Pas encore de graine de couleur. "}Tu en trouves au hasard en terminant des séances (environ une sur sept, et jamais plus de 8 séances sans graine) et grâce aux fleurs de Mijn tuin.`)}</p>
      ${groups.length ? `<div class="seed-show">${groups.map(g => `<span>${seedPacket(g.id)}<small>${esc(cap(flowerFr(g)))}${g.n > 1 ? ` ×${g.n}` : ""}</small></span>`).join("")}</div>` : ""}</section>`;
  placeView("thuis", `
    ${(() => { const sel = thuisSel === "empty" && L.alive.length < MAX_PLANTS ? "empty" : (L.plants.find(p => p.id === thuisSel) || L.plants[0])?.id || "empty";
      return sill(L, sel) + sillDetail(L, sel) + (!L.stock && L.alive.length ? `<p class="note eng-none">Pas d'engrais pour l'instant : tu en trouves en arrosant chaque jour.</p>` : "")
        + shelf(pots, L, pots.some(p => p.id === potSel) ? potSel : null) + seeds; })()}
    <section class="stats">
      <div class="stat"><span class="num">${L.streak}</span><span>jour${L.streak > 1 ? "s" : ""} d'affilée · record ${rec}</span></div>
      <div class="stat"><span class="num">${all.filter(isMastered).length}</span><span>maîtrisés sur ${all.length}</span></div>
      <div class="stat"><span class="num">${tot7 ? Math.round(ok7 / tot7 * 100) + "%" : "—"}</span><span>réussite sur 7 jours</span></div>
    </section>`);
  bindTickle(); bindSill();
  $app.querySelectorAll("[data-plant-seed]").forEach(b => b.onclick = () => { if (plantSeed(b.dataset.plantSeed, !!b.dataset.stock)) go("plant"); });
  $app.querySelectorAll("[data-repot]").forEach(b => b.onclick = () => { if (repot(b.dataset.repot)) { plantFlash = null; confetti(); renderMe(); thuis(); } });
  $app.querySelectorAll("[data-compost]").forEach(b => b.onclick = () => { compost(b.dataset.compost); renderMe(); thuis(); });
  $app.querySelectorAll("[data-eng]").forEach(b => b.onclick = () => { if (giveEngrais(b.dataset.eng)) { plantFlash = null; renderMe(); thuis(); confetti(); } });
  $app.querySelectorAll("[data-quest]").forEach(b => b.onclick = () => startQuest(b.dataset.quest));
  $app.querySelectorAll(".plant-panel").forEach(pp => {
    const own = pp.querySelector(".own"), inp = own.querySelector("input"), ok = () => { if (renamePlant(pp.dataset.id, inp.value)) thuis(); };
    pp.querySelector("[data-rename]")?.addEventListener("click", () => { own.classList.add("show"); inp.select(); });
    own.querySelector("button").onclick = ok;
    inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); ok(); } };
  });
  document.getElementById("share")?.addEventListener("click", shareGarden);
  // Ranger Mijn tuin : on reste au même endroit de la page à chaque déplacement
  const redraw = () => { const y = scrollY; thuis(); scrollTo(0, y); };
  document.getElementById("tuin-order")?.addEventListener("click", () => { tuinSort = true; tuinMoved = null; potSel = null; redraw(); });
  document.getElementById("tuin-done")?.addEventListener("click", () => { tuinSort = false; tuinMoved = null; redraw(); });
  $app.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => {
    const P = state.pots, i = P.findIndex(p => p.id === b.dataset.mvId), j = i + +b.dataset.mv;
    if (i < 0 || j < 0 || j >= P.length) return;
    [P[i], P[j]] = [P[j], P[i]]; tuinMoved = P[j].id; save("profil"); redraw();
  });
}
// La page Réglages (depuis le bouton ⚙️ de Thuis) : les réglages, les leçons révisées, la sauvegarde
function reglages() {
  const P = PLACES.thuis, p = pal();
  $app.innerHTML = `<section class="place-head set-head" style="--place:${P.bg[p.night ? 1 : 0]}">
      <button class="back" id="back">${ICON.back}Thuis</button>
      <h1>Réglages</h1>
      <p class="sub">Ton prénom, l'arrosage, la voix, tes leçons, ta sauvegarde</p>
    </section>
    <section class="panel settings">
      <p class="row"><label for="my-name">Ton prénom</label><input type="text" id="my-name" maxlength="16" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" placeholder="Pas de prénom" value="${esc(myName())}"></p>
      <p class="note">Moeke Tulp et tes plantes l'utilisent de temps en temps. Il reste sur cet appareil.</p>
      <p class="row"><label for="goal">Arrosage quotidien</label>
        <select id="goal">${[...new Set([10, 20, 30, 50, state.goal])].sort((x, y) => x - y).map(v => `<option value="${v}" ${v === state.goal ? "selected" : ""}>${v} réponses</option>`).join("")}</select></p>
      <p class="row"><label for="mode">Jour ou nuit</label>
        <select id="mode"><option value="sun" ${state.mode === "sun" ? "selected" : ""}>Selon le soleil</option>
          <option value="auto" ${state.mode === "auto" ? "selected" : ""}>Comme mon appareil</option>
          <option value="light" ${state.mode === "light" ? "selected" : ""}>Toujours le jour</option>
          <option value="dark" ${state.mode === "dark" ? "selected" : ""}>Toujours la nuit</option></select></p>
      <p class="note mode-note" id="mode-note">${modeNote()}</p>
      <p class="row"><label for="voice">Voix</label><select id="voice"></select>
        <select id="rate" aria-label="Vitesse de la voix"><option value="1" ${(state.rate || 1) === 1 ? "selected" : ""}>Vitesse normale</option>
          <option value="0.85" ${state.rate === 0.85 ? "selected" : ""}>Un peu plus lente</option></select>
        <button class="ghost" id="voice-test">${ICON.speak} Écouter</button></p>
      <details class="vg-details" id="vg-guide"><summary class="note">Une voix plus naturelle ? Le guide pas à pas</summary>
        ${voiceWhy()}
        <div class="st-seg" role="group" aria-label="Type d'appareil">${[["ios", "iPhone"], ["android", "Android"], ["pc", "Ordinateur"]].map(([k, l]) => `<button data-vg-plat="${k}" class="${vgPlat === k ? "on" : ""}" aria-pressed="${vgPlat === k}">${l}</button>`).join("")}</div>
        <div id="vg-steps">${voiceSteps(vgPlat)}</div></details>
      <p class="row"><label for="talk-mode">À voix haute</label>
        <select id="talk-mode"><option value="ask" ${state.talkMode !== "never" ? "selected" : ""}>Proposé</option><option value="never" ${state.talkMode === "never" ? "selected" : ""}>Jamais</option></select></p>
      <p class="note" id="talk-note">${talkNote()}</p>
      <p class="row"><label for="sons">Sons</label>
        <select id="sons"><option value="1" ${state.sons !== false ? "selected" : ""}>Activés</option><option value="0" ${state.sons === false ? "selected" : ""}>Coupés</option></select>
        <button class="ghost" id="sons-test" ${state.sons === false ? "disabled" : ""}>${ICON.speak} Écouter</button></p>
      <p>${syncHTML()}</p>
      <p class="note">Chacun a sa propre progression : rien de ce que tu fais n'est visible par les autres.</p>
      <p class="row"><button class="ghost st-again" id="story-again">${moekeSVG("wink")}L'histoire de Moeke Tulp</button></p>
      <div id="install-slot"></div>
    </section>
    <section><h2 class="sec">Ce que tu révises</h2><p class="sec-sub">Décoche une leçon pour la mettre en pause partout dans le village.</p></section>
    ${GROUPS.map(g => {
      const ls = LESSONS.filter(l => groupOf(l) === g.id);
      if (!ls.length) return "";
      return `<section><h3 style="margin:0 0 8px">${esc(g.label)} <span class="muted" style="font:600 14px Nunito">· ${esc(g.sub)}</span></h3><div class="tiles">${ls.map(l => {
        const its = items([l.id]), m = its.filter(isMastered).length, s = its.filter(it => !isNew(it)).length, on = state.selected.includes(l.id);
        return `<label class="tile ${on ? "on" : ""}">
          <input type="checkbox" data-lesson="${esc(l.id)}" ${on ? "checked" : ""} aria-label="Inclure ${esc(l.titre)}">
          <span class="tile-top"><b>${esc(l.titre)}</b><span class="switch"></span></span>
          <span class="sub">${esc(l.chapitre || "")}</span>
          <span class="bar"><i class="seen" style="width:${s / its.length * 100}%"></i><i class="mast" style="width:${m / its.length * 100}%"></i></span>
          <span class="tile-foot">${s}/${its.length} vus · ${m} maîtrisé${m > 1 ? "s" : ""}</span></label>`;
      }).join("")}</div></section>`;
    }).join("")}
    <section><h2 class="sec">Sauvegarde</h2></section>
    <section class="panel settings backup-panel">
      <div class="backup" id="sauvegarde">
        <p class="note">Ta progression est enregistrée seulement sur cet appareil. Garde-en une copie dans un fichier, sur ton appareil ou dans ton espace en ligne : si tu changes d'appareil ou supprimes l'app, tu récupères tout.</p>
        <p class="note bk-tip">${frNb("Conseil : crée une fois un dossier « Oefentuin » et range-y chaque sauvegarde. Le nom du fichier porte sa date : pour restaurer, prends la plus récente.")}</p>
        <p class="note"><b>${backupLine()}</b></p>
        <label class="bk-remind"><input type="checkbox" id="bk-remind" ${state.backupNever ? "" : "checked"}> Me proposer une sauvegarde de temps en temps</label>
        <div class="row"><button class="cta" id="bk-save">Sauvegarder dans un fichier</button>
          <label class="ghost bk-open">Restaurer un fichier<input type="file" id="bk-file" accept="application/json,.json,text/plain"></label></div>
        <p class="note" id="bk-msg" role="status"></p>
        <details><summary class="note">Par copier-coller</summary>
          <p class="note">Sans fichier : copie ta progression, puis colle-la ici sur l'autre appareil.</p>
          <div class="row"><button class="ghost" id="copy">Copier ma progression</button><button class="ghost" id="restore">Restaurer</button></div>
          <textarea id="bk" placeholder="Colle ici une sauvegarde…" aria-label="Sauvegarde"></textarea>
        </details>
      </div>
    </section>`;
  document.getElementById("back").onclick = () => go("thuis");
  keyHandler = e => { if (e.key === "Escape" && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) go("thuis"); };

  $app.querySelectorAll("[data-lesson]").forEach(cb => cb.onchange = () => {
    state.selected = [...$app.querySelectorAll("[data-lesson]:checked")].map(c => c.dataset.lesson);
    save("profil"); reglages();
  });
  document.getElementById("goal").onchange = e => {
    state.goal = +e.target.value;
    const h = state.history.find(h => h.date === todayKey()); if (h) h.goal = state.goal;
    save("profil"); renderMe();
  };
  const myn = document.getElementById("my-name");
  myn.onchange = () => { myn.value = setMyName(myn.value); };
  myn.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); myn.blur(); } };
  document.getElementById("mode").onchange = e => {
    state.mode = e.target.value; save("profil"); modeChanged();
    const n = document.getElementById("mode-note"); if (n) n.innerHTML = modeNote();
  };
  fillVoiceSelect();
  $app.querySelectorAll("[data-vg-plat]").forEach(b => b.onclick = () => {
    vgPlat = b.dataset.vgPlat;
    $app.querySelectorAll("[data-vg-plat]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
    document.getElementById("vg-steps").innerHTML = voiceSteps(vgPlat);
  });
  document.getElementById("voice").onchange = e => { state.voice = e.target.value; nlVoice = voiceList.find(v => v.voiceURI === state.voice) || nlVoice; save(); speak("Goeiemorgen! Zin in een tas koffie?"); };
  document.getElementById("rate").onchange = e => { state.rate = +e.target.value; save(); speak("Goeiemorgen! Zin in een tas koffie?"); };
  document.getElementById("voice-test").onclick = () => speak("Goeiemorgen! Zin in een tas koffie?");
  document.getElementById("talk-mode").onchange = e => { state.talkMode = e.target.value; save(); document.getElementById("talk-note").innerHTML = talkNote(); };
  document.getElementById("sons").onchange = e => {
    state.sons = e.target.value === "1"; save();
    if (window.SFX) SFX.on = state.sons;
    document.getElementById("sons-test").disabled = !state.sons;
    sfx("ok");
  };
  document.getElementById("sons-test").onclick = () => sfx("demo");
  const msg = t => document.getElementById("bk-msg").textContent = t;
  document.getElementById("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(state)); msg("Copié !"); }
    catch { document.getElementById("bk").value = JSON.stringify(state); msg("Copie le texte ci-dessous."); }
  };
  document.getElementById("restore").onclick = () => {
    try { restoreState(JSON.parse(document.getElementById("bk").value)); render(); msg("Progression restaurée."); }
    catch { msg("Ce texte n'est pas une sauvegarde valide."); }
  };
  document.getElementById("story-again").onclick = () => openStory(true);
  document.getElementById("bk-remind").onchange = e => {
    if (!e.target.checked && !confirm(BACKUP_NEVER_WARN)) { e.target.checked = true; return; }
    state.backupNever = !e.target.checked; save();
    if (!state.backupNever) state.backupLater = "";
  };
  document.getElementById("bk-save").onclick = async () => { if (await saveBackupFile()) { render(); msg("Sauvegarde faite. Range ce fichier dans ton dossier « Oefentuin » !"); } };
  document.getElementById("bk-file").onchange = async e => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    try {
      const d = JSON.parse(await f.text());
      if (!d || typeof d.srs !== "object") throw 0;
      const when = d.updated ? new Date(d.updated).toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" }) : "date inconnue";
      if (!confirm(`Remplacer ta progression actuelle par la sauvegarde du ${when} ?`)) return;
      restoreState(d); render(); msg("Progression restaurée.");
    } catch { msg("Ce fichier n'est pas une sauvegarde Oefentuin."); }
  };
  offerInstall();
}

// ═════════════════════════ Installation comme app ═════════════════════════
const desktopReady = inClaude ? window.claude.use("desktop").catch(() => null) : Promise.resolve(null);
desktopReady.then(d => { if (d?.app?.dock) d.app.dock.setIcon(drawIcon()).catch(() => {}); });
const isSite = !inClaude && !!document.querySelector('link[rel="manifest"]');
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
if (isSite) {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
    // Déc. 2026 : l'adresse est passée de …/oefenhoek/ à …/oefentuin/ ; l'ancienne installation est retirée de l'appareil
    navigator.serviceWorker.getRegistrations?.().then(rs => rs.forEach(r => { if (/\/oefenhoek\/$/.test(r.scope)) r.unregister(); })).catch(() => {});
  }
  try { navigator.storage?.persist?.().catch(() => {}); } catch {}
}
// ── Mise à jour automatique (déc. 2026) ──
// Une app qu'on ne ferme jamais garde l'ancienne version en mémoire. À chaque retour dans l'app, on regarde sur le site
// (sw.js) si une nouvelle version existe. Si oui, on recharge, mais seulement à un moment calme : pas d'exercice ni
// d'écran de fin, pas de fenêtre ouverte (Moeke, fête, voix…), rien en cours de frappe ni de rangement, et rien touché
// depuis le retour. Sinon on attend le prochain retour. La progression (localStorage) n'est pas touchée.
// Les cas : outils/test-app.html, scénario « Mise à jour automatique ».
const MAJ = { version: "bcd3ca159159", site: isSite, reload: () => location.reload(), next: null, touched: false, busy: false };
const MAJ_KEY = "oef-maj";   // la dernière version tentée : si le site sert encore l'ancienne, pas de boucle de rechargements
function majCalm() {
  if (document.hidden || MAJ.touched || tuinSort || inSession || $app.querySelector(".sess-top, .qcard.done, .kx-run")) return false;   // exercice ou écran de fin
  if (document.querySelector('[role="dialog"], .story, .novoice, #diag')) return false;
  const a = document.activeElement;
  return !(a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable));
}
function majTried(v) {
  try { const m = JSON.parse(localStorage.getItem(MAJ_KEY) || "null"); return m?.v === v && Date.now() - m.t < 15 * 60e3; } catch { return false; }
}
function majGo() {
  if (!MAJ.next || !majCalm()) return false;
  try { localStorage.setItem(MAJ_KEY, JSON.stringify({ v: MAJ.next, t: Date.now() })); } catch {}
  MAJ.reload();
  return true;
}
async function majCheck() {
  if (!MAJ.site || !/^[0-9a-f]{12}$/.test(MAJ.version) || MAJ.busy || navigator.onLine === false) return false;
  if (MAJ.next) return majGo();   // déjà vue au retour précédent, fichiers déjà prêts : tout de suite
  MAJ.busy = true;
  try {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 4000);
    const txt = await fetch("sw.js", { cache: "no-store", signal: ctl.signal }).then(r => r.ok ? r.text() : "").finally(() => clearTimeout(t));
    const v = /const VERSION = "([0-9a-f]{12})"/.exec(txt)?.[1];
    if (!v || v === MAJ.version || majTried(v)) return false;
    // Les fichiers de l'app, redemandés au site (pas à la mémoire du téléphone) : le rechargement les trouvera à jour
    const here = location.origin;
    const urls = ["./", ...[...document.querySelectorAll("script[src], link[rel=stylesheet]")].map(e => e.src || e.href).filter(u => u.startsWith(here))];
    await Promise.all(urls.map(u => fetch(u, { cache: "reload" }).catch(() => {})));
    MAJ.next = v;
    return majGo();
  } catch { return false; } finally { MAJ.busy = false; }
}
document.addEventListener("visibilitychange", () => { MAJ.touched = false; if (!document.hidden) majCheck(); });
addEventListener("pageshow", e => { if (e.persisted) { MAJ.touched = false; majCheck(); } });
for (const ev of ["pointerdown", "keydown"]) addEventListener(ev, () => { MAJ.touched = true; }, true);
function installHelp() {
  if (standalone) return `<p class="note">Tu utilises l'app installée : elle marche aussi sans connexion.</p>`;
  const computer = inClaude
    ? "ouvre cette page dans l'app Claude de bureau (Mac ou Windows) : un bouton « Installer » apparaît ici, et le menu de la page propose aussi « Install as app »."
    : "dans Chrome ou Edge, clique sur l'icône d'installation dans la barre d'adresse ; dans Safari sur Mac, menu Fichier → « Ajouter au Dock ».";
  return `<p class="note"><b>L'avoir comme une app :</b> sur iPhone, ouvre la page dans ton navigateur → bouton Partager (en bas dans Safari, en haut à droite dans Chrome) → « Sur l'écran d'accueil » (parfois sous « En voir plus ») → Ajouter (sur Android, menu ⋮ → « Installer l'application » ou « Ajouter à l'écran d'accueil »). Sur ordinateur, ${computer}${isSite ? " Une fois installée, elle marche même sans connexion, et ta progression y est mieux protégée." : ""}</p>`;
}
async function offerInstall() {
  const slot = document.getElementById("install-slot");
  if (!slot) return;
  slot.innerHTML = installHelp();
  const desktop = await desktopReady;
  if (desktop?.window) { slot.innerHTML = ""; return; }   // déjà dans l'app installée
  let st;
  try { st = await desktop?.install?.state(); } catch {}
  const open = st === "installed" && desktop.install.open;
  if (!open && st !== "available") return;
  const s = document.getElementById("install-slot");
  if (!s) return;
  s.innerHTML = `<p class="row"><button class="ghost" id="inst">${open ? "Ouvrir l'app Oefentuin" : "Installer comme app sur l'ordinateur"}</button><span class="note" id="inst-msg"></span></p>`;
  document.getElementById("inst").onclick = () => {
    desktop.install[open ? "open" : "request"]().then(r => {
      if (r === "installed") document.getElementById("inst-msg").textContent = "C'est installé : retrouve Oefentuin dans tes applications.";
      else if (r === "failed" || r === "unavailable") document.getElementById("inst-msg").textContent = "L'installation n'a pas pu se faire.";
    }, () => {});
  };
}
// Icône de l'app installée : la petite plante en pot (même dessin que outils/icones.swift)
function drawIcon() {
  const S = 256, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"), m = 22, w = S - 2 * m;
  const grad = g.createLinearGradient(m, m, S - m, S - m);
  grad.addColorStop(0, "#e6f1df"); grad.addColorStop(1, "#c5ddba");
  g.beginPath();
  if (g.roundRect) g.roundRect(m, m, w, w, 52); else g.rect(m, m, w, w);
  g.fillStyle = grad; g.fill();
  g.translate(128, 128); g.scale(2.9, 2.9); g.translate(-32, -33);
  const P = (d, fill) => { g.fillStyle = fill; g.fill(new Path2D(d)); };
  g.strokeStyle = "#4f8a62"; g.lineWidth = 2.4; g.lineCap = "round"; g.stroke(new Path2D("M32 30V16"));
  P("M32 22C25 22 21 17 21 11C28 11 32 15.5 32 22Z", "#7fbf8f");
  P("M32 19C32 12.5 36.5 8 43.5 8C43.5 14.5 38.7 19 32 19Z", "#9ad3a6");
  P("M17 28H47A4 4 0 0 1 47 36H17A4 4 0 0 1 17 28Z", "#e7b9a0");
  P("M16 35H48L44 58H20Z", "#f2cdb6");
  P("M28.3 44A2.3 2.3 0 1 1 23.7 44A2.3 2.3 0 1 1 28.3 44ZM40.3 44A2.3 2.3 0 1 1 35.7 44A2.3 2.3 0 1 1 40.3 44Z", "#3a3a3a");
  g.globalAlpha = .75; P("M24.5 49A3 1.9 0 1 1 18.5 49A3 1.9 0 1 1 24.5 49ZM45.5 49A3 1.9 0 1 1 39.5 49A3 1.9 0 1 1 45.5 49Z", "#f2939b"); g.globalAlpha = 1;
  g.strokeStyle = "#3a3a3a"; g.lineWidth = 1.8; g.stroke(new Path2D("M29 49Q32 52 35 49"));
  return c.toDataURL("image/png");
}

// ═════════════════════════ La fête du jour de cours (idée du 16 décembre) ═════════════════════════
// Un jeudi de cours, à la première ouverture : les plantes attendent en se trémoussant ; « Joepie! » lance la musique,
// la grande danse et leur message (l'iPhone ne joue aucun son avant un toucher : d'où le bouton).
// Avant 17u30 : un des trois messages, l'un après l'autre de semaine en semaine. De 17u30 à la fin du cours : « Het is zover! ».
// Après le cours : rien (la question « Tu étais au cours ? » prend le relais).
const FEEST_VOOR = [
  ["Joepie, eindelijk lesdag!", "Christineke, we komen eraan!", "Youpi, enfin le jour du cours ! Christine, on arrive !"],
  ["Vandaag is het lesdag!", "Christineke, we zijn er klaar voor!", "Aujourd'hui, c'est le jour du cours ! Christine, on est prêts !"],
  ["Eindelijk donderdag!", "Vanavond zien we Christineke terug!", "Enfin jeudi ! Ce soir, on revoit Christine !"],
];
const FEEST_TIJD = ["Het is zover!", "Veel plezier met Christineke!", "Ça y est ! Amuse-toi bien avec Christine !"];
const FEEST_FROM = [17, 30];
// La fête à montrer maintenant (ou null) : { k: le jour, tijd: c'est l'heure du cours }
function feestNu() {
  const t = nu(), k = dayKey(t);
  if (!isLesDay(t) || t >= atTime(t, LES.end)) return null;
  const tijd = t >= atTime(t, FEEST_FROM);
  return (tijd ? state.feest.tijd : state.feest.voor) === k ? null : { k, tijd };
}
function feestPopup() {
  if (!state.story || inSession || document.hidden || document.querySelector(".story, .lesfeest")) return;
  const f = feestNu(); if (!f) return;
  const t = nu(), [title, nl, fr] = f.tijd ? FEEST_TIJD : FEEST_VOOR[state.feest.n % FEEST_VOOR.length];
  if (f.tijd) state.feest.tijd = f.k; else { state.feest.voor = f.k; state.feest.n++; }
  save();
  const kicker = !f.tijd ? `Donderdag · les om ${hm(LES.start)}` : t < atTime(t, LES.start) ? `Donderdag · de les begint om ${hm(LES.start)}` : "Donderdag · de les is bezig";
  const alive = life().alive;
  const dancers = alive.length ? alive.map((p, i) => `<div class="lf-dancer" style="--i:${i}">${mascotOf(p, "happy")}${p.name ? `<span class="lf-name">${esc(p.name)}</span>` : ""}</div>`).join("")
    : `<div class="lf-dancer moeke" style="--i:0">${moekeSVG("talk")}<span class="lf-name">Moeke Tulp</span></div>`;
  let k = 0;
  const letters = title.split(" ").map(w => `<span class="w">${[...w].map(c => `<span style="--k:${k++}">${esc(c)}</span>`).join("")}</span>`).join(" ");
  const box = document.createElement("div");
  box.className = "lesfeest"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-labelledby", "lf-t");
  box.innerHTML = `<div class="lf-card"><div class="lf-notes" aria-hidden="true"></div>
    <p class="lf-kicker">${kicker}</p><h2 class="lf-title" id="lf-t" aria-label="${esc(title)}">${letters}</h2>
    <div class="lf-stage" aria-hidden="true">${dancers}</div>
    <div class="lf-bubble" hidden><p class="nl">${esc(nl)}</p><p class="fr">${esc(fr)}</p></div>
    <button class="cta" id="lf-go">🎉 Joepie!</button></div>`;
  document.body.append(box);
  const card = box.firstElementChild, btn = box.querySelector("#lf-go"), notes = box.querySelector(".lf-notes");
  const close = () => {
    removeEventListener("keydown", onKey, true);
    box.classList.add("out"); setTimeout(() => box.remove(), 260);
  };
  const onKey = e => { if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } };
  addEventListener("keydown", onKey, true);
  btn.onclick = () => {
    if (card.classList.contains("party")) return close();
    card.classList.add("party");
    box.querySelector(".lf-bubble").hidden = false;
    btn.textContent = f.tijd ? "Dank je!" : "Allee, op naar de les!";
    sfx("feest");
    const COL = ["#e5534b", "#f6a23a", "#5aa469", "#a98be0", "#3d8fd1"];
    for (let n = 0; n < 14; n++) setTimeout(() => {
      if (!box.isConnected) return;
      const i = document.createElement("i"); i.textContent = "♪♫♬♩"[n % 4];
      i.style.cssText = `left:${12 + Math.random() * 76}%;color:${COL[n % COL.length]};--x:${(Math.random() - .5) * 80}px;--r:${(Math.random() - .5) * 60}deg`;
      notes.append(i); setTimeout(() => i.remove(), 2500);
    }, 150 + n * 260);
  };
  btn.focus({ preventScroll: true });
}

// ═════════════════════════ Démarrage ═════════════════════════
initPlant();
go(location.hash.slice(1) || "plant", false);
if (!state.story || QS.get("histoire") !== null) setTimeout(openStory, 250);   // l'histoire de Moeke Tulp, une fois
else setTimeout(feestPopup, 600);   // un jeudi de cours : la fête des plantes
// L'app laissée ouverte et qui revient au premier plan : peut-être le jeudi, ou déjà l'heure du cours
document.addEventListener("visibilitychange", () => { if (!document.hidden) setTimeout(feestPopup, 500); });
connect();
// Pour le test automatique (outils/test-app.html, lancé avant chaque publication) : un accès aux rouages de l'app
// ── Diagnostic de la voix (page cachée : l'adresse de l'app suivie de ?diag) ──
// Montre les voix que l'appareil annonce, et ce qu'il répond quand on le fait parler (commencé, fini, erreur, en combien de temps).
// Rien n'est envoyé nulle part : c'est juste affiché, pour une capture d'écran.
function initDiag() {
  if (document.getElementById("diag")) return;
  const S = window.speechSynthesis, box = document.createElement("div");
  box.id = "diag";
  box.innerHTML = `<div class="dg-head"><b>Diagnostic de la voix</b><button class="ghost" id="dg-x" aria-label="Fermer">✕</button></div>
    <p class="dg-info"></p><button class="cta" id="dg-say">Tester : « Dag! Ik ben Moeke Tulp. »</button>
    <p class="dg-hint">Touche le bouton, attends 5 secondes, puis fais une capture d'écran. Le plus récent est en haut.</p><ul class="dg-log"></ul>`;
  document.body.append(box);
  const info = () => {
    const all = S?.getVoices?.() || [], nl = all.filter(v => /^nl[-_]/i.test(v.lang));
    box.querySelector(".dg-info").innerHTML = `${esc(navigator.userAgent)}<br><b>Synthèse vocale :</b> ${S ? "oui" : "non"} · <b>voix en tout :</b> ${all.length} · <b>néerlandaises :</b> ${nl.length}`
      + nl.map(v => `<br>– ${esc(v.name)} · ${esc(v.lang)}${v.localService ? "" : " · en ligne"}${v === nlVoice ? " <b>← choisie</b>" : ""}`).join("");
  };
  info(); S?.addEventListener?.("voiceschanged", info);
  const log = box.querySelector(".dg-log");
  diagLog = m => { const li = document.createElement("li"); li.textContent = m; log.prepend(li); };
  box.querySelector("#dg-say").onclick = () => { noVoiceShown = false; info(); speak("Dag! Ik ben Moeke Tulp."); };
  box.querySelector("#dg-x").onclick = () => { box.remove(); diagLog = null; };
}
if (QS.has("diag")) initDiag();

if (QS.has("test")) window.__oef = { MAJ, MAJ_KEY, majCheck, majCalm, set tuinSort(v) { tuinSort = v; }, check,canon, klasExamen, kxPlan, kxNext, sxNext, TEKSTEN, SCHRIJVEN, get kxRun() { return kxRun; }, get kxPage() { return kxPage; }, lesInfo, showQuestion, orderAnswers, examDoor, JUF_DEUR, feestPopup, feestNu, initDiag, orderTiles, missedLes, frQ, set noVoiceOn(v) { noVoiceOn = v; noVoiceShown = false; }, folkWords, folkHint, FOLK_MS, get folkCycle() { return folkCycle; }, newsItems, newsOn, examEnd: (ok, asked, failed) => done({ ok, asked, best: ok, mistakes: [], again: null, back: "watertoren", before: life(), exam: true, failed }), state, items, makeQuestion, prepPlan, dailyPlan, isLesDay, life, nu, VIEWS, PLACES, isNight, MOEKE_ZEGT, MOEKE_LES, voiceLevel, voiceScore, maybeSeed, engWait, giveEngrais, seedCard, SEEDS, seedOf, winSeed, flowerFr, flowerNl, plantSeed, get view() { return view; } };
}

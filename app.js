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
state.newPerDay ??= 20;
state.goal ??= 30;           // réponses par jour
state.xp ??= 0;
state.mode ??= "auto";       // auto | light | dark
state.seenLessons ??= state.seen || []; delete state.seen;
state.selected ??= [];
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
const PROFILE = ["selected", "seenLessons", "history", "newLog", "newPerDay", "goal", "xp", "mode", "updated"];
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
  state.updated = Date.now();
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
      if (!m) state.history.push({ date: h.date, ok: h.ok, total: h.total });
      else if (h.total > m.total) { m.ok = h.ok; m.total = h.total; }
    }
    state.history.sort((a, b) => a.date < b.date ? -1 : 1);
    for (const [k, v] of Object.entries(d.newLog || {})) state.newLog[k] = Math.max(state.newLog[k] || 0, v);
    if ((d.updated || 0) > localUpdated)
      for (const f of ["selected", "seenLessons", "newPerDay", "goal", "mode"]) if (d[f] !== undefined) state[f] = d[f];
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
    addNewLessons();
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
const dayKey = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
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
// La plante grandit avec le niveau : pousse, feuilles, bouton, tulipe
const stageOf = lvl => lvl < 3 ? 0 : lvl < 6 ? 1 : lvl < 10 ? 2 : 3;
const STAGE_NAMES = ["une petite pousse", "une jeune plante", "un bouton de fleur", "une tulipe en fleur"];

function grade(it, result) {
  const first = !state.srs[it.key];
  const s = state.srs[it.key] || { box: 0, lapses: 0 };
  if (result === true) s.box = Math.min(s.box + 1, INTERVALS.length - 1);
  else if (result === false) { s.box = Math.max(0, s.box - 2); s.lapses = (s.lapses || 0) + 1; }
  s.due = startOfToday() + INTERVALS[s.box] * DAY;
  s.last = Date.now();
  state.srs[it.key] = s;
  if (first) state.newLog[dayKey()] = newToday() + 1;
  let h = state.history.find(h => h.date === dayKey());
  if (!h) state.history.push(h = { date: dayKey(), ok: 0, total: 0 });
  h.total++; if (result === true) h.ok++;
  save("profil", "srs-" + it.lesson.id);
}

// ═════════════════════════ Utilitaires ═════════════════════════
const $app = document.getElementById("app");
const root = document.documentElement;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[.,!?;:¿¡"'’«»()]/g, "").replace(/\s+/g, " ").trim();
const withArt = v => v.article ? `${v.article} ${v.nl}` : v.nl;
const auxWord = a => a === "z" ? "is" : a === "hz" ? "heeft / is" : "heeft";
const verbLine = v => `${v.inf} – ${v.sg.join("/")} – ${v.pl.join("/")} – ${auxWord(v.aux)} ${v.pp}`;
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
const ICON = {
  speak: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  flame: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2c1 4 5.5 5.5 5.5 11.2A5.5 5.5 0 0 1 6.5 13.2c0-2.6 1.3-4.3 2.7-5.3.2 1.9 1.1 3 2.1 3.4C10.9 8.6 11 5 12 2z" fill="#f2a35e"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15z" fill="#7fbf8f"/><path d="M5 19 13 11" stroke="#4f8a62" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  ok: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ko: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  almost: `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path d="M12 6.5v7M12 17v.5" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="#f6c453"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" stroke="#f6c453" stroke-width="2" stroke-linecap="round"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.5A7 7 0 0 1 15.5 3.5z" fill="#7d8fb3"/></svg>`
};

// Voix : celles de l'appareil. Toujours une voix belge (nl-BE) si l'appareil en a une ;
// parmi elles, les versions « Premium » / « Enhanced » sonnent beaucoup plus naturel.
// Le choix de voix et de vitesse reste sur l'appareil (les voix diffèrent d'un appareil à l'autre).
let nlVoice = null, voiceList = [];
const voiceScore = v => (/premium/i.test(v.name) ? 30 : /enhanced|verbeterd|amélioré|natural|neural/i.test(v.name) ? 20 : 0) + (v.localService ? 1 : 0);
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
function speak(text) {
  if (!text || !("speechSynthesis" in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = nlVoice?.lang || "nl-BE"; if (nlVoice) u.voice = nlVoice;
    u.rate = state.rate || 1; u.pitch = 1.08;
    speechSynthesis.speak(u);
  } catch {}
}
const speakBtn = t => `<button class="speak" title="Écouter" aria-label="Écouter" data-say="${esc(t)}">${ICON.speak}</button>`;
document.addEventListener("click", e => { const b = e.target.closest("[data-say]"); if (b) { e.stopPropagation(); speak(b.dataset.say); } });

let keyHandler = null, inSession = false;
document.addEventListener("keydown", e => {
  if (e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT" || (e.target.tagName === "INPUT" && e.key !== "Enter" && e.key !== "Escape")) return;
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
function isNight() {
  if (state.mode === "dark") return true;
  if (state.mode === "light") return false;
  const t = root.dataset.theme;
  if (t === "dark") return true;
  if (t === "light") return false;
  return mqDark.matches;
}
function applyMode() { root.classList.toggle("night", isNight()); }
function modeChanged() { const was = root.classList.contains("night"); applyMode(); if (was !== root.classList.contains("night")) { renderMe(); if (!inSession) VIEWS[view](); } }
mqDark.addEventListener?.("change", modeChanged);
new MutationObserver(modeChanged).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
applyMode();

// ═════════════════════════ La mascotte : une petite plante ═════════════════════════
const TULIP = "M12 3C10.4 4.6 9.6 6 9.4 7.4C8.4 6.2 7 5.4 5.5 5C5.5 9.6 7.1 13 12 13C16.9 13 18.5 9.6 18.5 5C17 5.4 15.6 6.2 14.6 7.4C14.4 6 13.6 4.6 12 3Z";
function mascot(mood) {
  const st = stageOf(levelOf(state.xp).lvl);
  mood ||= isNight() ? "sleepy" : "awake";
  const ink = "#3a3a3a";
  let plant;
  if (st === 0) plant = `<path d="M32 30V16" stroke="#4f8a62" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M32 22C25 22 21 17 21 11C28 11 32 15.5 32 22Z" fill="#7fbf8f"/><path d="M32 19C32 12.5 36.5 8 43.5 8C43.5 14.5 38.7 19 32 19Z" fill="#9ad3a6"/>`;
  else {
    const top = st === 1 ? 10 : 9;
    plant = `<path d="M32 30V${top}" stroke="#4f8a62" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M32 25C25 25 20.5 20 20.5 14C27.5 14 32 18.5 32 25Z" fill="#7fbf8f"/><path d="M32 22C32 15.5 36.5 11 43.5 11C43.5 17.5 38.7 22 32 22Z" fill="#9ad3a6"/>`;
    if (st === 1) plant += `<path d="M32 15C28 15 25 12 25 8C29 8 32 10.5 32 15Z" fill="#9ad3a6"/>`;
    if (st === 2) plant += `<ellipse cx="32" cy="6.5" rx="4.2" ry="5.5" fill="#f2a3b3"/><path d="M28.5 9.5q3.5 3 7 0" fill="#7fbf8f"/>`;
    if (st === 3) plant += `<path transform="translate(32 1) scale(.78) translate(-12 -3)" d="${TULIP}" fill="#f28b9b"/>`;
  }
  const eyes = mood === "sleepy"
    ? `<path d="M23.5 44q2.5 2.2 5 0M35.5 44q2.5 2.2 5 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`
    : mood === "happy"
      ? `<path d="M23.5 45q2.5-3.2 5 0M35.5 45q2.5-3.2 5 0" fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round"/>`
      : `<circle cx="26" cy="44" r="2.3" fill="${ink}"/><circle cx="38" cy="44" r="2.3" fill="${ink}"/>`;
  const mouth = mood === "happy" ? `<path d="M28.5 48.5q3.5 4.5 7 0z" fill="${ink}"/>` : `<path d="M29 49q3 3 6 0" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round"/>`;
  const zz = mood === "sleepy" ? `<text x="49" y="18" font-size="10" font-weight="800" fill="#9ad3a6" font-family="Nunito">z</text><text x="55" y="11" font-size="7.5" font-weight="800" fill="#9ad3a6" font-family="Nunito">z</text>` : "";
  return `<svg class="mascot" viewBox="0 0 64 64" aria-hidden="true">${plant}
    <rect x="13" y="28" width="38" height="8" rx="4" fill="#e7b9a0"/><path d="M16 35h32l-4 23H20z" fill="#f2cdb6"/>${eyes}
    <ellipse cx="21.5" cy="49" rx="3" ry="1.9" fill="#f2939b" opacity=".75"/><ellipse cx="42.5" cy="49" rx="3" ry="1.9" fill="#f2939b" opacity=".75"/>${mouth}${zz}</svg>`;
}
const frNb = s => esc(s).replace(/ ([!?:;»])/g, "&nbsp;$1").replace(/« /g, "«&nbsp;");
const buddy = (nl, fr, mood) => `<div class="buddy">${mascot(mood)}<div class="bubble">${esc(nl)}<small>${frNb(fr)}</small></div></div>`;

// ═════════════════════════ Le village ═════════════════════════
const PLACES = {
  thuis:    { nl: "Thuis", tag: "progression", fr: "Ta progression et tes réglages", bg: ["#f8eedb", "#2e2a22"],
              say: ["Welkom thuis! Hier zie je hoe je plantje groeit.", "Bienvenue à la maison ! Ici, tu vois ta plante grandir."] },
  markt:    { nl: "De markt", tag: "vocabulaire", fr: "Vocabulaire", bg: ["#e2efdc", "#1f3328"],
              say: ["Wat mag het zijn? Verse woordjes vandaag!", "Qu'est-ce que ce sera ? Des mots tout frais aujourd'hui !"] },
  cafe:     { nl: "Het café", tag: "expressions", fr: "Expressions et petites phrases", bg: ["#fbe8dc", "#33271f"],
              say: ["Een tas koffie en een babbeltje?", "Une tasse de café et un brin de causette ?"] },
  bib:      { nl: "De bib", tag: "grammaire", fr: "Grammaire", bg: ["#ebe5fb", "#28263f"],
              say: ["Sst… in de bib is het stil.", "Chut… à la bibliothèque, c'est calme."] },
  station:  { nl: "Het station", tag: "verbes", fr: "Verbes irréguliers", bg: ["#e1eaf8", "#222d3e"],
              say: ["Opgepast, de trein vertrekt! Klaar voor je werkwoorden?", "Attention, le train part ! C'est parti pour tes verbes ?"] },
  park:     { nl: "Het park", tag: "cartes", fr: "Cartes, en mode tranquille", bg: ["#dcefe2", "#1c3328"],
              say: ["Even wandelen en rustig je kaartjes omdraaien.", "Une petite balade en retournant tranquillement tes cartes."] },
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
  pieges: () => items().filter(it => it.lesson.id === PIEGES)
};
const PAL = {
  day: { grass: "#e6efdf", canal: "#cfe3f2", canalLine: "#e2eef8", road: "#f5eedf", bridge: "#d8c3a5", tree: "#a9d1a5", trunk: "#a08367",
    lbl: "#ffffff", lblInk: "#2b3330", lblMuted: "#5d7064", badge: "#467d57", badgeInk: "#fff", win: "#ffffff", winOp: .85,
    lib: ["#ddd3f6", "#b8a7e8", "#ffffff"], sta: ["#d4e1f5", "#94a9cf", "#ffffff"], mkt: ["#9ccaa5", "#e9d6b8"], cafe: ["#f8dcc8", "#e9b79c", "#f2b8a0"],
    home: ["#fbe8c8", "#e3b989"], sport: ["#cfe7dc", "#9fcbb8"], heart: "#467d57", night: false },
  night: { grass: "#1f2c27", canal: "#22364a", canalLine: "#2d4660", road: "#2b3933", bridge: "#4a4236", tree: "#2f4a3c", trunk: "#4a3c30",
    lbl: "#26332e", lblInk: "#e3eee6", lblMuted: "#9bb0a3", badge: "#8fd1a3", badgeInk: "#13221a", win: "#ffe3a1", winOp: .9,
    lib: ["#3a3656", "#4c4573", "#4c4573"], sta: ["#2f3d52", "#43567a", "#ffe3a1"], mkt: ["#365a43", "#4a4236"], cafe: ["#4a3a33", "#5b463c", "#6a5045"],
    home: ["#4d4434", "#5e523b"], sport: ["#2c4238", "#3b5a4c"], heart: "#8fd1a3", night: true }
};
const pal = () => isNight() ? PAL.night : PAL.day;

// Dessins des lieux, origine au milieu du bas de chaque bâtiment
const win = (p, x, y, w, h, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${p.win}" opacity="${p.winOp}"/>`;
const house = (p, wall, roof) => `<rect x="-26" y="-34" width="52" height="34" rx="3" fill="${wall}"/><path d="M-31 -32L0 -58L31 -32Z" fill="${roof}"/>
  ${win(p, -6, -18, 12, 18, 5)}${win(p, -20, -26, 9, 9)}${win(p, 11, -26, 9, 9)}`;
const tree = (p, x, y, r = 11) => `<rect x="${x - 1.5}" y="${y}" width="3" height="9" fill="${p.trunk}"/><circle cx="${x}" cy="${y - 2}" r="${r}" fill="${p.tree}"/>`;
const DRAW = {
  bib: p => `<rect x="-34" y="-40" width="68" height="40" rx="3" fill="${p.lib[0]}"/><path d="M-40 -38L0 -62L40 -38Z" fill="${p.lib[1]}"/>
    ${[-24, -10, 10, 24].map(x => `<rect x="${x - 2.5}" y="-34" width="5" height="30" fill="${p.lib[2]}" opacity=".85"/>`).join("")}${win(p, -6, -22, 12, 22, 5)}`,
  station: p => `<rect x="-38" y="-34" width="76" height="34" rx="3" fill="${p.sta[0]}"/><rect x="-44" y="-42" width="88" height="10" rx="3" fill="${p.sta[1]}"/>
    <circle cx="0" cy="-52" r="12" fill="${p.sta[2]}" stroke="${p.sta[1]}" stroke-width="3"/><path d="M0 -59V-52H5" stroke="#5b6f96" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${[-28, -10, 10, 28].map(x => win(p, x - 5, -26, 10, 14, 5)).join("")}`,
  markt: p => `<rect x="-32" y="-18" width="64" height="18" rx="3" fill="${p.mkt[1]}"/>
    <path d="M-38 -34H38V-24${" q-4.75 7 -9.5 0".repeat(8)}Z" fill="${p.mkt[0]}"/>
    ${[0, 2, 4, 6].map(k => `<rect x="${-38 + k * 9.5}" y="-34" width="9.5" height="10" fill="#fff" opacity="${p.night ? .25 : .85}"/>`).join("")}
    <rect x="-34" y="-34" width="3" height="34" fill="${p.trunk}"/><rect x="31" y="-34" width="3" height="34" fill="${p.trunk}"/>
    ${p.night ? `<circle cx="0" cy="-38" r="4" fill="#ffe3a1"/><circle cx="0" cy="-38" r="10" fill="#ffe3a1" opacity=".18"/>`
      : `<circle cx="-18" cy="-20" r="5" fill="#f4b183"/><circle cx="-6" cy="-20" r="5" fill="#f28b82"/><circle cx="6" cy="-20" r="5" fill="#b6d98b"/><circle cx="18" cy="-20" r="5" fill="#f6d36b"/>`}`,
  cafe: p => house(p, p.cafe[0], p.cafe[1]) + `<path d="M-32 -24H32l-4 8H-28Z" fill="${p.cafe[2]}"/>`,
  thuis: p => house(p, p.home[0], p.home[1]) + `<path transform="translate(0 -72)" d="M0 0c-8-10-20-4-14 6 4 6 14 12 14 12s10-6 14-12c6-10-6-16-14-6z" fill="${p.heart}"/>`,
  park: p => tree(p, -10, -30) + tree(p, 13, -14, 9) + `<rect x="-18" y="-5" width="34" height="5" rx="2" fill="${p.trunk}"/>`,
  sporthal: p => `<rect x="-28" y="-34" width="56" height="34" rx="3" fill="${p.sport[0]}"/><rect x="-31" y="-41" width="62" height="9" rx="3" fill="${p.sport[1]}"/>
    ${win(p, -8, -18, 16, 18, 4)}<path d="M-17 -26h34M-13 -30v8M13 -30v8" stroke="${p.night ? "#8fd1a3" : "#467d57"}" stroke-width="3" stroke-linecap="round"/>`
};
// Position sur la carte : [x, y, décalage du badge]
const SPOTS = { bib: [84, 114, [36, -56]], station: [246, 114, [42, -56]], markt: [84, 330, [38, -40]], cafe: [246, 330, [36, -62]],
  thuis: [164, 462, null], park: [62, 462, null], sporthal: [268, 462, [32, -46]] };

function badgeFor(id) {
  if (id === "sporthal") return poolFor.weak().length;
  if (id === "thuis" || id === "park") return 0;
  return poolFor[id]().filter(isDue).length;
}
function mapSVG() {
  const p = pal();
  let m = `<rect width="328" height="520" fill="${p.grass}"/>`;
  if (p.night) m += [[30, 40], [120, 18], [210, 60], [300, 30], [70, 190], [280, 200], [160, 290], [20, 400]]
    .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.2 : 1.6}" fill="#c4e8cd" opacity=".55"/>`).join("");
  m += `<path d="M-10 250 C60 222 120 270 190 246 S300 230 340 252" stroke="${p.canal}" stroke-width="30" fill="none"/>
    <path d="M-10 250 C60 222 120 270 190 246 S300 230 340 252" stroke="${p.canalLine}" stroke-width="6" fill="none" stroke-dasharray="10 14"/>`;
  if (p.night) m += `<ellipse cx="250" cy="244" rx="10" ry="3" fill="#f3e6b8" opacity=".55"/>`;
  m += `<path d="M164 10 C150 90 184 160 160 250 S150 420 164 520" stroke="${p.road}" stroke-width="16" fill="none" stroke-linecap="round"/>
    <path d="M84 120H160M246 120H168M84 336H158M246 336H160M70 466H150M260 466H176" stroke="${p.road}" stroke-width="10" stroke-linecap="round"/>
    <rect x="144" y="236" width="34" height="18" rx="4" fill="${p.bridge}"/>`;
  m += tree(p, 22, 70, 9) + tree(p, 136, 30, 8) + tree(p, 306, 180, 10) + tree(p, 24, 190, 8) + tree(p, 134, 380, 8) + tree(p, 200, 190, 7) + tree(p, 306, 392, 9);
  if (p.night) m += `<circle cx="206" cy="420" r="3" fill="#ffe3a1"/><circle cx="206" cy="420" r="9" fill="#ffe3a1" opacity=".15"/><rect x="205" y="423" width="2" height="22" fill="#4a4236"/>`;
  for (const [id, [x, y, bo]] of Object.entries(SPOTS)) {
    const P = PLACES[id], n = badgeFor(id);
    const badge = bo && n ? `<circle cx="${bo[0]}" cy="${bo[1]}" r="10.5" fill="${p.badge}"/><text x="${bo[0]}" y="${bo[1] + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${p.badgeInk}">${n > 99 ? "99+" : n}</text>` : "";
    const label = id === "sporthal" ? "à travailler" : "à revoir";
    m += `<g class="place" data-go="${id}" tabindex="0" role="link" aria-label="${esc(P.nl)} : ${esc(P.fr)}${n && bo ? `, ${n} ${label}` : ""}" transform="translate(${x} ${y})">
      <g>${DRAW[id](p)}${badge}</g>
      <rect class="pill" x="-48" y="8" width="96" height="34" rx="12" fill="${p.lbl}"/>
      <text x="0" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="${p.lblInk}">${esc(P.nl)}</text>
      <text x="0" y="35" text-anchor="middle" font-size="10.5" font-weight="600" fill="${p.lblMuted}">${esc(P.tag)}</text></g>`;
  }
  return `<svg class="map" viewBox="0 0 328 520" role="group" aria-label="Le village">${m}</svg>`;
}
function bindMap() {
  $app.querySelectorAll("[data-go]").forEach(g => {
    g.addEventListener("click", () => go(g.dataset.go));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(g.dataset.go); } });
  });
}

// ═════════════════════════ En-tête & navigation ═════════════════════════
function streak() {
  const days = new Set(state.history.filter(h => h.total > 0).map(h => h.date));
  let n = 0, d = Date.now();
  if (!days.has(dayKey(d))) d -= DAY;
  while (days.has(dayKey(d))) { n++; d -= DAY; }
  return n;
}
function renderMe() {
  const st = streak(), lv = levelOf(state.xp), doneToday = todayH().total > 0, night = isNight();
  const me = document.getElementById("me");
  me.innerHTML = `<span class="chip ${doneToday ? "" : "cold"}" title="Jours d'affilée">${ICON.flame}${st}</span>
     <span class="chip" title="${state.xp} XP">${ICON.leaf}Niv. ${lv.lvl}</span>
     <button class="mode-btn" id="mode-btn" title="${night ? "Passer en mode jour" : "Passer en mode nuit"}" aria-label="${night ? "Passer en mode jour" : "Passer en mode nuit"}">${night ? ICON.sun : ICON.moon}</button>`;
  document.getElementById("mode-btn").onclick = () => {
    state.mode = isNight() ? "light" : "dark";
    save("profil"); modeChanged();
  };
}
const VIEWS = { kaart: home, thuis, markt, cafe, bib, station, park, sporthal };
const ALIAS = { accueil: "kaart", exercices: "bib", cartes: "park", grammaire: "bib", lexique: "markt" };
let view = "kaart";
function go(v, push = true) {
  v = ALIAS[v] || v;
  if (!VIEWS[v]) v = "kaart";
  view = v; inSession = false; keyHandler = null;
  if (push && location.hash !== "#" + v) { try { history.replaceState(null, "", "#" + v); } catch { location.hash = v; } }
  render();
  window.scrollTo(0, 0);
}
function render() { renderMe(); VIEWS[view](); }
document.getElementById("home-link").onclick = () => go("kaart");
addEventListener("hashchange", () => { const v = ALIAS[location.hash.slice(1)] || location.hash.slice(1); if (v !== view && VIEWS[v]) go(v, false); });

// ═════════════════════════ Séances ═════════════════════════
// Nouveautés : chaque leçon cochée à tour de rôle, en alternant les types
function newQueue(pool) {
  const perLesson = LESSONS.filter(l => state.selected.includes(l.id)).map(l => {
    const groups = ["vocab", "phrase", "trou", "qcm", "verbe"].map(k => pool.filter(it => it.lesson === l && it.kind === k && isNew(it)));
    const out = [];
    while (groups.some(g => g.length)) for (const g of groups) if (g.length) out.push(g.shift());
    return out;
  });
  const out = [];
  while (perLesson.some(q => q.length)) for (const q of perLesson) if (q.length) out.push(q.shift());
  return out;
}
function dailyPlan() {
  const pool = items();
  const due = pool.filter(isDue).sort((a, b) => srsOf(a).box - srsOf(b).box || srsOf(a).due - srsOf(b).due).slice(0, 40);
  const fresh = newQueue(pool).slice(0, Math.max(0, state.newPerDay - newToday()));
  return { pool, due, fresh };
}
const needsIntro = it => it.kind === "vocab" || it.kind === "phrase" || it.kind === "verbe";
// Par groupes de 3 nouveautés : présentation, 3 révisions, puis les 3 questions
function buildQueue(fresh, others) {
  const rest = [...others], q = [];
  for (let g = 0; g < fresh.length; g += 3) {
    const grp = fresh.slice(g, g + 3);
    grp.filter(needsIntro).forEach(it => q.push({ it, intro: true }));
    q.push(...rest.splice(0, 3).map(it => ({ it })));
    q.push(...shuffle(grp).map(it => ({ it })));
  }
  q.push(...rest.map(it => ({ it })));
  return q;
}
function startDaily() {
  const { pool, due, fresh } = dailyPlan();
  const queue = buildQueue(fresh, shuffle(due));
  if (queue.length) runSession(queue, pool, startDaily, "kaart");
}
// Série de 15 questions dans un lieu, en priorité sur ce que tu connais le moins
function practice(placeId, source = placeId) {
  const sel = poolFor[source]();
  const picked = shuffle(sel).sort((a, b) => (srsOf(a)?.box ?? -1) - (srsOf(b)?.box ?? -1)).slice(0, 15);
  if (!picked.length) return;
  const queue = buildQueue(shuffle(picked.filter(isNew)), shuffle(picked.filter(it => !isNew(it))));
  runSession(queue, items(), () => practice(placeId, source), placeId);
}

// ═════════════════════════ Questions ═════════════════════════
function makeQuestion(it, pool) {
  const box = srsOf(it)?.box || 0;
  if (it.kind === "vocab") {
    const others = pool.filter(i => i.kind === "vocab" && i.key !== it.key);
    if (box >= 2 || others.length < 3)
      return { type: "write", it, label: "Traduis en néerlandais" + (it.article ? " (avec de / het)" : ""), prompt: esc(it.fr),
        answers: [withArt(it)], partial: it.article ? [it.nl] : [], show: withArt(it), say: it.nl };
    const r = Math.random();
    if (it.article && r < 0.3)
      return { type: "choice", it, label: "De ou het ?", prompt: esc(it.nl), sayFirst: true, say: it.nl, options: ["de", "het"], answer: it.article, show: withArt(it) };
    if (r < 0.65) {
      const opts = shuffle([it.fr, ...shuffle(others.filter(v => v.fr !== it.fr)).slice(0, 3).map(v => v.fr)]);
      return { type: "choice", it, label: "Que veut dire…", prompt: esc(withArt(it)), sayFirst: true, say: it.nl, options: opts, answer: it.fr, show: `${withArt(it)} = ${it.fr}` };
    }
    const opts = shuffle([withArt(it), ...shuffle(others.filter(v => v.nl !== it.nl)).slice(0, 3).map(withArt)]);
    return { type: "choice", it, label: "Comment dit-on…", prompt: esc(it.fr), options: opts, answer: withArt(it), show: withArt(it), say: it.nl };
  }
  if (it.kind === "phrase") {
    if (box >= 2) return { type: "write", it, label: "Traduis en néerlandais", prompt: esc(it.fr), answers: [it.nl], show: it.nl, say: it.nl };
    return { type: "order", it, label: "Remets la phrase dans l'ordre", prompt: esc(it.fr), answer: it.nl, show: it.nl, say: it.nl };
  }
  if (it.kind === "trou") {
    const full = it.phrase.replace("___", it.reponse);
    return { type: "write", it, label: "Complète la phrase", prompt: esc(it.phrase).replace("___", "<u>&emsp;&emsp;</u>") + (it.indice ? `<span class="hint">${esc(it.indice)}</span>` : ""),
      answers: [it.reponse], show: full, say: full, explication: it.explication };
  }
  if (it.kind === "verbe") {
    const asks = [
      { label: "Imparfait (OVT) singulier", q: `ik / hij … ?`, answers: it.sg },
      { label: "Participe passé", q: `${auxWord(it.aux).split(" / ")[0]} … ?`, answers: [it.pp] }
    ];
    if (box >= 2) asks.push({ label: "Imparfait (OVT) pluriel", q: `wij / zij … ?`, answers: it.pl });
    if (box >= 3) asks.push({ label: "Traduis en néerlandais (infinitif)", q: null, answers: [it.inf] });
    const a = asks[Math.floor(Math.random() * asks.length)];
    const prompt = a.q ? `${esc(it.inf)}<span class="hint">${esc(it.fr)} · ${esc(a.q)}</span>` : esc(it.fr);
    return { type: "write", it, label: a.label, prompt, answers: a.answers, show: verbLine(it), say: `${it.inf}, ${it.sg[0]}, ${it.pp}` };
  }
  const fill = it.question.includes("___") ? it.question.replace("___", it.reponse) : it.reponse;
  return { type: "choice", it, label: "Choisis la bonne réponse", prompt: esc(it.question).replace("___", "<u>&emsp;&emsp;</u>"), options: shuffle(it.options), answer: it.reponse, show: fill, say: fill, explication: it.explication };
}

function check(q, value) {
  const v = norm(value);
  if (!v) return [false, ""];
  if (q.answers.some(a => norm(a) === v)) return [true, ""];
  if ((q.partial || []).some(a => norm(a) === v)) return ["almost", "Bijna! Il manque l'article."];
  if (q.answers.some(a => norm(a).length >= 4 && lev(norm(a), v) === 1)) return ["almost", "Bijna! Attention à l'orthographe."];
  return [false, ""];
}

// ═════════════════════════ Déroulement d'une séance ═════════════════════════
function runSession(queue, pool, again, back) {
  inSession = true;
  let i = 0, ok = 0, asked = 0, combo = 0, best = 0, xpGained = 0;
  const startTotal = todayH().total, startLvl = levelOf(state.xp).lvl;
  const retried = new Set(), mistakes = [];
  const top = () => `<div class="sess-top">
      <button class="x" id="quit" aria-label="Quitter la séance">${ICON.close}</button>
      <div class="progress"><div style="width:${(i / queue.length) * 100}%"></div></div>
      <span class="combo" id="combo">${combo >= 3 ? "×" + combo : ""}</span></div>`;
  const bindQuit = () => document.getElementById("quit").onclick = () => finish();
  const next = () => { i++; step(); };
  const addXp = n => { xpGained += n; state.xp += n; };
  const finish = () => done({ ok, asked, best, xpGained, mistakes, again, back, startTotal, startLvl });

  function step() {
    keyHandler = null;
    if (i >= queue.length) return finish();
    const { it, intro } = queue[i];
    if (intro) {
      showIntro(it, top(), () => { addXp(2); next(); });
      bindQuit();
      return;
    }
    showQuestion(makeQuestion(it, pool), top(), result => {
      asked++;
      if (result === true) {
        ok++; combo++; best = Math.max(best, combo);
        addXp(10 + (combo >= 5 ? 5 : 0));
        const c = document.getElementById("combo");
        if (c && combo >= 3) { c.textContent = "×" + combo; c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
      } else {
        combo = 0; addXp(result === "almost" ? 5 : 2);
        const c = document.getElementById("combo"); if (c) c.textContent = "";
        if (!mistakes.includes(it)) mistakes.push(it);
        if (!retried.has(it.key)) { retried.add(it.key); queue.push({ it }); }
      }
      grade(it, result);
      renderMe();
    }, next);
    bindQuit();
  }
  step();
}

function showIntro(it, top, onNext) {
  let body;
  if (it.kind === "verbe") {
    body = `<div class="prompt">${esc(it.inf)} ${speakBtn(it.inf)}</div><p class="sub-prompt">${esc(it.fr)}</p>
      <div class="verb-row"><span><small>OVT sing.</small>${esc(it.sg.join(" / "))}</span><span><small>OVT plur.</small>${esc(it.pl.join(" / "))}</span>
      <span><small>Participe</small>${esc(auxWord(it.aux))} ${esc(it.pp)}</span></div>`;
  } else {
    const nl = it.kind === "vocab" ? withArt(it) : it.nl;
    body = `<div class="prompt">${esc(nl)} ${speakBtn(nl)}</div><p class="sub-prompt">${esc(it.fr)}</p>
      ${it.ex ? `<p class="ex">« ${esc(it.ex)} » ${speakBtn(it.ex)}</p>` : ""}`;
  }
  $app.innerHTML = `${top}<div class="qcard"><div class="kind new">Nieuw · ${esc(it.lesson.titre)}</div>${body}
    <div class="row" style="justify-content:flex-end;margin-top:18px"><button class="cta" id="next">C'est noté</button></div></div>`;
  speak(it.kind === "verbe" ? `${it.inf}, ${it.sg[0]}, ${it.pp}` : it.nl);
  document.getElementById("next").onclick = onNext;
  document.getElementById("next").focus();
  keyHandler = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onNext(); } else if (e.key === "Escape") document.getElementById("quit")?.click(); };
}

function showQuestion(q, top, onAnswer, onNext) {
  let answered = false;
  $app.innerHTML = `${top}<div class="qcard">
      <div class="kind">${esc(q.label)}</div>
      <div class="prompt">${q.prompt}${q.sayFirst ? " " + speakBtn(q.say) : ""}</div>
      <div class="zone" id="zone"></div></div>
    <div class="fb" id="fb" aria-live="polite"></div>`;
  const zone = document.getElementById("zone");
  const finish = (result, msg = "") => {
    if (answered) return; answered = true;
    onAnswer(result);
    const fb = document.getElementById("fb");
    const cls = result === true ? "ok" : result === "almost" ? "almost" : "ko";
    const head = result === true ? ["Goed zo!", ICON.ok] : result === "almost" ? [msg, ICON.almost] : ["Pas tout à fait…", ICON.ko];
    fb.className = `fb show ${cls}`;
    fb.innerHTML = `<div class="fb-head">${head[1]}${esc(head[0])}</div>
      <div class="fb-ans">${esc(q.show)} ${q.say ? speakBtn(q.say) : ""}</div>
      ${q.explication ? `<div class="fb-expl">${esc(q.explication)}</div>` : ""}
      <div class="row"><button class="cta" id="next">Continuer</button></div>`;
    speak(q.say);
    const nx = document.getElementById("next");
    nx.onclick = onNext; nx.focus({ preventScroll: true });
    fb.scrollIntoView({ block: "nearest", behavior: "smooth" });
    keyHandler = e => { if (e.key === "Enter") { e.preventDefault(); onNext(); } else if (e.key === "Escape") document.getElementById("quit")?.click(); };
  };
  keyHandler = e => { if (e.key === "Escape") document.getElementById("quit")?.click(); };

  if (q.type === "write") {
    zone.innerHTML = `<input type="text" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…" aria-label="Ta réponse">
      <div class="row" style="justify-content:space-between;margin-top:12px"><button class="ghost" id="idk">Je ne sais pas</button><button class="cta" id="go">Vérifier</button></div>`;
    const inp = document.getElementById("inp"); inp.focus();
    const lock = () => ["inp", "go", "idk"].forEach(id => document.getElementById(id).disabled = true);
    const submit = () => {
      if (answered || !inp.value.trim()) return;
      const [res, msg] = check(q, inp.value);
      lock(); finish(res, msg);
    };
    inp.onkeydown = e => { if (e.key === "Enter" && !answered) { e.preventDefault(); e.stopPropagation(); submit(); } };
    document.getElementById("go").onclick = submit;
    document.getElementById("idk").onclick = () => { lock(); finish(false); };
  } else if (q.type === "choice") {
    if (q.sayFirst) speak(q.say);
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
  } else {
    const words = q.answer.split(" ");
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
      finish(norm([...built.children].map(b => b.textContent).join(" ")) === norm(q.answer));
    };
  }
}

function describe(it) {
  if (it.kind === "vocab") return `<b>${esc(withArt(it))}</b> — ${esc(it.fr)}`;
  if (it.kind === "phrase") return `<b>${esc(it.nl)}</b> — ${esc(it.fr)}`;
  if (it.kind === "verbe") return `<b>${esc(verbLine(it))}</b> — ${esc(it.fr)}`;
  if (it.kind === "trou") return `<b>${esc(it.phrase.replace("___", it.reponse))}</b>${it.explication ? ` <span class="muted">· ${esc(it.explication)}</span>` : ""}`;
  return `${esc(it.question)} → <b>${esc(it.reponse)}</b>${it.explication ? ` <span class="muted">· ${esc(it.explication)}</span>` : ""}`;
}

function done({ ok, asked, best, xpGained, mistakes, again, back, startTotal, startLvl }) {
  inSession = false; keyHandler = null;
  save("profil");
  const pct = asked ? Math.round(ok / asked * 100) : 0;
  const goalHit = startTotal < state.goal && todayH().total >= state.goal;
  const lvl = levelOf(state.xp).lvl, grew = stageOf(lvl) > stageOf(startLvl);
  const [title, sub] = !asked ? ["Tot straks!", "Séance interrompue avant la première question."]
    : pct >= 85 ? ["Proficiat!", `${ok} bonne(s) réponse(s) sur ${asked}. Bravo !`]
    : pct >= 60 ? ["Goed bezig!", `${ok} bonne(s) réponse(s) sur ${asked}. Bien joué !`]
    : ["Niet opgeven!", `${ok} bonne(s) réponse(s) sur ${asked}. On ne lâche rien !`];
  const backLabel = back === "kaart" ? "Retour à la carte" : `Retour : ${PLACES[back].nl}`;
  $app.innerHTML = `<div class="qcard done">
    ${mascot(asked ? "happy" : undefined)}
    ${goalHit ? `<span class="badge-goal">Objectif du jour atteint</span>` : ""}${lvl > startLvl ? `<span class="badge-goal">Niveau ${lvl} !</span>` : ""}
    <div class="big">${esc(title)}</div>
    <p class="muted">${esc(sub)}${grew ? ` <b>Je plantje is gegroeid!</b> Ta plante est devenue ${STAGE_NAMES[stageOf(lvl)]}.` : ""}</p>
    <div class="done-stats">
      <div><span class="num">+${xpGained}</span><span>XP gagnés</span></div>
      <div><span class="num">${pct}%</span><span>de réussite</span></div>
      <div><span class="num">×${best}</span><span>meilleure série</span></div>
    </div>
    ${mistakes.length ? `<h3>À retenir</h3><ul class="mistakes">${mistakes.slice(0, 8).map(m => `<li>${describe(m)}</li>`).join("")}</ul>
      ${mistakes.length > 8 ? `<details class="more"><summary>Voir les ${mistakes.length - 8} autres</summary><ul class="mistakes">${mistakes.slice(8).map(m => `<li>${describe(m)}</li>`).join("")}</ul></details>` : ""}` : ""}
    <div class="row" style="justify-content:center"><button class="cta" id="home">${esc(backLabel)}</button><button class="ghost" id="again">Encore une série</button></div></div>`;
  renderMe();
  window.scrollTo(0, 0);
  if (asked && (pct >= 60 || goalHit || grew)) confetti();
  document.getElementById("home").onclick = () => go(back);
  document.getElementById("again").onclick = again;
  document.getElementById("home").focus();
  keyHandler = e => { if (e.key === "Enter") { e.preventDefault(); go(back); } };
}

// ═════════════════════════ La carte (accueil) ═════════════════════════
function home() {
  const { due, fresh } = dailyPlan();
  const th = todayH(), n = due.length + fresh.length, night = isNight();
  const hour = new Date().getHours();
  const greet = hour < 5 ? "Nog wakker?" : hour < 12 ? "Goeiemorgen!" : hour < 14 ? "Goeiemiddag!" : hour < 18 ? "Goeienamiddag!" : "Goeienavond!";
  const left = Math.max(0, state.goal - th.total), goalDone = th.total >= state.goal;
  const R = 62, C = 2 * Math.PI * R, frac = Math.min(1, th.total / state.goal);
  const minutes = Math.max(2, Math.round((due.length + fresh.length * 2) * 0.25));
  const [say, sayFr] = goalDone ? ["Amai, je doel voor vandaag is gehaald! Proficiat!", "Waouh, objectif du jour atteint ! Bravo !"]
    : !n && !th.total ? ["Vandaag niets te herhalen. Kies een plek op de kaart!", "Rien à revoir aujourd'hui. Choisis un lieu sur la carte !"]
    : !th.total ? (night ? ["Rustig aan… we beginnen met een paar vraagjes.", "Tout doux… on commence par quelques questions."] : ["Allee, we beginnen eraan!", "Allez, on s'y met !"])
    : night ? [`Rustig aan… nog ${left} vraagjes.`, `Tout doux… encore ${left} questions.`]
    : [`Goed bezig! Nog ${left} vraagjes voor je doel van vandaag.`, `Bien joué ! Encore ${left} questions pour ton objectif du jour.`];
  const where = night && (hour >= 21 || hour < 5) ? ["Nog even oefenen voor het slapengaan?", "Un dernier petit entraînement avant de dormir ?"] : ["Waar gaan we vandaag naartoe?", "Où va-t-on aujourd'hui ?"];
  const lv = levelOf(state.xp);

  $app.innerHTML = `<div class="home">
    <section class="hero">
        <div class="ring" role="img" aria-label="${th.total} réponses sur ${state.goal} aujourd'hui">
          <svg viewBox="0 0 160 160"><defs><linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${night ? "#8fd1a3" : "#467d57"}"/><stop offset="1" stop-color="${night ? "#c4e8cd" : "#9ad3a6"}"/></linearGradient></defs>
          <circle class="track" cx="80" cy="80" r="${R}" fill="none" stroke-width="16"/>
          <circle class="val" cx="80" cy="80" r="${R}" fill="none" stroke="url(#ringgrad)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}"/></svg>
          <div class="ring-c"><span class="num">${th.total}<small style="font-size:16px">/${state.goal}</small></span><small>aujourd'hui</small></div>
        </div>
        <div>
          ${n ? `<h1>${greet}</h1>
            <p class="lead"><b>${due.length}</b> à revoir · <b>${fresh.length}</b> nouveauté${fresh.length > 1 ? "s" : ""} · environ ${minutes} min</p>
            <div class="row"><button class="cta" id="go-daily">Commencer la séance</button></div>`
          : `<h1>Alles gedaan!</h1>
            <p class="lead">La séance du jour est finie. Continue à ton rythme dans le village.</p>`}
        </div>
    </section>
    ${buddy(say, sayFr, goalDone ? "happy" : undefined)}
    <div class="quick">
        <button data-go="thuis"><span class="num">${streak()}</span><span>jour(s) d'affilée</span></button>
        <button data-go="thuis"><span class="num">${items(LESSONS.map(l => l.id)).filter(isMastered).length}</span><span>mots et règles maîtrisés</span></button>
        <button data-go="thuis"><span class="num">Niv. ${lv.lvl}</span><span>${STAGE_NAMES[stageOf(lv.lvl)]}</span></button>
    </div>
    <section class="map-card">
      <p class="map-title">${esc(where[0])}<small>${esc(where[1])}</small></p>
      ${mapSVG()}
    </section>
  </div>`;
  document.getElementById("go-daily")?.addEventListener("click", startDaily);
  $app.querySelectorAll(".quick [data-go]").forEach(b => b.onclick = () => go(b.dataset.go));
  bindMap();
  keyHandler = e => { if (e.key === "Enter" && n && e.target === document.body) { e.preventDefault(); startDaily(); } };
}

// ═════════════════════════ Les lieux ═════════════════════════
function placeView(id, body) {
  const P = PLACES[id], p = pal();
  $app.innerHTML = `<section class="place-head" style="--place:${P.bg[p.night ? 1 : 0]}">
      <button class="back" id="back">${ICON.back}Kaart</button>
      <h1>${esc(P.nl)} ${speakBtn(P.nl)}</h1>
      <p class="sub">${esc(P.fr)}</p>
      <svg class="scene" viewBox="-66 -84 132 88" aria-hidden="true"><rect x="-66" y="0" width="132" height="4" rx="2" fill="${p.road}"/>${DRAW[id](p)}</svg>
    </section>
    ${buddy(P.say[0], P.say[1])}
    ${body}`;
  document.getElementById("back").onclick = () => go("kaart");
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
      ? `<tr><td><b>${esc(v.inf)}</b> ${speakBtn(v.inf)}</td><td>${esc(v.sg.join("/"))} – ${esc(v.pl.join("/"))}</td><td>${esc(auxWord(v.aux))} ${esc(v.pp)}</td><td>${esc(v.fr)}</td><td>${mark(v)}</td></tr>`
      : `<tr><td>${v.article ? `<span class="art-${v.article}">${v.article}</span> ` : ""}${esc(v.nl)} ${speakBtn(v.nl)}</td><td>${esc(v.fr)}</td><td>${mark(v)}</td></tr>`).join("");
    return `<h3>${esc(l.titre)}</h3><div class="scroll"><table>${rows}</table></div>`;
  }).join("") || `<p class="muted">Aucun résultat.</p>`;
}
function practicePanel(id, pool, label, intro) {
  return `<section class="panel">${intro ? `<p style="margin-top:0">${intro}</p>` : ""}${countsLine(pool)}
    <div class="row"><button class="cta" id="practice" ${pool.length ? "" : "disabled"}>${label}</button></div>
    ${pool.length ? "" : `<p class="note">Coche au moins une leçon dans <a href="#thuis">Thuis</a>.</p>`}</section>`;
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
    `<details class="fiche"><summary>${esc(f.titre)} <span class="muted" style="font-weight:600;font-size:14px">· ${esc(l.titre)}</span></summary><div>${f.texte}</div></details>`).join("")).join("");
}

function markt() {
  const pool = poolFor.markt();
  placeView("markt", practicePanel("markt", pool, "S'entraîner · 15 mots") + lexPanel("Tous les mots", ["vocab"]));
  document.getElementById("practice").onclick = () => practice("markt");
  bindLex(["vocab"]);
}
function cafe() {
  const pool = poolFor.cafe();
  placeView("cafe", practicePanel("cafe", pool, "S'entraîner · 15 phrases") + lexPanel("Toutes les expressions", ["phrase"]));
  document.getElementById("practice").onclick = () => practice("cafe");
  bindLex(["phrase"]);
}
function bib() {
  const pool = poolFor.bib();
  const ls = LESSONS.filter(l => l.id !== PIEGES && l.id !== VERBES && (l.grammaire || []).length);
  placeView("bib", practicePanel("bib", pool, "S'entraîner · 15 exercices")
    + `<section><h2 class="sec">Fiches de grammaire</h2><p class="sec-sub">Des résumés courts, à relire avant de t'entraîner.</p>${fiches(ls)}</section>`);
  document.getElementById("practice").onclick = () => practice("bib");
}
function station() {
  const pool = poolFor.station();
  const vl = LESSONS.filter(l => l.id === VERBES);
  placeView("station", practicePanel("station", pool, "S'entraîner · 15 verbes")
    + `<section>${fiches(vl)}</section>` + lexPanel("Les verbes irréguliers", ["verbe"]));
  document.getElementById("practice").onclick = () => practice("station");
  bindLex(["verbe"]);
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
  const mistakes = [], startTotal = todayH().total, startLvl = levelOf(state.xp).lvl;
  const finish = () => done({ ok, asked: i, best, xpGained, mistakes, again: cards, back: "park", startTotal, startLvl });
  function show() {
    if (i >= deck.length) return finish();
    const it = deck[i], nlFirst = Math.random() < 0.5;
    const nl = it.kind === "vocab" ? withArt(it) : it.kind === "verbe" ? it.inf : it.nl;
    const backNl = it.kind === "verbe" ? verbLine(it) : nl;
    const front = nlFirst ? nl : it.fr, backTxt = nlFirst ? it.fr : backNl;
    $app.innerHTML = `<div class="sess-top"><button class="x" id="quit" aria-label="Quitter">${ICON.close}</button>
      <div class="progress"><div style="width:${(i / deck.length) * 100}%"></div></div><span class="combo">${combo >= 3 ? "×" + combo : ""}</span></div>
      <div class="qcard flash" id="flash" tabindex="0">
        <div class="kind">${nlFirst ? "Néerlandais → français" : "Français → néerlandais"}</div>
        <div class="prompt">${esc(front)} ${nlFirst ? speakBtn(nl) : ""}</div>
        <div class="back-side" id="back-side"><p class="reveal">Touche la carte ou appuie sur Espace pour la retourner</p></div>
      </div>
      <div class="row" id="grade" style="justify-content:center;margin-top:14px;visibility:hidden">
        <button class="ghost" id="ko">Je ne savais pas <kbd>1</kbd></button><button class="cta" id="ok">Je savais <kbd>2</kbd></button></div>`;
    document.getElementById("quit").onclick = finish;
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
      if (good) { ok++; combo++; best = Math.max(best, combo); xpGained += 6; state.xp += 6; }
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
function thuis() {
  const all = items(LESSONS.map(l => l.id));
  const last7 = state.history.filter(h => Date.now() - new Date(h.date + "T12:00").getTime() < 7 * DAY);
  const tot7 = last7.reduce((s, h) => s + h.total, 0), ok7 = last7.reduce((s, h) => s + h.ok, 0);
  const lv = levelOf(state.xp);
  const heat = Array.from({ length: 28 }, (_, k) => {
    const key = dayKey(Date.now() - (27 - k) * DAY), h = state.history.find(h => h.date === key);
    const t = h ? h.total : 0, lvl = !t ? 0 : t < 10 ? 1 : t < state.goal ? 2 : 3;
    return `<i class="l${lvl}${k === 27 ? " today" : ""}" title="${key} : ${t} réponse(s)"></i>`;
  }).join("");
  placeView("thuis", `
    <section class="stats">
      <div class="stat"><span class="num">${streak()}</span><span>jour(s) d'affilée</span></div>
      <div class="stat"><span class="num">${all.filter(isMastered).length}</span><span>maîtrisés sur ${all.length}</span></div>
      <div class="stat"><span class="num">${tot7 ? Math.round(ok7 / tot7 * 100) + "%" : "—"}</span><span>réussite sur 7 jours</span></div>
      <div class="stat"><span class="num">Niv. ${lv.lvl}</span><span>${lv.into} / ${lv.need} XP</span><div class="lvl-bar"><i style="width:${lv.into / lv.need * 100}%"></i></div></div>
    </section>
    <section class="panel">
      <h2 class="sec">Ta plante</h2>
      <p class="sec-sub" style="margin:0">C'est ${STAGE_NAMES[stageOf(lv.lvl)]}. Elle grandit aux niveaux 3, 6 et 10, et devient une tulipe.</p>
    </section>
    <section>
      <h2 class="sec">Les 4 dernières semaines</h2>
      <div class="heat">${heat}</div>
      <div class="heat-legend"><span>il y a 4 semaines</span><span>aujourd'hui</span></div>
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
          <span class="tile-foot">${s}/${its.length} vus · ${m} maîtrisés</span></label>`;
      }).join("")}</div></section>`;
    }).join("")}
    <section class="panel settings">
      <h2 class="sec">Réglages</h2>
      <p class="row"><label for="npd">Nouveautés par jour</label>
        <select id="npd">${[10, 20, 30, 50].map(v => `<option ${v === state.newPerDay ? "selected" : ""}>${v}</option>`).join("")}</select></p>
      <p class="row"><label for="goal">Objectif quotidien</label>
        <select id="goal">${[15, 30, 50, 80].map(v => `<option value="${v}" ${v === state.goal ? "selected" : ""}>${v} réponses</option>`).join("")}</select></p>
      <p class="row"><label for="mode">Jour ou nuit</label>
        <select id="mode"><option value="auto" ${state.mode === "auto" ? "selected" : ""}>Automatique (comme ton appareil)</option>
          <option value="light" ${state.mode === "light" ? "selected" : ""}>Toujours le jour</option>
          <option value="dark" ${state.mode === "dark" ? "selected" : ""}>Toujours la nuit</option></select></p>
      <p class="row"><label for="voice">Voix</label><select id="voice"></select>
        <select id="rate" aria-label="Vitesse de la voix"><option value="1" ${(state.rate || 1) === 1 ? "selected" : ""}>Vitesse normale</option>
          <option value="0.85" ${state.rate === 0.85 ? "selected" : ""}>Un peu plus lente</option></select>
        <button class="ghost" id="voice-test">${ICON.speak} Écouter</button></p>
      <details><summary class="note">Une voix plus naturelle ?</summary>
        <p class="note">La voix vient de ton appareil. Une voix belge de meilleure qualité est gratuite, à télécharger une seule fois&nbsp;:<br>
        <b>iPhone / iPad</b>&nbsp;: Réglages → Accessibilité → Contenu énoncé → Voix → Néerlandais → Ellen (Belgique), version Premium ou améliorée.<br>
        <b>Mac</b>&nbsp;: Réglages Système → Accessibilité → Lire et énoncer (ou Contenu énoncé) → menu Voix système → Gérer les voix… → Néerlandais → Belgique → Ellen Premium. Garde ta voix système telle quelle.<br>
        <b>Android</b>&nbsp;: Paramètres → Accessibilité → Synthèse vocale → moteur Google → Installer des données vocales → Néerlandais (Belgique).<br>
        <b>Windows</b>&nbsp;: ouvre l'app dans <b>Edge</b>, qui a des voix belges naturelles (Dena, Arnaud) sans rien installer.<br>
        Ensuite, ferme et rouvre l'app&nbsp;: elle prend toute seule la meilleure voix belge, et tu peux changer ici.</p></details>
      <p>${syncHTML()}</p>
      <p class="note">Chacun a sa propre progression : rien de ce que tu fais n'est visible par les autres.</p>
      <div id="install-slot"></div>
      <details><summary class="note">Sauvegarde manuelle</summary>
        <p class="note">Copie ta progression pour la garder ou la transférer sur un autre appareil, puis colle-la ici pour la restaurer.</p>
        <div class="row"><button class="ghost" id="copy">Copier ma progression</button><button class="ghost" id="restore">Restaurer</button><span class="note" id="bk-msg"></span></div>
        <textarea id="bk" placeholder="Colle ici une sauvegarde…" aria-label="Sauvegarde"></textarea>
      </details>
    </section>`);
  $app.querySelectorAll("[data-lesson]").forEach(cb => cb.onchange = () => {
    state.selected = [...$app.querySelectorAll("[data-lesson]:checked")].map(c => c.dataset.lesson);
    save("profil"); thuis();
  });
  document.getElementById("npd").onchange = e => { state.newPerDay = +e.target.value; save("profil"); };
  document.getElementById("goal").onchange = e => { state.goal = +e.target.value; save("profil"); };
  document.getElementById("mode").onchange = e => { state.mode = e.target.value; save("profil"); modeChanged(); };
  fillVoiceSelect();
  document.getElementById("voice").onchange = e => { state.voice = e.target.value; nlVoice = voiceList.find(v => v.voiceURI === state.voice) || nlVoice; save(); speak("Goeiemorgen! Zin in een tas koffie?"); };
  document.getElementById("rate").onchange = e => { state.rate = +e.target.value; save(); speak("Goeiemorgen! Zin in een tas koffie?"); };
  document.getElementById("voice-test").onclick = () => speak("Goeiemorgen! Zin in een tas koffie?");
  const msg = t => document.getElementById("bk-msg").textContent = t;
  document.getElementById("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(state)); msg("Copié !"); }
    catch { document.getElementById("bk").value = JSON.stringify(state); msg("Copie le texte ci-dessous."); }
  };
  document.getElementById("restore").onclick = () => {
    try {
      const d = JSON.parse(document.getElementById("bk").value);
      if (!d || typeof d.srs !== "object") throw 0;
      Object.assign(state, d); addNewLessons();
      save("profil", ...new Set(Object.keys(state.srs).map(k => "srs-" + lessonOfKey(k))));
      msg("Progression restaurée."); applyMode(); render();
    } catch { msg("Ce texte n'est pas une sauvegarde valide."); }
  };
  offerInstall();
}

// ═════════════════════════ Installation comme app ═════════════════════════
const desktopReady = inClaude ? window.claude.use("desktop").catch(() => null) : Promise.resolve(null);
desktopReady.then(d => { if (d?.app?.dock) d.app.dock.setIcon(drawIcon()).catch(() => {}); });
const isSite = !inClaude && !!document.querySelector('link[rel="manifest"]');
const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
if (isSite) {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  try { navigator.storage?.persist?.().catch(() => {}); } catch {}
}
function installHelp() {
  if (standalone) return `<p class="note">Tu utilises l'app installée : elle marche aussi sans connexion.</p>`;
  const computer = inClaude
    ? "ouvre cette page dans l'app Claude de bureau (Mac ou Windows) : un bouton « Installer » apparaît ici, et le menu de la page propose aussi « Install as app »."
    : "dans Chrome ou Edge, clique sur l'icône d'installation dans la barre d'adresse ; dans Safari sur Mac, menu Fichier → « Ajouter au Dock ».";
  return `<p class="note"><b>L'avoir comme une app :</b> sur iPhone, ouvre la page dans Safari → bouton Partager → « Sur l'écran d'accueil » (sur Android, menu ⋮ → « Ajouter à l'écran d'accueil »). Sur ordinateur, ${computer}${isSite ? " Une fois installée, elle marche même sans connexion, et ta progression y est mieux protégée." : ""}</p>`;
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
  s.innerHTML = `<p class="row"><button class="ghost" id="inst">${open ? "Ouvrir l'app Oefenhoek" : "Installer comme app sur l'ordinateur"}</button><span class="note" id="inst-msg"></span></p>`;
  document.getElementById("inst").onclick = () => {
    desktop.install[open ? "open" : "request"]().then(r => {
      if (r === "installed") document.getElementById("inst-msg").textContent = "C'est installé : retrouve Oefenhoek dans tes applications.";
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

// ═════════════════════════ Démarrage ═════════════════════════
go(location.hash.slice(1) || "kaart", false);
connect();
}

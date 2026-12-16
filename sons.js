"use strict";
// ═════════════════════════ Sons ═════════════════════════
// Les sons enregistrés viennent de Kenney (kenney.nl), sous licence CC0 (domaine public) :
//   « Interface Sounds » : sons/bonne-reponse.wav (confirmation_001) et sons/tasse.wav (glass_001) ;
//   « Impact Sounds » : sons/examen-erreur.wav (impactPunch_heavy_000), sons/examen-coeur-1.wav et -2.wav (impactSoft_heavy_000 et _001) ;
//   « Music Jingles » : sons/examen-derniere.wav (jingles_HIT15). Convertis en WAV mono 22 kHz.
// Tous les autres sont fabriqués ici avec Web Audio : rien à télécharger, ça marche hors connexion.
// Sur iPhone, l'audio ne démarre qu'après un premier toucher ; en mode « ambient », il se mêle à la musique
// qui joue déjà et se tait quand le téléphone est en mode silencieux.
window.SFX = (() => {
  const BASE = new URL(".", document.currentScript?.src || location.href);
  const FILES = { ok: "sons/bonne-reponse.wav", tasse: "sons/tasse.wav", exErr: "sons/examen-erreur.wav", coeur1: "sons/examen-coeur-1.wav", coeur2: "sons/examen-coeur-2.wav", exLast: "sons/examen-derniere.wav" };
  const buf = {};
  let ctx = null, out = null, on = true, noiseBuf = null, pause = Promise.resolve();

  function ready() {
    if (!on) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch {}
      try { ctx = new AC(); } catch { return null; }
      out = ctx.createGain(); out.gain.value = 0.7; out.connect(ctx.destination);
      for (const [k, f] of Object.entries(FILES))
        fetch(new URL(f, BASE)).then(r => r.arrayBuffer())
          .then(b => new Promise((res, rej) => ctx.decodeAudioData(b, res, rej)))
          .then(d => { buf[k] = d; }).catch(() => {});
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
    return ctx;
  }
  // L'audio se débloque au premier toucher ou à la première touche du clavier
  for (const ev of ["click", "touchend", "keydown"]) addEventListener(ev, () => { ready(); }, { capture: true, passive: true });

  // ── Briques ──
  const now = () => ctx.currentTime + 0.01;
  function env(g, t, vol, a, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  function tone(f, at, d, { type = "sine", vol = 0.2, a = 0.005, to = 0, glide = 0 } = {}) {
    const t = now() + at, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (to) o.frequency.exponentialRampToValueAtTime(to, t + (glide || d));
    env(g, t, vol, a, d);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + a + d + 0.05);
  }
  // Cloche : une fondamentale et deux partiels inharmoniques qui s'éteignent plus vite
  function bell(f, at, d, vol) {
    tone(f, at, d, { vol });
    tone(f * 2.76, at, d * 0.45, { vol: vol * 0.3 });
    tone(f * 5.4, at, d * 0.2, { vol: vol * 0.12 });
  }
  // Petit xylophone en bois
  function mallet(f, at, vol) {
    tone(f, at, 0.35, { vol, type: "triangle" });
    tone(f * 4, at, 0.06, { vol: vol * 0.25 });
  }
  function noise(at, d, { vol = 0.05, freq = 3000, q = 1, a = 0.02 } = {}) {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
      const ch = noiseBuf.getChannelData(0);
      for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    }
    const t = now() + at, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; fl.type = "bandpass"; fl.frequency.value = freq; fl.Q.value = q;
    env(g, t, vol, a, d);
    s.connect(fl); fl.connect(g); g.connect(out); s.start(t); s.stop(t + a + d + 0.05);
  }
  function sample(k, at = 0, { vol = 1, rate = 1 } = {}) {
    if (!buf[k]) return false;
    const t = now() + at, s = ctx.createBufferSource(), g = ctx.createGain();
    s.buffer = buf[k]; s.playbackRate.value = rate; g.gain.value = vol;
    s.connect(g); g.connect(out); s.start(t);
    return true;
  }
  // Une goutte d'eau : une note qui monte très vite et s'éteint aussitôt
  const ploc = (at = 0, vol = 0.22) => tone(480, at, 0.1, { vol, a: 0.003, to: 1350, glide: 0.05 });
  // Un sifflet d'arbitre : une note aiguë qui roule, avec un peu de souffle
  function whistle(at, d, vol) {
    const t = now() + at, o = ctx.createOscillator(), lfo = ctx.createOscillator(), depth = ctx.createGain(), g = ctx.createGain();
    o.frequency.value = 2900; lfo.frequency.value = 32; depth.gain.value = 150;
    lfo.connect(depth); depth.connect(o.frequency);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.setValueAtTime(vol, t + d - 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(out); o.start(t); lfo.start(t); o.stop(t + d + 0.05); lfo.stop(t + d + 0.05);
    noise(at, d * 0.8, { vol: vol * 0.3, freq: 2900, q: 5 });
  }
  const chirp = (at, f1, f2, d, vol) => tone(f1, at, d, { vol, a: 0.004, to: f2, glide: d * 0.8 });
  // ── Pour l'examen (choisis le 15 décembre sur la page d'écoute) ──
  // Un cuivre : deux dents de scie un peu désaccordées, filtrées, le filtre s'ouvre à l'attaque
  function brass(f, at, d, { vol = 0.12, to = 0, vib = 0 } = {}) {
    const t = now() + at, fl = ctx.createBiquadFilter(), g = ctx.createGain();
    fl.type = "lowpass"; fl.Q.value = 2;
    fl.frequency.setValueAtTime(f * 1.2, t); fl.frequency.exponentialRampToValueAtTime(f * 6, t + 0.06); fl.frequency.exponentialRampToValueAtTime(f * 3, t + Math.min(d, 0.4));
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.04);
    g.gain.setValueAtTime(vol, t + Math.max(0.05, d - 0.12)); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    fl.connect(g); g.connect(out);
    for (const det of [-7, 6]) {
      const o = ctx.createOscillator(); o.type = "sawtooth"; o.detune.value = det; o.frequency.setValueAtTime(f, t);
      if (to) o.frequency.exponentialRampToValueAtTime(to, t + d * 0.9);
      if (vib) { const l = ctx.createOscillator(), dg = ctx.createGain(); l.frequency.value = 5.5; dg.gain.value = vib; l.connect(dg); dg.connect(o.frequency); l.start(t + d * 0.35); l.stop(t + d + 0.05); }
      o.connect(fl); o.start(t); o.stop(t + d + 0.05);
    }
  }
  // Une timbale : une note grave qui tombe, avec un peu de bruit ; un roulement : des petits coups de bruit qui montent
  function drum(at, { f = 95, vol = 0.5, d = 0.5 } = {}) { tone(f, at, d, { vol, a: 0.004, to: f * 0.55, glide: d * 0.7 }); noise(at, 0.08, { vol: vol * 0.25, freq: 900, q: 0.8, a: 0.002 }); }
  function roll(at, d, vol = 0.09) { const n = Math.round(d / 0.045); for (let i = 0; i < n; i++) noise(at + i * 0.045, 0.05, { vol: vol * (0.35 + 0.65 * i / n), freq: 2400, q: 0.9, a: 0.002 }); }
  // La « voix » de Moeke : une dent de scie qui passe par deux formants (une voyelle), avec une courbe de hauteur
  function voice(at, pts, vowel, vol) {
    const F = { o: [450, 800], a: [750, 1200], e: [400, 2000], u: [320, 800], m: [250, 900] }[vowel];
    const t = now() + at, o = ctx.createOscillator(), g = ctx.createGain(), mix = ctx.createGain(), end = pts[pts.length - 1][0];
    o.type = "sawtooth";
    pts.forEach(([dt, f], i) => i ? o.frequency.linearRampToValueAtTime(f, t + dt) : o.frequency.setValueAtTime(f, t + dt));
    const l = ctx.createOscillator(), dg = ctx.createGain(); l.frequency.value = 6; dg.gain.value = 6; l.connect(dg); dg.connect(o.frequency);
    F.forEach((ff, i) => { const b = ctx.createBiquadFilter(), bg = ctx.createGain(); b.type = "bandpass"; b.frequency.value = ff; b.Q.value = 7; bg.gain.value = i ? 0.5 : 1; o.connect(b); b.connect(bg); bg.connect(mix); });
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03);
    g.gain.setValueAtTime(vol, t + end - 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + end);
    mix.connect(g); g.connect(out); o.start(t); l.start(t); o.stop(t + end + 0.05); l.stop(t + end + 0.05);
  }
  const semi = n => 2 ** (n / 12);
  // ── Le « blabla » de Moeke dans son histoire (version A, choisie le 16 décembre) ──
  // Des syllabes de sa voix (une dent de scie filtrée par deux formants), autant que la bulle est longue.
  // Une question monte à la fin, une exclamation est plus enjouée ; le même texte donne toujours le même blabla.
  // Un nouveau blabla coupe le précédent (on a changé de page avant la fin).
  let talkNodes = [];
  const talkStop = () => { talkNodes.forEach(n => { try { n.stop(); } catch {} }); talkNodes = []; };
  function syl(t, f0, f1, d, vowel, vol) {
    const F = { o: [450, 800], a: [750, 1200], e: [420, 1900], u: [330, 850], i: [300, 2200] }[vowel];
    const o = ctx.createOscillator(), g = ctx.createGain(), mix = ctx.createGain();
    talkNodes.push(o);
    o.type = "sawtooth"; o.frequency.setValueAtTime(f0, t); o.frequency.linearRampToValueAtTime(f1, t + d);
    F.forEach((ff, i) => { const b = ctx.createBiquadFilter(), bg = ctx.createGain(); b.type = "bandpass"; b.frequency.value = ff; b.Q.value = 6; bg.gain.value = i ? 0.45 : 1; o.connect(b); b.connect(bg); bg.connect(mix); });
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.setValueAtTime(vol, t + d * 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    mix.connect(g); g.connect(out); o.start(t); o.stop(t + d + 0.03);
  }
  // Rend le blabla d'un texte et renvoie sa durée (en secondes)
  function blabla(text) {
    talkStop();
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const r = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
    const end = text.trim().slice(-1), n = Math.max(3, Math.min(8, Math.round(text.length / 9)));
    const VOW = ["a", "e", "o", "u", "a", "i", "o"], STEPS = [0, 2, 4, 5, 7, 4, 2], base = 255, vol = 0.45;
    const t0 = now() + 0.02;
    let t = t0, pitch = 0;
    for (let k = 0; k < n; k++) {
      pitch = Math.max(-3, Math.min(7, pitch + STEPS[Math.floor(r() * STEPS.length)] * (r() < .5 ? -1 : 1) * .5));
      const f = base * 2 ** ((pitch + (end === "!" ? 2 : 0)) / 12), last = k === n - 1, d = 0.12 * (last ? 1.7 : 0.85 + r() * 0.4);
      const f1 = last ? f * (end === "?" ? 1.35 : end === "!" ? 0.85 : 0.8) : f * (r() < .5 ? 1.04 : .97);
      syl(t, f, f1, d, VOW[Math.floor(r() * VOW.length)], vol);
      t += d + 0.035 + (r() < .18 ? 0.07 : 0);   // de temps en temps une petite pause, comme entre deux mots
    }
    return t - t0;
  }

  // ── Les sons de l'app ──
  const S = {
    // Bonne réponse : quand tu enchaînes, le son monte d'un demi-ton à chaque fois (jusqu'à 5)
    ok(run = 0) {
      const up = Math.min(Math.max(run - 2, 0), 5);
      if (!sample("ok", 0, { vol: 0.5, rate: semi(up) })) [392, 587.3, 784].forEach((f, i) => tone(f * semi(up), i * 0.06, 0.16, { vol: 0.12 }));
    },
    almost() { if (!sample("ok", 0, { vol: 0.28, rate: semi(-2) })) tone(523.3, 0, 0.2, { vol: 0.1 }); },
    // Erreur : deux notes graves et feutrées qui descendent, pas un buzzer
    ko() { tone(311.1, 0, 0.14, { type: "triangle", vol: 0.2 }); tone(233.1, 0.11, 0.26, { type: "triangle", vol: 0.18 }); },
    // Plante arrosée : quatre notes de xylophone, puis deux gouttes
    water() { [523.3, 659.3, 784, 1046.5].forEach((f, i) => mallet(f, i * 0.1, 0.16)); ploc(0.5); ploc(0.66, 0.12); },
    // Fleur, bouton ou examen réussi : la même chose avec des étincelles en plus
    bloom() { S.water(); [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, 0.85 + i * 0.07, 0.3, { vol: 0.04 })); },
    // Les lieux du village (plus discrets)
    markt() { bell(1318.5, 0, 0.55, 0.11); bell(1318.5, 0.17, 0.45, 0.07); },
    cafe() { if (sample("tasse", 0, { vol: 0.32 })) sample("tasse", 0.13, { vol: 0.18, rate: 1.07 }); else { bell(1900, 0, 0.2, 0.05); bell(2030, 0.13, 0.18, 0.035); } },
    station() { [523.3, 659.3, 880].forEach((f, i) => bell(f, i * 0.22, 1.1, 0.07)); },
    park() { chirp(0, 2600, 4200, 0.07, 0.06); chirp(0.11, 2700, 4400, 0.07, 0.06); chirp(0.26, 4000, 2900, 0.14, 0.05); },
    sporthal() { whistle(0, 0.3, 0.045); },
    watertoren() { ploc(0, 0.18); ploc(0.18, 0.11); },
    thuis() { bell(659.3, 0, 0.9, 0.09); bell(523.3, 0.35, 1.2, 0.09); },
    bib() { noise(0, 0.4, { vol: 0.03, freq: 3800, q: 0.7, a: 0.1 }); },
    // L'examen du watertoren : le début (roulement, « ta-da-daaa », le « Hmm ! » de Moeke juf), une erreur (coup sourd, « Oh-oh ! »),
    // la dernière chance (battements de cœur), la dernière question (petit jingle), la fin (fanfare et « Hoera ! », ou trombone pour rire)
    examStart() {
      roll(0, 1.1); drum(1.12, { vol: 0.5 });
      brass(392, 1.15, 0.16); brass(392, 1.33, 0.12); brass(523.3, 1.48, 0.75, { vol: 0.13, vib: 4 }); brass(659.3, 1.48, 0.75, { vol: 0.07 });
      voice(2.35, [[0, 210], [0.12, 230], [0.42, 175]], "m", 0.42);
    },
    examKo() {
      if (!sample("exErr", 0, { vol: 0.9 })) drum(0, { f: 70, vol: 0.55, d: 0.6 });
      tone(233.1, 0.05, 0.18, { type: "triangle", vol: 0.14 }); tone(174.6, 0.19, 0.34, { type: "triangle", vol: 0.12 });
      voice(0.6, [[0, 330], [0.18, 340]], "o", 0.34); voice(0.86, [[0, 260], [0.32, 215]], "o", 0.34);
    },
    examLast() {
      for (const at of [0, 0.85]) {
        if (!sample("coeur1", at, { vol: 0.9 })) drum(at, { f: 58, vol: 0.45, d: 0.22 });
        if (!sample("coeur2", at + 0.24, { vol: 0.6 })) drum(at + 0.2, { f: 52, vol: 0.32, d: 0.26 });
      }
    },
    examFinal() { if (!sample("exLast", 0, { vol: 0.8 })) { roll(0, 0.9, 0.05); brass(261.6, 0, 1.0, { vol: 0.08, to: 392 }); } },
    examWin() {
      drum(0, { vol: 0.45 });
      [[392, 0, 0.13], [392, 0.15, 0.13], [392, 0.3, 0.13], [523.3, 0.46, 0.3], [392, 0.78, 0.14], [523.3, 0.95, 0.95]].forEach(([f, at, d], i, a) => brass(f, at, d, { vol: 0.12, vib: i === a.length - 1 ? 5 : 0 }));
      brass(659.3, 0.95, 0.95, { vol: 0.07 }); brass(784, 0.95, 0.95, { vol: 0.05 }); drum(0.95, { vol: 0.5 });
      [1568, 2093, 2637, 3136].forEach((f, i) => tone(f, 1.25 + i * 0.07, 0.3, { vol: 0.04 }));
      voice(2.1, [[0, 300], [0.12, 330]], "u", 0.3); voice(2.25, [[0, 380], [0.5, 520], [0.62, 480]], "e", 0.3); voice(2.7, [[0, 520], [0.3, 470]], "a", 0.28);
    },
    // Moeke juf (choisis le 16 décembre sur la maquette) : le « Hmm ? » soupçonneux de la fenêtre de départ, son ricanement
    // si l'on recule, et ses réactions aux bonnes réponses, après le ding (0,33 s), qui vont avec sa phrase
    examDoubt() { voice(0, [[0, 200], [0.18, 188], [0.5, 268]], "m", 0.42); },
    examHaha() { voice(0, [[0, 340], [0.13, 310]], "a", 0.34); voice(0.2, [[0, 320], [0.2, 255]], "a", 0.34); },
    jufHmhm() { voice(0.33, [[0, 205], [0.16, 192]], "m", 0.44); voice(0.57, [[0, 218], [0.34, 172]], "m", 0.44); },
    jufMwoah() { voice(0.33, [[0, 185], [0.1, 200]], "m", 0.4); voice(0.42, [[0, 200], [0.18, 248], [0.42, 214], [0.58, 186]], "o", 0.36); voice(0.88, [[0, 200], [0.28, 170]], "a", 0.3); },
    jufHmpf() { voice(0.33, [[0, 245], [0.15, 168]], "m", 0.46); noise(0.47, 0.12, { vol: 0.14, freq: 1700, q: 0.7, a: 0.004 }); },
    examFail() {
      [[0, 0], [0.4, -1], [0.8, -2]].forEach(([at, n]) => brass(233.1 * semi(n), at, 0.36, { vol: 0.11 }));
      brass(233.1 * semi(-3), 1.2, 1.3, { vol: 0.11, vib: 9, to: 233.1 * semi(-4) });
    },
    // La fête du jour de cours : un petit air de marimba à 120 battements par minute, comme les pas de danse des plantes
    // (choisi le 16 décembre sur la maquette : version A)
    feest() {
      const b = 0.25, mar = (f, at, d, vol) => { tone(f, at, d, { vol }); tone(f * 4, at, 0.06, { vol: vol * 0.35 }); tone(f * 10, at, 0.02, { vol: vol * 0.15 }); };
      const N = { C3: 130.8, F3: 174.6, G3: 196, A3: 220, C5: 523.3, D5: 587.3, E5: 659.3, F5: 698.5, G5: 784, A5: 880, C6: 1046.5, E6: 1318.5, G6: 1568 };
      [["C5", 0], ["E5", 1], ["G5", 2], ["C6", 3], ["A5", 4], ["G5", 5], ["E5", 6], ["G5", 7], ["F5", 8], ["A5", 9], ["G5", 10], ["E5", 11], ["D5", 12], ["G5", 13], ["C6", 14]]
        .forEach(([n, i]) => mar(N[n], i * b, i === 14 ? 1.2 : 0.4, i === 14 ? 0.26 : 0.2));
      [["C3", 0], ["G3", 2], ["A3", 4], ["G3", 6], ["F3", 8], ["G3", 10], ["G3", 12], ["C3", 14]].forEach(([n, i]) => mar(N[n], i * b, 0.5, 0.2));
      [0, 4, 8, 12].forEach(i => tone(2600, i * b + 0.02, 0.05, { vol: 0.05, type: "triangle" }));   // un petit « tchik » sur les temps
      [N.E6, N.G6, N.C6 * 2].forEach((f, i) => tone(f, 14 * b + 0.12 + i * 0.07, 0.35, { vol: 0.05 }));   // les étincelles de la fin
    },
    // Pour le bouton « Écouter » des réglages
    demo() { S.ok(); setTimeout(() => ctx && S.ko(), 550); setTimeout(() => ctx && S.water(), 1250); },
  };

  return {
    get on() { return on; },
    // Coupés : l'audio se met en pause ; réactivés : il reprend une fois la pause bien faite
    set on(v) {
      on = !!v;
      if (!ctx) return;
      if (on) pause.then(() => ctx.resume()).catch(() => {});
      else if (ctx.state === "running") pause = ctx.suspend().catch(() => {});
    },
    // Le blabla de Moeke : renvoie sa durée, ou 0 s'il ne peut pas jouer maintenant (sons coupés,
    // ou l'iPhone attend encore un premier toucher : on ne le garde pas pour plus tard)
    talk(text) {
      if (!ready() || ctx.state !== "running") return 0;
      try { return blabla(String(text || "")); } catch { return 0; }
    },
    talkStop() { if (ctx) talkStop(); },
    // Joue un son ; renvoie true s'il a pu être joué (sons activés et audio disponible)
    play(name, ...args) {
      if (!S[name] || !ready()) return false;
      try { S[name](...args); } catch { return false; }
      return true;
    },
    names: Object.keys(S),
    // Pour vérifier que tout est prêt : état de l'audio et sons enregistrés chargés
    get status() { return { audio: ctx ? ctx.state : "pas encore", charges: Object.keys(buf) }; },
  };
})();

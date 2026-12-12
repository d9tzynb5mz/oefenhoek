"use strict";
// ═════════════════════════ Sons ═════════════════════════
// Deux sons enregistrés viennent du pack « Interface Sounds » de Kenney (kenney.nl), sous licence CC0 (domaine public) :
//   sons/bonne-reponse.wav (confirmation_001) et sons/tasse.wav (glass_001).
// Tous les autres sont fabriqués ici avec Web Audio : rien à télécharger, ça marche hors connexion.
// Sur iPhone, l'audio ne démarre qu'après un premier toucher ; en mode « ambient », il se mêle à la musique
// qui joue déjà et se tait quand le téléphone est en mode silencieux.
window.SFX = (() => {
  const BASE = new URL(".", document.currentScript?.src || location.href);
  const FILES = { ok: "sons/bonne-reponse.wav", tasse: "sons/tasse.wav" };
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
  const semi = n => 2 ** (n / 12);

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

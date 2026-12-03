#!/usr/bin/env node
/* ==========================================================
   Génère la musique d'ambiance du portfolio : assets/audio/vice-city-night-drive.wav

   Boucle synthwave ORIGINALE composée par script (synthèse additive/soustractive
   en JavaScript pur, sans dépendance, sans échantillon tiers) :
   aucun droit d'auteur externe, aucune attribution requise.
   Licence de la boucle générée : CC0 (domaine public).

   Usage :  node tools/generate-ambience.js [chemin/de/sortie.wav]

   Structure (16 mesures, 104 BPM, la mineur : Am – F – C – G) :
     mesures  1–4   nappes + basse
     mesures  5–8   + arpège (écho en croche pointée)
     mesures  9–12  + batterie douce (kick pompe les nappes)
     mesures 13–16  + kick 4/4, hi-hats en doubles croches, arpège plus riche
   La fin « replie » sa queue d'écho sur le début : la boucle est sans coupure.
   ========================================================== */

const fs = require("fs");
const path = require("path");

const OUT = process.argv[2] || path.join(__dirname, "..", "assets", "audio", "vice-city-night-drive.wav");

const SR = 22050;                 // fréquence d'échantillonnage (léger, son « rétro »)
const BPM = 104;
const SPB = (60 / BPM) * SR;      // échantillons par temps
const BARS = 16;
const N = Math.round(BARS * 4 * SPB);
const TAIL = SR * 3;              // queue d'écho repliée sur le début
const L = new Float32Array(N + TAIL);
const R = new Float32Array(N + TAIL);

/* ---------- Outils de synthèse ---------- */
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
let seed = 20260101;
const noise = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2147483648 - 1; };

// Dent de scie à bande limitée (PolyBLEP) : évite le repliement de spectre
const polyblep = (t, dt) => {
  if (t < dt) { t /= dt; return t + t - t * t - 1; }
  if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
  return 0;
};
const saw = (ph, dt) => 2 * ph - 1 - polyblep(ph, dt);

// Filtre passe-bas biquad (RBJ)
class LPF {
  constructor(fc = 1000, q = 0.7) { this.x1 = this.x2 = this.y1 = this.y2 = 0; this.set(fc, q); }
  set(fc, q) {
    fc = Math.min(fc, SR * 0.45);
    const w = (2 * Math.PI * fc) / SR, c = Math.cos(w), a = Math.sin(w) / (2 * q), a0 = 1 + a;
    this.b0 = (1 - c) / 2 / a0; this.b1 = (1 - c) / a0; this.b2 = this.b0;
    this.a1 = (-2 * c) / a0; this.a2 = (1 - a) / a0;
  }
  p(x) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
}
const pan = (p) => [Math.cos(((p + 1) * Math.PI) / 4), Math.sin(((p + 1) * Math.PI) / 4)];

/* ---------- Partition ---------- */
const CHORDS = [
  { root: 45, pad: [57, 60, 64], arp: [69, 72, 76, 81] },   // Am
  { root: 41, pad: [53, 57, 60], arp: [65, 69, 72, 77] },   // F
  { root: 48, pad: [55, 60, 64], arp: [67, 72, 76, 79] },   // C
  { root: 43, pad: [55, 59, 62], arp: [67, 71, 74, 79] },   // G
];
const round = (bar) => Math.floor(bar / 4);                  // 0..3 : palier d'intensité
const barStart = (bar) => Math.round(bar * 4 * SPB);

/* ---------- Pompage (sidechain) déclenché par la grosse caisse ---------- */
const duck = new Float32Array(N + TAIL).fill(1);
const kickTimes = [];
for (let b = 0; b < BARS; b++) {
  const r = round(b);
  if (r < 2) continue;
  for (const beat of r === 2 ? [0, 2] : [0, 1, 2, 3]) kickTimes.push((b * 4 + beat) * SPB);
}
for (const t0 of kickTimes) {
  const s = Math.round(t0), len = Math.round(0.3 * SR);
  for (let k = 0; k < len && s + k < duck.length; k++) {
    duck[s + k] = Math.min(duck[s + k], 1 - 0.5 * Math.exp(-k / (0.09 * SR)));
  }
}

/* ---------- Nappes (3 notes × 2 dents de scie désaccordées par canal) ---------- */
for (let b = 0; b < BARS; b++) {
  const chord = CHORDS[b % 4];
  const s0 = barStart(b), barLen = Math.round(4 * SPB), len = barLen + Math.round(0.8 * SR);
  for (const midi of chord.pad) {
    const f = mtof(midi);
    const voices = [
      { ch: L, d: [1 - 0.004, 1 + 0.002] },
      { ch: R, d: [1 + 0.004, 1 - 0.002] },
    ];
    for (const v of voices) {
      const lp = new LPF(1000, 0.8);
      const ph = [0, 0.37];
      for (let i = 0; i < len; i++) {
        const t = i / SR;
        const a = Math.min(1, t / 0.45);
        const rel = i > barLen ? Math.max(0, 1 - (i - barLen) / (0.8 * SR)) : 1;
        let x = 0;
        for (let k = 0; k < 2; k++) {
          const dt = (f * v.d[k]) / SR;
          ph[k] = (ph[k] + dt) % 1;
          x += saw(ph[k], dt);
        }
        const idx = s0 + i;
        if (idx >= v.ch.length) break;
        v.ch[idx] += lp.p(x) * 0.042 * a * rel * duck[idx];
      }
    }
  }
}

/* ---------- Basse (croches ; octave sur les 3e et 7e) ---------- */
for (let b = 0; b < BARS; b++) {
  const chord = CHORDS[b % 4];
  for (let s = 0; s < 8; s++) {
    const t0 = Math.round((b * 4 + s * 0.5) * SPB);
    const f = mtof(chord.root + (s === 2 || s === 6 ? 12 : 0));
    const dur = Math.round(0.5 * SPB * 0.9), len = dur + Math.round(0.03 * SR);
    const lp = new LPF(800, 1.4);
    let ph = 0, phs = 0;
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      if (i % 16 === 0) lp.set(350 + 1600 * Math.exp(-t / 0.08), 1.4);
      const dt = f / SR;
      ph = (ph + dt) % 1; phs = (phs + dt) % 1;
      const gate = i > dur ? Math.max(0, 1 - (i - dur) / (0.03 * SR)) : 1;
      const env = Math.min(1, t / 0.004) * Math.exp(-t / 0.22) * gate;
      const x = (lp.p(saw(ph, dt)) * 0.75 + Math.sin(2 * Math.PI * phs) * 0.5) * env * 0.26;
      const idx = t0 + i;
      if (idx >= L.length) break;
      L[idx] += x; R[idx] += x;
    }
  }
}

/* ---------- Arpège (doubles croches) vers un bus à écho ping-pong ---------- */
const AL = new Float32Array(N + TAIL), AR = new Float32Array(N + TAIL);
const PATTERN = [0, 1, 2, 3, 2, 1, 0, 1, 2, 3, 2, 1, 0, 2, 1, 3];
for (let b = 0; b < BARS; b++) {
  const r = round(b);
  if (r < 1) continue;
  const chord = CHORDS[b % 4];
  for (let i = 0; i < 16; i++) {
    const t0 = Math.round((b * 4 + i * 0.25) * SPB);
    const midi = chord.arp[PATTERN[i]] + (r === 3 && i % 8 >= 4 ? -12 : 0);
    const f = mtof(midi);
    const dur = Math.round(0.25 * SPB * 0.9), len = dur + Math.round(0.03 * SR);
    const [gl, gr] = pan(i % 2 ? 0.35 : -0.35);
    const lp = new LPF(2000, 2.2);
    let ph = 0;
    for (let k = 0; k < len; k++) {
      const t = k / SR;
      if (k % 16 === 0) lp.set(900 + 3200 * Math.exp(-t / 0.09), 2.2);
      const dt = f / SR;
      ph = (ph + dt) % 1;
      const gate = k > dur ? Math.max(0, 1 - (k - dur) / (0.03 * SR)) : 1;
      const env = Math.min(1, t / 0.002) * Math.exp(-t / 0.16) * gate;
      const x = lp.p(saw(ph, dt)) * env * 0.12;
      const idx = t0 + k;
      if (idx >= AL.length) break;
      AL[idx] += x * gl * duck[idx]; AR[idx] += x * gr * duck[idx];
    }
  }
}
// Écho en croche pointée (3 doubles croches), croisé G/D
{
  const dly = Math.round(0.75 * SPB), fb = 0.42;
  const yl = new Float32Array(AL.length), yr = new Float32Array(AR.length);
  for (let i = 0; i < AL.length; i++) {
    yl[i] = AL[i] + (i >= dly ? fb * yr[i - dly] : 0);
    yr[i] = AR[i] + (i >= dly ? fb * yl[i - dly] : 0);
    L[i] += yl[i]; R[i] += yr[i];
  }
}

/* ---------- Batterie douce ---------- */
function kick(t0) {
  const s = Math.round(t0), len = Math.round(0.35 * SR);
  let ph = 0;
  for (let i = 0; i < len && s + i < L.length; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (45 + 95 * Math.exp(-t / 0.035))) / SR;
    const x = Math.sin(ph) * Math.exp(-t / 0.12) * 0.8 + (i < 40 ? noise() * 0.15 * (1 - i / 40) : 0);
    L[s + i] += x; R[s + i] += x;
  }
}
function snare(t0) {
  const s = Math.round(t0), len = Math.round(0.35 * SR);
  let prev = 0;
  for (let i = 0; i < len && s + i < L.length; i++) {
    const t = i / SR;
    const n = noise(), hp = n - prev; prev = n;
    const x = hp * 0.22 * Math.exp(-t / 0.07) + hp * 0.06 * Math.exp(-t / 0.2) +
              Math.sin(2 * Math.PI * 185 * t) * 0.22 * Math.exp(-t / 0.05);
    L[s + i] += x * 0.95; R[s + i] += x * 1.05;
  }
}
function hat(t0, gain, side) {
  const s = Math.round(t0), len = Math.round(0.08 * SR);
  let prev = 0;
  const [gl, gr] = pan(side);
  for (let i = 0; i < len && s + i < L.length; i++) {
    const t = i / SR;
    const n = noise(), hp = n - prev; prev = n;
    const x = hp * gain * Math.exp(-t / 0.028);
    L[s + i] += x * gl; R[s + i] += x * gr;
  }
}
for (let b = 0; b < BARS; b++) {
  const r = round(b);
  if (r < 2) continue;
  for (const beat of r === 2 ? [0, 2] : [0, 1, 2, 3]) kick((b * 4 + beat) * SPB);
  for (const beat of [1, 3]) snare((b * 4 + beat) * SPB);
  if (r === 2) for (let e = 0; e < 8; e++) hat((b * 4 + e * 0.5) * SPB, 0.07, e % 2 ? 0.3 : -0.3);
  else for (let e = 0; e < 16; e++) hat((b * 4 + e * 0.25) * SPB, e % 2 ? 0.035 : 0.06, e % 4 < 2 ? -0.3 : 0.3);
}

/* ---------- Boucle sans coupure : on replie la queue sur le début ---------- */
for (let i = 0; i < TAIL; i++) { L[i] += L[N + i]; R[i] += R[N + i]; }

/* ---------- Écrêtage doux, normalisation, écriture WAV 16 bits stéréo ---------- */
let peak = 0;
for (let i = 0; i < N; i++) {
  L[i] = Math.tanh(L[i] * 1.3); R[i] = Math.tanh(R[i] * 1.3);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const gain = 0.85 / peak;
const data = Buffer.alloc(N * 4);
let sumSq = 0;
for (let i = 0; i < N; i++) {
  const l = L[i] * gain, r = R[i] * gain;
  sumSq += l * l + r * r;
  data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(l * 32767))), i * 4);
  data.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(r * 32767))), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write("RIFF", 0); header.writeUInt32LE(36 + data.length, 4); header.write("WAVE", 8);
header.write("fmt ", 12); header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22); header.writeUInt32LE(SR, 24); header.writeUInt32LE(SR * 4, 28);
header.writeUInt16LE(4, 32); header.writeUInt16LE(16, 34);
header.write("data", 36); header.writeUInt32LE(data.length, 40);

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, Buffer.concat([header, data]));

const seam = Math.abs(L[0] * gain - L[N - 1] * gain);
console.log(`écrit : ${OUT}`);
console.log(`durée : ${(N / SR).toFixed(1)} s | taille : ${((44 + data.length) / 1024 / 1024).toFixed(2)} Mo | ${SR} Hz stéréo 16 bits`);
console.log(`crête : ${(0.85).toFixed(2)} | RMS : ${Math.sqrt(sumSq / (2 * N)).toFixed(3)} | écart à la jonction de boucle : ${seam.toFixed(4)}`);

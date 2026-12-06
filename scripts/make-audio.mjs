// Membuat musik latar dan efek suara dari nol (tanpa aset berlisensi).
// Jalankan: node scripts/make-audio.mjs
import fs from "node:fs";
import path from "node:path";

const SR = 48000;
const OUT = path.join(process.cwd(), "public", "audio");
fs.mkdirSync(OUT, { recursive: true });

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const tau = (t, k) => Math.exp(-t / k);

function writeWav(name, samples) {
  const n = samples.length;
  const buf = Buffer.alloc(44 + n * 2);
  buf.write("RIFF", 0);
  buf.writeUInt32LE(36 + n * 2, 4);
  buf.write("WAVEfmt ", 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write("data", 36);
  buf.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const raw = Number.isFinite(samples[i]) ? samples[i] : 0;
    const v = clamp(Math.round(raw * 32767), -32768, 32767);
    buf.writeInt16LE(v, 44 + i * 2);
  }
  const file = path.join(OUT, name);
  fs.writeFileSync(file, buf);
  console.log(`${name} ${(n / SR).toFixed(2)}s ${(buf.length / 1024).toFixed(0)}KB`);
}

function normalize(samples, peak = 0.86) {
  let max = 0;
  for (const s of samples) max = Math.max(max, Math.abs(s));
  if (max === 0) return samples;
  const k = peak / max;
  return samples.map((s) => s * k);
}

// --- osilator dasar -------------------------------------------------------
const sine = (phase) => Math.sin(2 * Math.PI * phase);
const saw = (phase) => 2 * (phase - Math.floor(phase + 0.5));

// filter lowpass satu kutub, dipakai untuk melembutkan saw
function lowpass(samples, cutoff) {
  const a = 1 - Math.exp((-2 * Math.PI * cutoff) / SR);
  let y = 0;
  return samples.map((x) => {
    y += a * (x - y);
    return y;
  });
}

// biquad bandpass RBJ; koefisien diperbarui tiap 32 sampel agar bisa disapu
function bandpass(samples, freqAt, q = 1.1) {
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let a1 = 0;
  let a2 = 0;
  const out = new Array(samples.length);
  for (let i = 0; i < samples.length; i++) {
    if (i % 32 === 0) {
      const f = clamp(freqAt(i / SR), 30, SR / 6);
      const w = (2 * Math.PI * f) / SR;
      const c = Math.cos(w);
      const s = Math.sin(w);
      const alpha = s / (2 * q);
      const a0 = 1 + alpha;
      b0 = alpha / a0;
      b1 = 0;
      b2 = -alpha / a0;
      a1 = (-2 * c) / a0;
      a2 = (1 - alpha) / a0;
    }
    const x = samples[i];
    const y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x;
    y2 = y1;
    y1 = y;
    out[i] = y;
  }
  return out;
}

// --- musik latar 45 detik -------------------------------------------------
// 92 BPM, progresi Am - F - C - G, pad lembut + bass pulse + kick + hat.
function buildBed(duration = 45) {
  const bpm = 92;
  const beat = 60 / bpm;
  const bar = beat * 4;
  const total = Math.floor(duration * SR);
  const mix = new Float32Array(total);

  // frekuensi nada (A2 = 110)
  const note = (semi) => 110 * Math.pow(2, semi / 12);
  const chords = [
    { root: 0, notes: [0, 3, 7, 10] }, // Am7
    { root: -4, notes: [-4, 5, 0, 7] }, // Fmaj7 (dari A)
    { root: 3, notes: [15, 19, 22, 24] }, // Cmaj7 (satu oktaf ke atas)
    { root: -2, notes: [17, 21, 24, 26] }, // G6
  ];

  const bars = Math.ceil(duration / bar);
  const pad = new Float32Array(total);
  for (let b = 0; b < bars; b++) {
    const ch = chords[b % chords.length];
    const start = Math.floor(b * bar * SR);
    const len = Math.min(Math.floor(bar * 1.12 * SR), total - start);
    for (let i = 0; i < len; i++) {
      const t = i / SR;
      const attack = clamp(t / 0.42, 0, 1);
      const release = clamp((len / SR - t) / 0.55, 0, 1);
      const env = attack * release;
      let v = 0;
      ch.notes.forEach((semi, idx) => {
        const f = note(semi + 12) * (1 + (idx - 1.5) * 0.0012);
        v += saw((f * t) % 1) * 0.33 + sine(f * 2 * t) * 0.08;
      });
      pad[start + i] += v * env * 0.16;
    }
  }
  const warm = lowpass(Array.from(pad), 900);
  for (let i = 0; i < total; i++) mix[i] += warm[i];

  // bass: pulse di ketukan 1 dan 3 tiap bar
  for (let b = 0; b < bars; b++) {
    const ch = chords[b % chords.length];
    for (const offset of [0, 2]) {
      const start = Math.floor((b * bar + offset * beat) * SR);
      const len = Math.floor(beat * 0.95 * SR);
      for (let i = 0; i < len && start + i < total; i++) {
        const t = i / SR;
        const env = Math.min(1, t / 0.01) * tau(t, 0.34);
        const f = note(ch.root - 12);
        mix[start + i] += sine(f * t) * env * 0.24;
        mix[start + i] += sine(f * 2 * t) * env * 0.05;
      }
    }
  }

  // kick lembut di ketukan 1 dan 3, hat di offbeat
  for (let b = 0; b < bars; b++) {
    for (const offset of [0, 2]) {
      const start = Math.floor((b * bar + offset * beat) * SR);
      const len = Math.floor(0.22 * SR);
      for (let i = 0; i < len && start + i < total; i++) {
        const t = i / SR;
        const env = tau(t, 0.075);
        const f = 58 - 18 * Math.min(1, t / 0.16);
        mix[start + i] += sine(f * t) * env * 0.33;
      }
    }
    for (let k = 0; k < 4; k++) {
      const start = Math.floor((b * bar + (k + 0.5) * beat) * SR);
      const len = Math.floor(0.035 * SR);
      for (let i = 0; i < len && start + i < total; i++) {
        const env = tau(i / SR, 0.008);
        mix[start + i] += (Math.random() * 2 - 1) * env * 0.035;
      }
    }
  }

  // ducking ringan tiap kick supaya pulse terasa
  for (let i = 0; i < total; i++) {
    const phase = (i / SR) % (beat * 2);
    const duck = 1 - 0.18 * tau(phase, 0.12);
    mix[i] *= duck;
  }

  // fade masuk dan keluar
  const fadeIn = Math.floor(0.8 * SR);
  const fadeOut = Math.floor(1.6 * SR);
  for (let i = 0; i < total; i++) {
    if (i < fadeIn) mix[i] *= i / fadeIn;
    if (i > total - fadeOut) mix[i] *= (total - i) / fadeOut;
  }

  return normalize(Array.from(mix), 0.72);
}

// --- efek suara -----------------------------------------------------------
function whoosh(duration = 0.55) {
  const n = Math.floor(duration * SR);
  const noise = Array.from({ length: n }, () => Math.random() * 2 - 1);
  const band = bandpass(noise, (t) => 320 * Math.pow(9, t / duration), 1.4);
  const out = band.map((v, i) => {
    const t = i / SR;
    const env = Math.sin((Math.PI * t) / duration) ** 1.6;
    return v * env;
  });
  return normalize(out, 0.75);
}

function stamp(duration = 0.3) {
  const n = Math.floor(duration * SR);
  const out = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const thump = sine((92 - 40 * Math.min(1, t / 0.2)) * t) * tau(t, 0.06);
    const click = (Math.random() * 2 - 1) * tau(t, 0.012) * 0.5;
    out[i] = thump * 0.9 + click;
  }
  return normalize(lowpass(out, 1800), 0.8);
}

function tick(duration = 0.05) {
  const n = Math.floor(duration * SR);
  const out = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    out[i] = sine(1750 * t) * tau(t, 0.006) * 0.7;
  }
  return normalize(out, 0.55);
}

function riser(duration = 1.5) {
  const n = Math.floor(duration * SR);
  const noise = Array.from({ length: n }, () => Math.random() * 2 - 1);
  const air = bandpass(noise, (t) => 500 * Math.pow(6, t / duration), 0.9);
  const out = air.map((v, i) => {
    const t = i / SR;
    const env = Math.pow(t / duration, 1.7);
    const tone = sine((160 + 620 * (t / duration)) * t) * 0.18;
    return (v * 0.8 + tone) * env;
  });
  return normalize(out, 0.7);
}

writeWav("bed.wav", buildBed(45));
writeWav("whoosh.wav", whoosh());
writeWav("stamp.wav", stamp());
writeWav("tick.wav", tick());
writeWav("riser.wav", riser());

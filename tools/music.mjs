// Zero-dependency procedural fairytale soundtrack generator (48 kHz stereo WAV)
// with per-scene moods ('fairy', 'ocean', 'tense', 'sad', 'adventure', 'gentle')
// and smooth automatic ducking around spoken lines.
import { writeFileSync } from 'node:fs';

const SR = 48000;
const TWO_PI = Math.PI * 2;
const hz = (midi) => 440 * Math.pow(2, (midi - 69) / 12);

const PRESETS = {
  fairy: {
    bpm: 92,
    chords: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], // C Am F G
    melody: [[76, null, 74], [72, null, 67], [69, 72, 74], [72, null, null], [76, null, 79], [77, 76, 74], [72, 74, 71], [72, null, null]],
    voice: 'bell',
    gain: 0.42,
  },
  ocean: {
    bpm: 84,
    chords: [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], // Am F C G
    melody: [[72, null, 76], [74, null, 72], [69, null, 72], [71, null, null], [76, null, 79], [76, 74, 72], [74, null, 71], [69, null, null]],
    voice: 'harp',
    gain: 0.44,
  },
  tense: {
    bpm: 112,
    chords: [[50, 53, 57], [46, 50, 53], [49, 52, 55], [50, 53, 57]], // Dm Bb C#dim Dm
    melody: [[62, null, 65], [64, null, 61], [62, 65, 69], [68, null, null]],
    voice: 'dark',
    gain: 0.46,
  },
  sad: {
    bpm: 72,
    chords: [[57, 60, 64], [52, 55, 59], [53, 57, 60], [52, 56, 59]], // Am Em F E
    melody: [[72, null, 71], [69, null, null], [69, null, 67], [64, null, null]],
    voice: 'harp',
    gain: 0.38,
  },
  adventure: {
    bpm: 108,
    chords: [[62, 65, 69], [58, 62, 65], [60, 64, 67], [57, 61, 64]], // Dm Bb C A
    melody: [[74, 77, 81], [79, null, 77], [76, 79, 76], [74, null, null], [81, 79, 77], [76, null, 74], [72, 74, 76], [74, null, null]],
    voice: 'harp',
    gain: 0.40,
  },
  gentle: {
    bpm: 78,
    chords: [[60, 64, 67], [52, 55, 59], [53, 57, 60], [55, 59, 62]], // C Em F G
    melody: [[72, null, null], [74, null, 72], [69, null, null], [71, null, 67]],
    voice: 'bell',
    gain: 0.36,
  },
};

function addNote(L, R, startSec, durSec, freq, amp, kind, pan = 0) {
  const startIdx = Math.max(0, Math.floor(startSec * SR));
  const len = Math.min(L.length - startIdx, Math.floor(durSec * SR));
  if (len <= 0) return;
  const gL = Math.cos(((pan + 1) * Math.PI) / 4);
  const gR = Math.sin(((pan + 1) * Math.PI) / 4);
  const w1 = TWO_PI * freq;
  const w2 = TWO_PI * freq * 2;
  const w3 = TWO_PI * freq * (kind === 'bell' ? 3.01 : 3.0);

  for (let i = 0; i < len; i++) {
    const t = i / SR;
    let s = 0;
    if (kind === 'pad') {
      const fade = 0.65;
      const env = Math.min(1, t / fade) * Math.min(1, (durSec - t) / fade);
      s = amp * env * (Math.sin(w1 * t) + 0.22 * Math.sin(w2 * t) + 0.08 * Math.sin(w3 * t));
    } else if (kind === 'dark') {
      // Low dramatic cello-like pulse + slight detune
      const att = Math.min(1, t * 45);
      const env = att * Math.exp(-t * 1.45);
      s = amp * env * (Math.sin(w1 * t) + 0.5 * Math.sin(w2 * t) * Math.exp(-t * 2.0) + 0.25 * Math.sin(w1 * 1.004 * t));
    } else if (kind === 'bell') {
      const att = Math.min(1, t * 400);
      const env = att * Math.exp(-t * 3.1);
      s = amp * env * (Math.sin(w1 * t) + 0.28 * Math.sin(w2 * t) * Math.exp(-t * 4.5) + 0.08 * Math.sin(w3 * t) * Math.exp(-t * 8));
    } else {
      // warm plucked harp
      const att = Math.min(1, t * 280);
      const env = att * Math.exp(-t * 2.1);
      s = amp * env * (Math.sin(w1 * t) + 0.4 * Math.sin(w2 * t) * Math.exp(-t * 2.8) + 0.16 * Math.sin(w3 * t) * Math.exp(-t * 5.5));
    }
    L[startIdx + i] += s * gL;
    R[startIdx + i] += s * gR;
  }
}

function renderSegment(L, R, t0, t1, moodName) {
  const preset = PRESETS[String(moodName || 'fairy').toLowerCase()] || PRESETS.fairy;
  const beat = 60 / preset.bpm;
  const bar = 3 * beat;
  let k = 0;
  for (let t = t0; t < t1 - 0.35; t += bar) {
    const chord = preset.chords[k % preset.chords.length];
    const barDur = Math.min(bar + 0.45, t1 - t);
    const padAmp = preset.voice === 'dark' ? 0.075 : 0.055;
    addNote(L, R, t, barDur, hz(chord[0] - 12), padAmp, 'pad', 0);
    for (let i = 0; i < chord.length; i++) {
      const pan = (i - 1) * 0.28;
      const arpVoice = preset.voice === 'dark' ? 'dark' : 'harp';
      addNote(L, R, t + i * beat, Math.min(1.8, t1 - (t + i * beat)), hz(chord[i]), 0.062, arpVoice, pan);
    }
    const melBar = preset.melody[k % preset.melody.length];
    for (let i = 0; i < melBar.length; i++) {
      if (melBar[i] != null && t + i * beat < t1 - 0.2) {
        addNote(L, R, t + i * beat, Math.min(2.2, t1 - (t + i * beat)), hz(melBar[i]), 0.082, preset.voice, (i % 2 === 0 ? -0.18 : 0.18));
      }
    }
    k += 1;
  }
}

export function generateSoundtrackWav(outPath, totalSec, speechSpans = [], defaultMood = 'fairy', sceneSegments = null) {
  const totalSamples = Math.max(SR, Math.ceil(totalSec * SR));
  const L = new Float32Array(totalSamples);
  const R = new Float32Array(totalSamples);

  const segments = Array.isArray(sceneSegments) && sceneSegments.length
    ? sceneSegments
    : [{ start: 0.15, end: totalSec - 0.3, mood: defaultMood }];

  for (const seg of segments) {
    if (String(seg.mood || defaultMood).toLowerCase() === 'none') continue;
    renderSegment(L, R, seg.start, seg.end, seg.mood || defaultMood);
  }

  // Smooth ducking envelope (0.24 during speech, 0.78 during pauses) + fade-in/out
  const blockSize = 480; // 10ms resolution
  const nBlocks = Math.ceil(totalSamples / blockSize);
  const env = new Float32Array(nBlocks);
  let curGain = 0.78;
  const masterGain = (PRESETS[String(defaultMood || 'fairy').toLowerCase()] || PRESETS.fairy).gain;
  for (let b = 0; b < nBlocks; b++) {
    const sec = (b * blockSize) / SR;
    let speaking = false;
    for (let j = 0; j < speechSpans.length; j++) {
      if (sec >= speechSpans[j][0] && sec <= speechSpans[j][1]) {
        speaking = true;
        break;
      }
    }
    const target = speaking ? 0.24 : 0.78;
    const alpha = speaking ? 0.14 : 0.05;
    curGain += (target - curGain) * alpha;
    const fadeIn = Math.min(1, sec / 1.2);
    const fadeOut = Math.min(1, Math.max(0, (totalSec - sec) / 2.2));
    env[b] = curGain * fadeIn * fadeOut * masterGain;
  }

  // Write 16-bit PCM stereo 48kHz WAV
  const dataBytes = totalSamples * 4;
  const buf = Buffer.alloc(44 + dataBytes);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + dataBytes, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(2, 22);
  buf.writeUInt32LE(SR, 24);
  buf.writeUInt32LE(SR * 4, 28);
  buf.writeUInt16LE(4, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(dataBytes, 40);

  let off = 44;
  for (let i = 0; i < totalSamples; i++) {
    const g = env[Math.min(nBlocks - 1, (i / blockSize) | 0)];
    const sL = Math.max(-1, Math.min(1, L[i] * g));
    const sR = Math.max(-1, Math.min(1, R[i] * g));
    buf.writeInt16LE((sL * 32767) | 0, off);
    buf.writeInt16LE((sR * 32767) | 0, off + 2);
    off += 4;
  }
  writeFileSync(outPath, buf);
}

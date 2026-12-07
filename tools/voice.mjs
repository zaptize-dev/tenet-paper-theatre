// Synthesizes a film's narration and dialogue using TeneT's local Gradium Phonon TTS (`gen-tts`, CPU-only)
// and mixes every line onto one synced track:
//   node tools/voice.mjs <film id>   ->  out/<id>-voice.wav  and  universe/films/<id>.voice.json
// Captions are read by `film.voices.narrator` (default: "Kauã"); character `say` lines use `film.voices[who]`.
// Each voice entry can be a string ("Manuela-Lu") or an object ({ voice: "Manuela-Lu", temperature: 0.3 }).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const argv = process.argv.slice(2);
const projIdx = argv.indexOf('--project');
const projectDir = projIdx !== -1 ? path.resolve(argv[projIdx + 1]) : (process.env.PAPER_PROJECT_DIR ? path.resolve(process.env.PAPER_PROJECT_DIR) : null);
const pos = projIdx !== -1 ? argv.filter((_, i) => i !== projIdx && i !== projIdx + 1) : argv;
const id = pos[0];
if (!id) {
  console.error('usage: node tools/voice.mjs <film id> [--project <dir>]');
  process.exit(1);
}

const GEN_TTS = process.env.TENET_TTS_BIN || path.join(os.homedir(), '.local', 'bin', 'gen-tts');
if (!existsSync(GEN_TTS)) {
  console.error(`gen-tts not found at ${GEN_TTS}. Run scripts/install-tts.sh in TeneT first.`);
  process.exit(1);
}

const filmFile = projectDir
  ? (existsSync(path.join(projectDir, `${id}.mjs`)) ? path.join(projectDir, `${id}.mjs`) : path.join(projectDir, 'films', `${id}.mjs`))
  : path.resolve(`universe/films/${id}.mjs`);
const { film } = await import(pathToFileURL(filmFile).href);

function resolveVoiceSpec(raw, fallbackVoice = 'Kauã') {
  if (!raw) return { voice: fallbackVoice };
  if (typeof raw === 'string') return { voice: raw };
  return {
    voice: raw.voice || fallbackVoice,
    ...(raw.temperature != null ? { temperature: raw.temperature } : {}),
    ...(raw.seed != null ? { seed: raw.seed } : {}),
  };
}

const NARRATOR = resolveVoiceSpec(film.voices?.narrator, 'Kauã');
const LANG = film.lang || 'pt';

const tmp = path.join(os.tmpdir(), `tenet-paper-voice-${id}-${process.pid}`);
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });

const lines = [];
let start = 0;
film.scenes.forEach((scene, si) => {
  for (const b of scene.beats ?? []) {
    const text = b.caption ?? b.say;
    if (!text) continue;
    const v = b.say ? resolveVoiceSpec(film.voices?.[b.who], NARRATOR.voice) : NARRATOR;
    lines.push({
      scene: si,
      t: b.t,
      at: start + b.t + 0.12,
      text: String(text).replace(/[“”"]/g, '').trim(),
      voice: v.voice,
      temperature: v.temperature,
      seed: v.seed,
    });
  }
  start += scene.duration;
});

if (!lines.length) {
  console.log(`No spoken lines in ${id}; skipping voice track.`);
  rmSync(tmp, { recursive: true, force: true });
  process.exit(0);
}

lines.sort((a, b) => a.at - b.at);

// Generate all lines in a single gen-tts --batch call (loads Phonon model once)
const batchInput = lines
  .map((l, i) => {
    const rawWav = path.resolve(tmp, `${i}_raw.wav`);
    l.rawFile = rawWav;
    const item = { text: l.text, out: rawWav, voice: l.voice };
    if (l.temperature != null) item.temperature = l.temperature;
    if (l.seed != null) item.seed = l.seed;
    return JSON.stringify(item);
  })
  .join('\n') + '\n';

execFileSync(GEN_TTS, ['--lang', LANG, '--batch', '-'], {
  input: batchInput,
  stdio: ['pipe', 'inherit', 'inherit'],
});

// Resample to 48kHz stereo and measure exact duration via ffprobe
lines.forEach((l, i) => {
  const wav = `${tmp}/${i}.wav`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', l.rawFile, '-ar', '48000', '-ac', '2', wav]);
  const durStr = execFileSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    wav,
  ]).toString().trim();
  l.dur = Number(durStr) || 1.0;
  l.file = wav;
});

let shiftedCount = 0;
for (let i = 1; i < lines.length; i++) {
  const minAt = lines[i - 1].at + lines[i - 1].dur + 0.25;
  if (lines[i].at < minAt) {
    lines[i].at = minAt;
    shiftedCount += 1;
  }
}
if (shiftedCount > 0) {
  console.log(`auto-spaced ${shiftedCount} overlapping line(s) with 0.25s gap (no manual re-run needed)`);
}

const last = lines[lines.length - 1];
const totalDur = Math.max(start, Math.ceil((last.at + last.dur + 0.3) * 10) / 10);

const args = ['-v', 'error', '-y'];
lines.forEach((l) => args.push('-i', l.file));
const filter =
  lines.map((l, i) => `[${i}]adelay=${Math.round(l.at * 1000)}:all=1[a${i}]`).join(';') +
  ';' +
  lines.map((_, i) => `[a${i}]`).join('') +
  `amix=inputs=${lines.length}:normalize=0,apad=whole_dur=${totalDur}[out]`;

const outWav = projectDir ? path.join(projectDir, `${id}-voice.wav`) : path.resolve(`out/${id}-voice.wav`);
const outVoiceJson = projectDir ? path.join(projectDir, `${id}.voice.json`) : path.resolve(`universe/films/${id}.voice.json`);
mkdirSync(path.dirname(outWav), { recursive: true });
mkdirSync(path.dirname(outVoiceJson), { recursive: true });
execFileSync('ffmpeg', [...args, '-filter_complex', filter, '-map', '[out]', '-t', String(totalDur), outWav]);

writeFileSync(
  outVoiceJson,
  JSON.stringify(
    lines.map(({ scene, t, dur, text }) => ({ scene, t, dur: Math.round(dur * 100) / 100, text })),
    null,
    1,
  ),
);
rmSync(tmp, { recursive: true, force: true });
console.log(`${lines.length} lines (${LANG}), ${totalDur} s -> ${outWav}`);

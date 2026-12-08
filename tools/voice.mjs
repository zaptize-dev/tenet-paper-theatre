// Synthesizes a film's narration and dialogue using TeneT's local Gradium Phonon TTS (`gen-tts`, CPU-only)
// and computes a 100% synced timeline for BOTH audio and subtitles (extending scene durations when needed):
//   node tools/voice.mjs <film id> [--project <dir>]
// Outputs: <id>-voice.wav and <id>.voice.json (with exact sceneDurations + beat start/duration).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { generateSoundtrackWav } from './music.mjs';

const argv = process.argv.slice(2);
const projIdx = argv.indexOf('--project');
const projectDir = projIdx !== -1 ? path.resolve(argv[projIdx + 1]) : (process.env.PAPER_PROJECT_DIR ? path.resolve(process.env.PAPER_PROJECT_DIR) : null);
const pos = argv.filter((a, i) => a !== '--no-music' && (projIdx === -1 || (i !== projIdx && i !== projIdx + 1)));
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

function inferCharacterVoice(who, actor, fallbackVoice = 'Clarice') {
  const key = `${who || ''} ${actor || ''}`.toLowerCase();
  // Mature / dark / authoritative female characters (witches, queens, grandmothers, mothers)
  if (/(witch|bruxa|queen|rainha|grandm|vov[oó]|av[oó]|m[aã]e|mother|lady|dama|madrasta|fada-madrinha|old-queen)/.test(key)) {
    return 'Débora';
  }
  // Young female characters (mermaids, princesses, girls, dancers)
  if (/(mer|sereia|princess|princesa|girl|menina|gerda|thumbelina|polegar|dancer|bailarina|match|whale|goldfish|robber|fada|fairy|noiva|bride|mulher|ela)/.test(key)) {
    return 'Manuela-Lu';
  }
  // Mature / deep / villain male characters (kings, emperors, fathers, wolves, giants, villains)
  if (/(king|rei|emperor|imperador|father|pai|av[oô]|wizard|mago|wolf|lobo|giant|gigante|dragon|drag[aã]o|captain|capit[aã]o|demon|vill|vil[aã]o|swindler)/.test(key)) {
    return 'Otávio';
  }
  // Young / heroic male characters (princes, boys, soldiers)
  if (/(prince|pr[ií]ncipe|boy|menino|kai|soldier|soldado|her[oó]i|hero|duck|pato|dino|jovem|ele)/.test(key)) {
    return 'Kauã';
  }
  return fallbackVoice;
}

function inferSceneMood(scene, defaultMood) {
  if (scene.mood) return scene.mood;
  const hint = `${scene.place || ''} ${scene.title?.text || ''}`.toLowerCase();
  if (/(storm|tempest|witch|bruxa|cave|caverna|dark|night-storm|meteor|fire|vulc|demon)/.test(hint)) return 'tense';
  if (/(sad|triste|farewell|adeus|death|espuma|foam|cry)/.test(hint)) return 'sad';
  if (/(sea|ocean|mar|beach|praia|coral|harbour|porto)/.test(hint)) return 'ocean';
  return defaultMood;
}

function resolveVoiceSpec(raw, fallbackVoice = 'Clarice') {
  if (!raw) return { voice: fallbackVoice };
  if (typeof raw === 'string') return { voice: raw };
  return {
    voice: raw.voice || fallbackVoice,
    ...(raw.temperature != null ? { temperature: raw.temperature } : {}),
    ...(raw.seed != null ? { seed: raw.seed } : {}),
  };
}

const NARRATOR = resolveVoiceSpec(film.voices?.narrator, 'Clarice');
const LANG = film.lang || 'pt';

const tmp = path.join(os.tmpdir(), `tenet-paper-voice-${id}-${process.pid}`);
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp, { recursive: true });

const lines = [];
const usedVoices = new Map();
film.scenes.forEach((scene, si) => {
  (scene.beats ?? []).forEach((b, bi) => {
    const rawText = b.caption ?? b.say;
    if (!rawText) return;
    let v;
    if (b.say) {
      const actor = scene.cast?.[b.who]?.actor || '';
      const explicit = film.voices?.[b.who] || (actor ? film.voices?.[actor] : null);
      const fallback = inferCharacterVoice(b.who, actor, NARRATOR.voice);
      v = resolveVoiceSpec(explicit, fallback);
      usedVoices.set(`${b.who || actor || 'personagem'}`, v.voice);
    } else {
      v = NARRATOR;
      usedVoices.set('narrator', v.voice);
    }
    lines.push({
      scene: si,
      beatIdx: bi,
      origT: b.t,
      newT: b.t,
      text: String(rawText).replace(/[“”"]/g, '').trim(),
      rawText: String(rawText),
      voice: v.voice,
      temperature: v.temperature,
      seed: v.seed,
    });
  });
});

if (!lines.length) {
  console.log(`No spoken lines in ${id}; skipping voice track.`);
  rmSync(tmp, { recursive: true, force: true });
  process.exit(0);
}

lines.sort((a, b) => (a.scene - b.scene) || (a.origT - b.origT) || (a.beatIdx - b.beatIdx));

// 1. Synthesize all lines in a single gen-tts --batch call (loads Phonon model once)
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

// 2. Resample to 48kHz stereo and measure exact duration via ffprobe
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

// 3. Re-time scene by scene so subtitles AND audio share the exact same clock (zero drift, zero overlap)
const GAP_BETWEEN_LINES = 0.3;
const TAIL_PAD = 0.55;
const LEAD_IN = 0.08;
const sceneDurations = film.scenes.map((s) => Number(s.duration) || 10);
let shiftedCount = 0;
let extendedScenes = 0;

let sceneStart = 0;
for (let si = 0; si < film.scenes.length; si++) {
  const sceneLines = lines.filter((l) => l.scene === si);
  let cursor = 0;
  for (const l of sceneLines) {
    const targetT = Math.max(l.origT, cursor);
    if (Math.abs(targetT - l.origT) > 0.01) shiftedCount += 1;
    l.newT = Math.round(targetT * 100) / 100;
    l.at = sceneStart + l.newT + LEAD_IN;
    cursor = l.newT + l.dur + GAP_BETWEEN_LINES;
  }
  if (sceneLines.length) {
    const lastInScene = sceneLines[sceneLines.length - 1];
    const needed = Math.ceil((lastInScene.newT + lastInScene.dur + TAIL_PAD) * 10) / 10;
    if (needed > sceneDurations[si]) {
      sceneDurations[si] = needed;
      extendedScenes += 1;
    }
  }
  sceneStart += sceneDurations[si];
}

const totalDur = Math.round(sceneStart * 100) / 100;
if (shiftedCount > 0 || extendedScenes > 0) {
  console.log(`synced timeline: shifted ${shiftedCount} beat(s), extended ${extendedScenes} scene(s) -> total ${totalDur}s`);
}

// 4. Mix all lines at their exact synced global timestamps + optional ducked background soundtrack
const args = ['-v', 'error', '-y'];
lines.forEach((l) => args.push('-i', l.file));
const voiceFilter =
  lines.map((l, i) => `[${i}]adelay=${Math.round(l.at * 1000)}:all=1[a${i}]`).join(';') +
  ';' +
  lines.map((_, i) => `[a${i}]`).join('') +
  `amix=inputs=${lines.length}:normalize=0,apad=whole_dur=${totalDur}[voice]`;

const outWav = projectDir ? path.join(projectDir, `${id}-voice.wav`) : path.resolve(`out/${id}-voice.wav`);
const outVoiceJson = projectDir ? path.join(projectDir, `${id}.voice.json`) : path.resolve(`universe/films/${id}.voice.json`);
mkdirSync(path.dirname(outWav), { recursive: true });
mkdirSync(path.dirname(outVoiceJson), { recursive: true });

const musicSpec = argv.includes('--no-music') ? 'none' : (film.music ?? 'fairy');
if (musicSpec && musicSpec !== 'none') {
  const voiceOnlyWav = path.join(tmp, 'voice_only.wav');
  execFileSync('ffmpeg', [...args, '-filter_complex', voiceFilter, '-map', '[voice]', '-ar', '48000', '-ac', '2', '-t', String(totalDur), voiceOnlyWav]);

  const bgmWav = path.join(tmp, 'bgm.wav');
  const speechSpans = lines.map((l) => [Math.max(0, l.at - 0.25), l.at + l.dur + 0.35]);
  if (typeof musicSpec === 'string' && existsSync(musicSpec)) {
    // Custom music file: loop, resample to 48kHz stereo, and sidechain-duck under voice
    execFileSync('ffmpeg', [
      '-v', 'error', '-y',
      '-i', voiceOnlyWav,
      '-stream_loop', '-1', '-i', musicSpec,
      '-filter_complex',
      `[1:a]aresample=48000,volume=0.35,afade=t=in:st=0:d=1.2,afade=t=out:st=${Math.max(0, totalDur - 2.2).toFixed(2)}:d=2.2[bg];[bg][0:a]sidechaincompress=threshold=0.03:ratio=5:attack=40:release=350[duck];[0:a][duck]amix=inputs=2:normalize=0[out]`,
      '-map', '[out]', '-ar', '48000', '-ac', '2', '-t', String(totalDur), outWav,
    ]);
  } else {
    let segStart = 0;
    const sceneSegments = film.scenes.map((sc, si) => {
      const seg = { start: segStart, end: segStart + sceneDurations[si], mood: inferSceneMood(sc, String(musicSpec)) };
      segStart += sceneDurations[si];
      return seg;
    });
    generateSoundtrackWav(bgmWav, totalDur, speechSpans, String(musicSpec), sceneSegments);
    execFileSync('ffmpeg', [
      '-v', 'error', '-y',
      '-i', voiceOnlyWav,
      '-i', bgmWav,
      '-filter_complex', '[0:a][1:a]amix=inputs=2:normalize=0[out]',
      '-map', '[out]', '-ar', '48000', '-ac', '2', '-t', String(totalDur), outWav,
    ]);
  }
} else {
  execFileSync('ffmpeg', [...args, '-filter_complex', voiceFilter, '-map', '[voice]', '-ar', '48000', '-ac', '2', '-t', String(totalDur), outWav]);
}

const voiceMeta = {
  sceneDurations,
  lines: lines.map(({ scene, beatIdx, origT, newT, dur, rawText }) => ({
    scene,
    beatIdx,
    origT,
    t: newT,
    dur: Math.round(dur * 100) / 100,
    text: rawText,
  })),
};
writeFileSync(outVoiceJson, JSON.stringify(voiceMeta, null, 1));
rmSync(tmp, { recursive: true, force: true });
const voiceSummary = Array.from(usedVoices.entries()).map(([k, v]) => `${k}=${v}`).join(', ');
console.log(`${lines.length} lines (${LANG}, music=${musicSpec}, voices: ${voiceSummary}), ${totalDur} s -> ${outWav}`);

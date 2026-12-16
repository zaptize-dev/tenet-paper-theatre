// Sound-effects catalog, sync-point resolver, voiceover-aware gain calculator,
// and 48 kHz stereo WAV mixer backed by wyzowl/sfx-kit (CC0).
// CLI usage:
//   node tools/sfx.mjs verify
//   node tools/sfx.mjs list [category]
//   node tools/sfx.mjs search <query>
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const REPO_ROOT = path.resolve(path.dirname(__filename), '..');
export const SFX_DIR = path.join(REPO_ROOT, 'sfx-kit');

let _catalogCache = null;

function buildEntry(sound) {
  const relFile = String(sound.file || '').replace(/\\/g, '/');
  const filePath = path.join(SFX_DIR, relFile);
  return {
    id: sound.id,
    name: sound.name || sound.id,
    category: sound.category || '',
    file: relFile,
    filePath,
    syncAt: Number(sound.sync?.at ?? 0) || 0,
    underVoiceoverDb: sound.under_voiceover_db != null ? Number(sound.under_voiceover_db) : -6,
    duration: Number(sound.duration ?? 0) || 0,
    description: sound.description || '',
    useFor: Array.isArray(sound.use_for) ? sound.use_for : [],
    avoidFor: Array.isArray(sound.avoid_for) ? sound.avoid_for : [],
    tags: Array.isArray(sound.tags) ? sound.tags : [],
    raw: sound,
  };
}

/**
 * Parses and caches sfx-kit/sounds.json with lookup indexes by id, relative path, and filename stem.
 */
export function loadSfxCatalog() {
  if (_catalogCache) return _catalogCache;
  const jsonPath = path.join(SFX_DIR, 'sounds.json');
  if (!existsSync(jsonPath)) {
    throw new Error(`SFX catalog not found at ${jsonPath}`);
  }
  const data = JSON.parse(readFileSync(jsonPath, 'utf8'));
  const sounds = (data.sounds || []).map(buildEntry);
  const byId = new Map();
  const byPath = new Map();
  const byStem = new Map();

  for (const entry of sounds) {
    byId.set(entry.id, entry);
    byId.set(entry.id.toLowerCase(), entry);

    const normFile = entry.file.toLowerCase();
    byPath.set(normFile, entry);
    if (normFile.startsWith('sounds/')) {
      byPath.set(normFile.slice('sounds/'.length), entry);
    }

    const stem = path.basename(normFile, path.extname(normFile));
    if (!byStem.has(stem)) byStem.set(stem, entry);
  }

  _catalogCache = {
    categories: data.categories || [],
    sounds,
    byId,
    byPath,
    byStem,
  };
  return _catalogCache;
}

function probeDurationSec(filePath) {
  try {
    const out = execFileSync('ffprobe', [
      '-v', 'error',
      '-show_entries', 'format=duration',
      '-of', 'default=noprint_wrappers=1:nokey=1',
      filePath,
    ]).toString().trim();
    const d = Number(out);
    return Number.isFinite(d) && d > 0 ? d : 1.0;
  } catch {
    return 1.0;
  }
}

/**
 * Resolves a sound ID, relative sfx-kit path, or custom audio file path.
 * Accepts either a string or a beat object (`sound ?? id ?? sfx ?? file`).
 */
export function resolveSfx(spec, projectDir = null) {
  const raw = typeof spec === 'string'
    ? spec
    : (spec?.sound ?? spec?.id ?? spec?.sfx ?? spec?.file ?? '');
  const query = String(raw || '').trim();
  if (!query) return null;

  const catalog = loadSfxCatalog();
  const norm = query.replace(/\\/g, '/').replace(/^\.\//, '');
  const lower = norm.toLowerCase();
  const hit = catalog.byId.get(norm)
    ?? catalog.byId.get(lower)
    ?? catalog.byPath.get(lower)
    ?? catalog.byStem.get(path.basename(lower, path.extname(lower)));

  if (hit && existsSync(hit.filePath)) {
    return {
      id: hit.id,
      filePath: hit.filePath,
      syncAt: hit.syncAt,
      underVoiceoverDb: hit.underVoiceoverDb,
      duration: hit.duration,
      category: hit.category,
    };
  }

  // Fallback: custom audio file relative to projectDir or absolute path
  const candidates = [];
  if (path.isAbsolute(query)) {
    candidates.push(query);
  } else if (projectDir) {
    candidates.push(path.resolve(projectDir, query));
  }
  for (const cand of candidates) {
    if (existsSync(cand)) {
      return {
        id: path.basename(cand, path.extname(cand)),
        filePath: cand,
        syncAt: 0,
        underVoiceoverDb: -6,
        duration: probeDurationSec(cand),
        category: 'custom',
      };
    }
  }
  return null;
}

/**
 * Collects all `do: 'sfx'` beats across film scenes, applying sync-point alignment
 * and automatic voiceover ducking when overlapping speechSpans.
 */
export function collectFilmSfx(film, sceneStarts, speechSpans = [], projectDir = null) {
  const cues = [];
  const scenes = film?.scenes || [];

  for (let si = 0; si < scenes.length; si++) {
    const sceneStart = Number(sceneStarts[si] ?? 0);
    const beats = scenes[si]?.beats || [];
    for (let bi = 0; bi < beats.length; bi++) {
      const b = beats[bi];
      if (b?.do !== 'sfx') continue;

      const resolved = resolveSfx(b, projectDir);
      if (!resolved) {
        const label = b.sound ?? b.id ?? b.sfx ?? b.file ?? '(empty)';
        console.warn(`[sfx] scene ${si + 1} beat ${bi}: sound '${label}' not found, skipping.`);
        continue;
      }

      const globalTargetT = sceneStart + Number(b.t || 0);
      const syncOffset = b.sync === false ? 0 : resolved.syncAt;
      const startSec = Math.max(0, Math.round((globalTargetT - syncOffset) * 1000) / 1000);
      const overlapsVoice = speechSpans.some(([s0, s1]) => startSec < s1 && (startSec + resolved.duration) > s0);

      let gainDb = Number(b.db ?? 0) || 0;
      if (b.volume != null && Number(b.volume) > 0) {
        gainDb += 20 * Math.log10(Number(b.volume));
      }
      const ducked = overlapsVoice && b.duck !== false;
      if (ducked) {
        gainDb += resolved.underVoiceoverDb != null ? Number(resolved.underVoiceoverDb) : -6;
      }

      cues.push({
        scene: si,
        beatIdx: bi,
        id: resolved.id,
        filePath: resolved.filePath,
        targetT: Math.round(globalTargetT * 1000) / 1000,
        startSec,
        syncOffset,
        duration: resolved.duration,
        gainDb: Math.round(gainDb * 100) / 100,
        ducked,
      });
    }
  }
  return cues;
}

function mixBatchToWav(batch, totalDur, outPath) {
  const args = ['-v', 'error', '-y'];
  const filters = [];
  const labels = [];

  batch.forEach((cue, i) => {
    args.push('-i', cue.filePath);
    const delayMs = Math.max(0, Math.round(cue.startSec * 1000));
    const gainDb = Number(cue.gainDb ?? 0).toFixed(2);
    filters.push(`[${i}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${gainDb}dB,adelay=${delayMs}:all=1[s${i}]`);
    labels.push(`[s${i}]`);
  });

  const mixStep = labels.length === 1
    ? `${labels[0]}apad=whole_dur=${totalDur}[out]`
    : `${labels.join('')}amix=inputs=${labels.length}:normalize=0,apad=whole_dur=${totalDur}[out]`;
  filters.push(mixStep);

  execFileSync('ffmpeg', [
    ...args,
    '-filter_complex', filters.join(';'),
    '-map', '[out]',
    '-ar', '48000',
    '-ac', '2',
    '-t', String(totalDur),
    outPath,
  ]);
}

/**
 * Renders collected SFX cues into a 48 kHz stereo WAV of exact duration `totalDur`.
 * Processes cues in batches of 32 to avoid OS file-descriptor or CLI limits.
 */
export function renderSfxTrackWav(cues, totalDur, outWavPath) {
  if (!Array.isArray(cues) || cues.length === 0) return false;
  mkdirSync(path.dirname(outWavPath), { recursive: true });

  const BATCH_SIZE = 32;
  if (cues.length <= BATCH_SIZE) {
    mixBatchToWav(cues, totalDur, outWavPath);
    return true;
  }

  const outDir = path.dirname(outWavPath);
  const chunkFiles = [];
  try {
    for (let i = 0; i < cues.length; i += BATCH_SIZE) {
      const chunkPath = path.join(outDir, `._sfx_chunk_${process.pid}_${chunkFiles.length}.wav`);
      mixBatchToWav(cues.slice(i, i + BATCH_SIZE), totalDur, chunkPath);
      chunkFiles.push(chunkPath);
    }

    // Mix chunk WAVs in groups of 32 if needed
    let current = chunkFiles;
    let round = 0;
    while (current.length > BATCH_SIZE) {
      const nextRound = [];
      for (let i = 0; i < current.length; i += BATCH_SIZE) {
        const mergedPath = path.join(outDir, `._sfx_merge_${process.pid}_${round}_${nextRound.length}.wav`);
        const group = current.slice(i, i + BATCH_SIZE).map((f) => ({ filePath: f, startSec: 0, gainDb: 0 }));
        mixBatchToWav(group, totalDur, mergedPath);
        nextRound.push(mergedPath);
        chunkFiles.push(mergedPath);
      }
      current = nextRound;
      round += 1;
    }

    const finalInputs = current.map((f) => ({ filePath: f, startSec: 0, gainDb: 0 }));
    mixBatchToWav(finalInputs, totalDur, outWavPath);
  } finally {
    for (const f of chunkFiles) {
      rmSync(f, { force: true });
    }
  }
  return true;
}

// ---- CLI entry ----------------------------------------------------------------------
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const [cmd = 'list', ...rest] = process.argv.slice(2);
  const catalog = loadSfxCatalog();

  if (cmd === 'verify') {
    const missing = [];
    for (const s of catalog.sounds) {
      const resolved = resolveSfx(s.id);
      if (!resolved || !existsSync(resolved.filePath)) {
        missing.push(`${s.id} (${s.file})`);
      }
    }
    if (missing.length) {
      console.error(`Missing ${missing.length} WAV file(s):\n${missing.join('\n')}`);
      process.exit(1);
    }
    console.log(`Verified ${catalog.sounds.length} sounds across ${catalog.categories.length} categories in ${SFX_DIR} (0 missing).`);
  } else if (cmd === 'list') {
    const cat = rest[0];
    if (!cat) {
      console.log(`Categories (${catalog.categories.length}, ${catalog.sounds.length} total sounds):`);
      for (const c of catalog.categories) {
        console.log(`  ${c.id.padEnd(22)} (${String(c.count).padStart(2)}) - ${c.description}`);
      }
    } else {
      const hits = catalog.sounds.filter((s) => s.category === cat);
      if (!hits.length) {
        console.error(`Unknown category '${cat}'. Run 'node tools/sfx.mjs list' to see all categories.`);
        process.exit(1);
      }
      console.log(`${cat} (${hits.length} sounds):`);
      for (const s of hits) {
        console.log(`  ${s.id.padEnd(32)} ${s.duration.toFixed(2)}s  sync=${s.syncAt.toFixed(3)}s  duck=${s.underVoiceoverDb}dB  ${s.description}`);
      }
    }
  } else if (cmd === 'search') {
    const q = rest.join(' ').trim().toLowerCase();
    if (!q) {
      console.error('usage: node tools/sfx.mjs search <query>');
      process.exit(1);
    }
    const hits = catalog.sounds.filter((s) => {
      const hay = [s.id, s.name, s.category, s.description, ...s.tags, ...s.useFor].join(' ').toLowerCase();
      return hay.includes(q);
    });
    console.log(`Found ${hits.length} match(es) for '${q}':`);
    for (const s of hits) {
      console.log(`  [${s.category}] ${s.id} (${s.duration.toFixed(2)}s, sync=${s.syncAt.toFixed(3)}s, duck=${s.underVoiceoverDb}dB) - ${s.description}`);
    }
  } else {
    console.error('usage: node tools/sfx.mjs <verify|list [category]|search <query>>');
    process.exit(1);
  }
}

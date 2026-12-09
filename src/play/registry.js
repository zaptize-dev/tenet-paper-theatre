// Everything a film can call on by name: rigs, places, elements, films.
// Files are imported by path at the moment they are asked for, so a character or place someone
// has just added works without restarting the server.
export { ELEMENTS } from './elements.js';
import { inCharacter } from '/tools/paper/kit.mjs';
const load = async (path, what) => { try { return await import(/* @vite-ignore */ `${path}${path.includes('?') ? '&' : '?'}t=${Date.now()}`); } catch (e) { throw new Error(`${what} did not load (${path}): ${e.message}`); } };

let _projManifestKey = null;
let _projManifest = null;
async function getProjectManifest(proj) {
  if (!proj) return null;
  if (_projManifestKey === proj && _projManifest) return _projManifest;
  try {
    const r = await fetch(`/api/files?project=${encodeURIComponent(proj)}&t=${Date.now()}`);
    if (r.ok) {
      const d = await r.json();
      _projManifestKey = proj;
      _projManifest = {
        cast: new Set(d.projectCast || []),
        sets: new Set(d.projectSets || []),
        voices: new Set(d.projectVoices || []),
      };
      return _projManifest;
    }
  } catch {}
  return null;
}

// options are passed to the character's rig(): an outfit, a colour variant ...
export async function loadRig(id, options) {
  const proj = new URLSearchParams(location.search).get('project');
  if (proj) {
    const manifest = await getProjectManifest(proj);
    if (!manifest || manifest.cast.has(id)) {
      try {
        const custom = await load(`/api/project-film?project=${encodeURIComponent(proj)}&file=${encodeURIComponent(`cast/${id}.mjs`)}`, `custom character "${id}"`);
        if (custom?.rig) return inCharacter(() => custom.rig(options));
      } catch { /* fall back to built-in catalog */ }
    }
  }
  // rigs are built "as a character": a style may treat a character's skin on its own terms
  if (id === 'mermaid') { const m = await load('/tools/paper/mermaid.mjs', 'the mermaid'); return inCharacter(() => m.mermaidRig()); }
  const mod = await load(`/tools/paper/cast/${id}.mjs`, `character "${id}"`);
  if (!mod.rig) throw new Error(`character "${id}" has no rig()`);
  return inCharacter(() => mod.rig(options));
}
export async function loadSet(id) {
  const proj = new URLSearchParams(location.search).get('project');
  if (proj) {
    const manifest = await getProjectManifest(proj);
    if (!manifest || manifest.sets.has(id)) {
      try {
        const custom = await load(`/api/project-film?project=${encodeURIComponent(proj)}&file=${encodeURIComponent(`sets/${id}.mjs`)}`, `custom place "${id}"`);
        if (custom?.set) return custom.set;
      } catch { /* fall back to built-in catalog */ }
    }
  }
  return (await load(`/tools/paper/sets/${id}.mjs`, `place "${id}"`)).set;
}
export async function loadFilm(id) {
  const proj = new URLSearchParams(location.search).get('project');
  const manifest = proj ? await getProjectManifest(proj) : null;
  const filmUrl = proj
    ? `/api/project-film?project=${encodeURIComponent(proj)}&file=${encodeURIComponent(`${id}.mjs`)}`
    : `/universe/films/${id}.mjs`;
  const voiceUrl = proj
    ? `/api/project-film?project=${encodeURIComponent(proj)}&file=${encodeURIComponent(`${id}.voice.json`)}&t=${Date.now()}`
    : `/universe/films/${id}.voice.json?${Date.now()}`;
  const film = structuredClone((await load(filmUrl, `film "${id}"`)).film);
  // if the film has been voiced, sync scene durations and each subtitle's exact start (t) and duration (for)
  const shouldFetchVoice = !proj || !manifest || manifest.voices.has(id);
  try {
    const r = shouldFetchVoice ? await fetch(voiceUrl) : { ok: false };
    if (r.ok && (r.headers.get('content-type') ?? '').includes('json')) {
      const payload = await r.json();
      const voiceLines = Array.isArray(payload) ? payload : (payload.lines || []);
      if (Array.isArray(payload.sceneDurations)) {
        payload.sceneDurations.forEach((d, si) => {
          if (film.scenes[si] && Number.isFinite(d)) {
            film.scenes[si].duration = Math.max(film.scenes[si].duration || 0, d);
          }
        });
      }
      for (const v of voiceLines) {
        const beats = film.scenes[v.scene]?.beats;
        if (!beats) continue;
        let b = Number.isInteger(v.beatIdx) ? beats[v.beatIdx] : null;
        if (!b || (b.caption ?? b.say) !== v.text) {
          const matchT = v.origT ?? v.t;
          b = beats.find((x) => x.t === matchT && (x.caption ?? x.say) === v.text);
        }
        if (b) {
          if (Number.isFinite(v.t)) b.t = v.t;
          b.for = Number((v.dur + 0.35).toFixed(2));
        }
      }
    }
  } catch { /* not voiced yet */ }
  return film;
}

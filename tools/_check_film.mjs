// Fast pre-render validator for Paper Theatre scripts:
// Checks valid sets/actors and detects characters placed behind foreground (depth > 1) set items.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { resolveSfx } from './sfx.mjs';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function resolveMarkPoint(setDef, markOrPt) {
  if (Array.isArray(markOrPt) && markOrPt.length >= 2) return markOrPt;
  const marks = setDef.marks || {};
  if (typeof markOrPt === 'string' && marks[markOrPt]) return marks[markOrPt];
  const [W = 3800, H = 2000] = setDef.size || [];
  const floorY = marks.centre?.[1] ?? marks.center?.[1] ?? marks.left?.[1] ?? marks.right?.[1] ?? Math.round(H * 0.88);
  const centre = marks.centre ?? marks.center ?? [Math.round(W * 0.5), floorY];
  const fallbacks = {
    centre, center: centre,
    left: [Math.round(W * 0.28), floorY],
    farLeft: [Math.round(W * 0.16), floorY],
    right: [Math.round(W * 0.72), floorY],
    farRight: [Math.round(W * 0.84), floorY],
    enterLeft: [-260, floorY],
    enterRight: [W + 260, floorY],
  };
  return (typeof markOrPt === 'string' && fallbacks[markOrPt]) ? fallbacks[markOrPt] : centre;
}

export async function validateFilmScript(filmId, projectDir = null) {
  const cleanId = String(filmId || '').replace(/^story:/, '');
  const filmPath = projectDir
    ? (existsSync(path.join(projectDir, `${cleanId}.mjs`)) ? path.join(projectDir, `${cleanId}.mjs`) : path.join(projectDir, 'films', `${cleanId}.mjs`))
    : path.join(REPO_ROOT, 'universe', 'films', `${cleanId}.mjs`);

  if (!existsSync(filmPath)) return [];
  const warnings = [];
  try {
    const { film } = await import(pathToFileURL(filmPath).href);
    for (let si = 0; si < (film?.scenes || []).length; si++) {
      const sc = film.scenes[si];
      let setPath = projectDir ? path.join(projectDir, 'sets', `${sc.place}.mjs`) : '';
      if (!setPath || !existsSync(setPath)) setPath = path.join(REPO_ROOT, 'tools', 'paper', 'sets', `${sc.place}.mjs`);
      if (!existsSync(setPath)) {
        warnings.push(`[scene ${si + 1}] Cenário '${sc.place}' não encontrado.`);
        continue;
      }
      const { set: setDef } = await import(pathToFileURL(setPath).href);
      const fgItems = (setDef.layers || [])
        .filter((l) => !l.actors && (l.depth ?? 1) > 1)
        .flatMap((l) => (l.items || []).filter((it) => !it.glow && typeof it.x === 'number' && typeof it.w === 'number'));

      const safeMarks = Object.entries(setDef.marks || {})
        .filter(([k]) => !['enterLeft', 'enterRight'].includes(k))
        .filter(([, pt]) => !fgItems.some((it) => Math.abs(pt[0] - it.x) < Math.max(180, it.w * 0.45)))
        .map(([k]) => k);

      for (const b of sc.beats || []) {
        if (b?.do === 'sfx' && !resolveSfx(b, projectDir)) {
          const sfxName = b.sound ?? b.id ?? b.sfx ?? b.file ?? '(vazio)';
          warnings.push(`[AVISO SFX cena ${si + 1} (${sc.place})] Som '${sfxName}' não encontrado em sfx-kit/sounds.json.`);
        }
      }

      for (const [key, castCfg] of Object.entries(sc.cast || {})) {
        const positions = [{ label: 'at', val: castCfg.at }];
        for (const b of sc.beats || []) {
          if (b.who === key && b.do === 'go' && b.to != null) {
            positions.push({ label: `go@${b.t}s`, val: b.to });
          }
        }
        for (const pos of positions) {
          if (pos.val === 'enterLeft' || pos.val === 'enterRight') continue;
          const pt = resolveMarkPoint(setDef, pos.val);
          const blocker = fgItems.find((it) => {
            const halfW = Math.max(150, it.w * 0.42);
            return Math.abs(pt[0] - it.x) < halfW && Math.abs(pt[1] - (it.y ?? pt[1])) < 420;
          });
          if (blocker) {
            const elName = typeof blocker.el === 'string' ? blocker.el : 'foreground-prop';
            warnings.push(
              `[AVISO OBSTRUÇÃO cena ${si + 1} (${sc.place})] '${key}' (${pos.label}=${JSON.stringify(pos.val)} -> [${Math.round(pt[0])},${Math.round(pt[1])}]) fica atrás de '${elName}' em primeiro plano!` +
              (safeMarks.length ? ` Use marks livres: ${safeMarks.join(', ')}.` : ''),
            );
          }
        }
      }
    }
  } catch { /* syntax/runtime errors are reported cleanly by Playwright pageerror */ }
  for (const w of warnings) console.warn(w);
  return warnings;
}

// Stills of a scene at given times.
//   node tools/stills.mjs <film id> <style> <name> t1 t2 ... [--ratio 9:16] [--project <dir>]
import { launchBrowser } from './browser.mjs';
import { ensureFilmServer } from './_ensure_server.mjs';
import { validateFilmScript } from './_check_film.mjs';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const ratioIdx = argv.indexOf('--ratio');
const tall = ratioIdx !== -1 && argv[ratioIdx + 1] === '9:16';
const projIdx = argv.indexOf('--project');
const projectDir = projIdx !== -1 ? path.resolve(argv[projIdx + 1]) : (process.env.PAPER_PROJECT_DIR ? path.resolve(process.env.PAPER_PROJECT_DIR) : null);
const skip = new Set();
if (ratioIdx !== -1) { skip.add(ratioIdx); skip.add(ratioIdx + 1); }
if (projIdx !== -1) { skip.add(projIdx); skip.add(projIdx + 1); }
const pos = argv.filter((_, i) => !skip.has(i));
const [scene = 'little-mermaid', style = 'paper', name = 'still', ...times] = pos;
const shotsDir = projectDir ? path.join(projectDir, 'shots') : path.resolve('shots');
mkdirSync(shotsDir, { recursive: true });
const projParam = projectDir ? `&project=${encodeURIComponent(projectDir)}` : '';
const w = tall ? 720 : 1280;
const h = tall ? 1280 : 720;

await validateFilmScript(scene, projectDir);
await ensureFilmServer();
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  const errs = [];
  let fatalReject = null;
  const fatalPromise = new Promise((_, rej) => { fatalReject = rej; });
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errs.push(m.text());
    }
  });
  page.on('pageerror', (e) => {
    errs.push(e.message);
    if (fatalReject) fatalReject(new Error(`Page JS error while loading '${scene}': ${e.message}`));
  });
  const t0 = Date.now();
  await page.goto(`http://localhost:${process.env.FILM_PORT ?? 5184}/play.html?story=${scene.replace('story:', '')}&style=${style}&film=1&w=${w}${tall ? '&ratio=9:16' : ''}${projParam}`);
  await Promise.race([
    page.waitForFunction(() => window.play && window.play.ready, null, { timeout: 30000 }),
    fatalPromise,
  ]);
  console.log('load ms', Date.now() - t0);
  for (const t of times.map(Number)) {
    const ms = await page.evaluate((t) => { const a = performance.now(); window.play.render(t); return performance.now() - a; }, t);
    const f = path.join(shotsDir, `${name}-${String(t).padStart(4, '0')}.jpg`);
    await page.locator('canvas').screenshot({ path: f, type: 'jpeg', quality: 88 });
    console.log(f, `${ms.toFixed(1)} ms`);
  }
  if (errs.length) console.log('ERRORS:', errs.slice(0, 6).join('\n'));
} catch (err) {
  console.error('STILLS_ERROR:', err.message);
  process.exitCode = 1;
} finally { await browser.close(); }

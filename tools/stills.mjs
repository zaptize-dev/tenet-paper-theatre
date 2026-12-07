// Stills of a scene at given times.
//   node tools/stills.mjs <film id> <style> <name> t1 t2 ... [--project <dir>]
import { launchBrowser } from './browser.mjs';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const argv = process.argv.slice(2);
const projIdx = argv.indexOf('--project');
const projectDir = projIdx !== -1 ? path.resolve(argv[projIdx + 1]) : (process.env.PAPER_PROJECT_DIR ? path.resolve(process.env.PAPER_PROJECT_DIR) : null);
const pos = projIdx !== -1 ? argv.filter((_, i) => i !== projIdx && i !== projIdx + 1) : argv;
const [scene = 'little-mermaid', style = 'paper', name = 'still', ...times] = pos;
const shotsDir = projectDir ? path.join(projectDir, 'shots') : path.resolve('shots');
mkdirSync(shotsDir, { recursive: true });
const projParam = projectDir ? `&project=${encodeURIComponent(projectDir)}` : '';

const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(e.message));
  const t0 = Date.now();
  await page.goto(`http://localhost:${process.env.FILM_PORT ?? 5184}/play.html?story=${scene.replace('story:', '')}&style=${style}&film=1&w=1280${projParam}`);
  await page.waitForFunction(() => window.play && window.play.ready, null, { timeout: 120000 }).catch(() => {});
  console.log('load ms', Date.now() - t0);
  for (const t of times.map(Number)) {
    const ms = await page.evaluate((t) => { const a = performance.now(); window.play.render(t); return performance.now() - a; }, t);
    const f = path.join(shotsDir, `${name}-${String(t).padStart(4, '0')}.jpg`);
    await page.locator('canvas').screenshot({ path: f, type: 'jpeg', quality: 88 });
    console.log(f, `${ms.toFixed(1)} ms`);
  }
  if (errs.length) console.log('ERRORS:', errs.slice(0, 6).join('\n'));
} finally { await browser.close(); }

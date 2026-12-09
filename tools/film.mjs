// Films a scene frame by frame (the scene is a function of time, so the result is exact).
//   node tools/film.mjs <film id> <style> [width] [fps=30] [--ratio 9:16] [--project <dir>]
import { launchBrowser } from './browser.mjs';
import { ensureFilmServer } from './_ensure_server.mjs';
import { mkdirSync, rmSync, writeFileSync, existsSync, renameSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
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
const [scene = 'little-mermaid', style = 'paper', width = tall ? '720' : '1280', fps = '30'] = pos;
const filmId = scene.replace('story:', '');
const dir = path.join(os.tmpdir(), `tenet-paper-frames-${filmId}-${style}-${process.pid}`);
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
const projParam = projectDir ? `&project=${encodeURIComponent(projectDir)}` : '';

await ensureFilmServer();
const browser = await launchBrowser();
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  let fatalReject = null;
  const fatalPromise = new Promise((_, rej) => { fatalReject = rej; });
  page.on('pageerror', (e) => {
    console.error('[pageerror]', e.message);
    if (fatalReject) fatalReject(new Error(`Page JS error while loading '${filmId}': ${e.message}`));
  });
  await page.goto(`http://localhost:${process.env.FILM_PORT ?? 5184}/play.html?story=${filmId}&style=${style}&film=1&w=${width}${tall ? '&ratio=9:16' : ''}${projParam}`);
  await Promise.race([
    page.waitForFunction(() => window.play && window.play.ready, null, { timeout: 45000 }),
    fatalPromise,
  ]);
  const dur = await page.evaluate(() => window.play.duration);
  const n = Math.round(dur * Number(fps));
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    let data = null;
    for (let tries = 0; !data; tries++) {
      try { data = await page.evaluate((t) => { window.play.render(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93); }, i / Number(fps)); }
      catch (e) {
        if (tries > 20) throw e;
        await page.waitForTimeout(400);
        await page.waitForFunction(() => window.play && window.play.ready, null, { timeout: 1200000 }).catch(() => {});
      }
    }
    writeFileSync(`${dir}/${String(i).padStart(5, '0')}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
    if (i % 150 === 0) console.log(`frame ${i}/${n}`);
  }
  console.log(`${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
} finally { await browser.close(); }

const outName = `${filmId}-${style}${tall ? '-tall' : ''}.mp4`;
const out = projectDir ? path.join(projectDir, outName) : path.resolve('out', outName);
mkdirSync(path.dirname(out), { recursive: true });
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', fps, '-i', `${dir}/%05d.jpg`, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out]);
rmSync(dir, { recursive: true, force: true });

// a voiced film gets its narration track
const voice = projectDir ? path.join(projectDir, `${filmId}-voice.wav`) : path.resolve(`out/${filmId}-voice.wav`);
if (existsSync(voice)) {
  const silent = out.replace('.mp4', '-silent.mp4');
  renameSync(out, silent);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', silent, '-i', voice, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', '-ac', '2', '-shortest', '-movflags', '+faststart', out]);
  rmSync(silent);
}
console.log(out);

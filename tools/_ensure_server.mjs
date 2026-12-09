// Ensures the Vite filming server (port 5184) is running before stills.mjs or film.mjs connects.
import { spawn } from 'node:child_process';
import { closeSync, openSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function isServerUp(port) {
  try {
    const r = await fetch(`http://127.0.0.1:${port}/api/files`, { signal: AbortSignal.timeout(1500) });
    return r.ok;
  } catch {
    return false;
  }
}

export async function ensureFilmServer(port = Number(process.env.FILM_PORT ?? 5184)) {
  if (await isServerUp(port)) return;
  const logFd = openSync(`/tmp/paper-film-${port}.log`, 'a');
  const viteBin = path.join(REPO_ROOT, 'node_modules', '.bin', 'vite');
  const child = spawn(viteBin, ['--config', 'vite.film.config.mjs', '--host', '127.0.0.1', '--port', String(port)], {
    cwd: REPO_ROOT,
    detached: true,
    stdio: ['ignore', logFd, logFd],
  });
  try { closeSync(logFd); } catch {}
  child.unref();

  const deadline = Date.now() + 25_000;
  while (Date.now() < deadline) {
    if (await isServerUp(port)) return;
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error(`Paper Theatre filming server on port ${port} did not start within 25s (check /tmp/paper-film-${port}.log)`);
}

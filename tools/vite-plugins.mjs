// Small server-side helpers shared by the preview server (5183) and the filming server (5184).
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { resolve, extname, sep } from 'node:path';
import { execFile } from 'node:child_process';

// GET /api/files -> { cast: [...], sets: [...], elements: [...], films: [...] } (file names without .mjs).
// Pages ask this instead of a build-time file list, so a file someone has just added is found at once.
export const filesApi = () => ({
  name: 'files-api',
  configureServer(server) {
    // Catalogue thumbnails are read from disk on every request. Vite lists the public folder once at start-up,
    // so a thumbnail made after that would otherwise come back as the HTML fallback page (a blank tile).
    const TYPES = { '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json; charset=utf-8' };
    const root = resolve('public/catalog');
    server.middlewares.use('/catalog', (req, res, next) => {
      const file = resolve(root, '.' + decodeURIComponent((req.url ?? '/').split('?')[0]));
      const type = TYPES[extname(file)];
      if (!type || !file.startsWith(root + sep) || !existsSync(file) || !statSync(file).isFile()) return next();
      res.setHeader('content-type', type);
      res.setHeader('cache-control', 'no-cache');
      res.end(readFileSync(file));
    });
    server.middlewares.use('/api/project-film', (req, res) => {
      try {
        const u = new URL(req.url ?? '/', 'http://localhost');
        const proj = u.searchParams.get('project') || '';
        const file = u.searchParams.get('file') || '';
        if (!proj || !file || file.includes('..') || file.includes('\\') || file.startsWith('/')) {
          res.statusCode = 400;
          return res.end('invalid params');
        }
        const ext = extname(file).toLowerCase();
        if (ext !== '.mjs' && ext !== '.json') {
          res.statusCode = 403;
          return res.end('unsupported extension');
        }
        const base = resolve(proj);
        const candidates = [resolve(base, file), resolve(base, 'films', file)];
        const target = candidates.find((c) => c.startsWith(base + sep) && existsSync(c) && statSync(c).isFile());
        if (!target) {
          res.statusCode = 404;
          return res.end('not found');
        }
        res.setHeader('content-type', ext === '.mjs' ? 'application/javascript; charset=utf-8' : 'application/json; charset=utf-8');
        res.setHeader('cache-control', 'no-store');
        res.end(readFileSync(target));
      } catch (err) {
        res.statusCode = 500;
        res.end(String(err.message || err));
      }
    });
    server.middlewares.use('/api/files', (req, res) => {
      const u = new URL(req.url ?? '/', 'http://localhost');
      const proj = u.searchParams.get('project') || '';
      const ls = (dir, suffix = '.mjs') => (existsSync(dir) ? readdirSync(dir).filter((n) => n.endsWith(suffix)).map((n) => n.slice(0, -suffix.length)).sort() : []);
      let projectCast = [], projectSets = [], projectVoices = [];
      if (proj && !proj.includes('..')) {
        const base = resolve(proj);
        projectCast = ls(resolve(base, 'cast'));
        projectSets = ls(resolve(base, 'sets'));
        projectVoices = [...new Set([...ls(base, '.voice.json'), ...ls(resolve(base, 'films'), '.voice.json')])];
      }
      res.setHeader('content-type', 'application/json; charset=utf-8');
      res.setHeader('cache-control', 'no-store');
      res.end(JSON.stringify({ cast: ls('tools/paper/cast'), sets: ls('tools/paper/sets'), elements: ls('tools/paper/elements'), films: ls('universe/films'), projectCast, projectSets, projectVoices }));
    });
  },
});

export const workbenchApi = () => ({
  name: 'workbench-api',
  configureServer(server) {
    // rebuild the catalogue (new characters, places and elements show up in the workbench); builds run one after another.
    // /api/rebuild?all=1 also draws everything in the other styles, which takes a quarter of an hour the first time.
    let queue = Promise.resolve();
    const build = (all) => new Promise((done) => execFile('node', ['tools/catalog.mjs', ...(all ? ['--all-styles'] : [])], { timeout: 2400000, maxBuffer: 16 * 1024 * 1024 },
      (err, out, errOut) => done(err ? { error: (errOut || err.message).slice(-400) } : { ok: true, log: out.trim().split('\n').pop() })));
    server.middlewares.use('/api/rebuild', (req, res) => {
      res.setHeader('content-type', 'application/json; charset=utf-8');
      if (req.method !== 'POST') { res.statusCode = 405; return res.end('{"error":"POST"}'); }
      const mine = queue.then(() => build((req.url ?? '').includes('all=1')));
      queue = mine;
      mine.then((r) => res.end(JSON.stringify(r)));
    });
  },
});


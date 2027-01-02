/**
 * Fast, zero-dependency static server for `docs/` on `fafner:9090` (0.0.0.0 / ::).
 * - Automatically serves fresh builds whenever `npm run build` updates `docs/` (no restart needed).
 * - On-the-fly gzip compression, ETag / 304 Not Modified, and immutable caching for hashed assets.
 */
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DOCS_DIR = path.resolve(__dirname, '../docs');
const PORT = Number(process.env.PORT || process.argv[2] || 9090);
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
};

const COMPRESSIBLE_EXTS = new Set([
  '.html',
  '.js',
  '.mjs',
  '.css',
  '.json',
  '.webmanifest',
  '.svg',
  '.txt',
]);

// Small in-memory gzip cache keyed by `${filePath}:${mtimeMs}:${size}`
const gzipCache = new Map();

function getGzippedBuffer(cacheKey, rawBuf) {
  let cached = gzipCache.get(cacheKey);
  if (cached) return cached;
  cached = zlib.gzipSync(rawBuf, { level: 6 });
  if (gzipCache.size > 128) {
    gzipCache.clear();
  }
  gzipCache.set(cacheKey, cached);
  return cached;
}

const server = http.createServer((req, res) => {
  if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let pathname = '/';
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  const resolved = path.resolve(DOCS_DIR, relPath);

  // Prevent directory traversal outside `docs/`
  if (
    resolved !== DOCS_DIR &&
    !resolved.startsWith(DOCS_DIR + path.sep)
  ) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  let targetPath = resolved;
  let stat = null;
  try {
    stat = fs.statSync(targetPath);
    if (stat.isDirectory()) {
      targetPath = path.join(targetPath, 'index.html');
      stat = fs.statSync(targetPath);
    }
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(targetPath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const etag = `W/"${stat.size.toString(16)}-${Math.trunc(stat.mtimeMs).toString(16)}"`;

  const isHashedAsset = targetPath.includes(`${path.sep}assets${path.sep}`);
  const cacheControl = isHashedAsset
    ? 'public, max-age=31536000, immutable'
    : 'no-cache';

  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, {
      ETag: etag,
      'Cache-Control': cacheControl,
    });
    res.end();
    return;
  }

  const rawBuf = fs.readFileSync(targetPath);
  const acceptsGzip =
    COMPRESSIBLE_EXTS.has(ext) &&
    rawBuf.length > 512 &&
    typeof req.headers['accept-encoding'] === 'string' &&
    req.headers['accept-encoding'].includes('gzip');

  const body = acceptsGzip
    ? getGzippedBuffer(`${targetPath}:${stat.mtimeMs}:${stat.size}`, rawBuf)
    : rawBuf;

  const headers = {
    'Content-Type': contentType,
    'Content-Length': body.length,
    'Cache-Control': cacheControl,
    ETag: etag,
    Vary: 'Accept-Encoding',
  };
  if (acceptsGzip) {
    headers['Content-Encoding'] = 'gzip';
  }

  res.writeHead(200, headers);
  if (req.method === 'HEAD') {
    res.end();
  } else {
    res.end(body);
  }
});

server.listen(PORT, HOST, () => {
  const hostName = os.hostname();
  const urls = [`http://${hostName}:${PORT}/`, `http://localhost:${PORT}/`];
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    for (const net of entries || []) {
      if (net.family === 'IPv4' && !net.internal) {
        urls.push(`http://${net.address}:${PORT}/`);
      }
    }
  }
  console.log(`Medew Neter (docs/) serving live on:`);
  for (const u of urls) {
    console.log(`  -> ${u}`);
  }
});

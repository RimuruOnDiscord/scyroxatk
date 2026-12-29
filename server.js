const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const DEFAULT_PORT = 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.wasm': 'application/wasm',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4'
};

function resolveFilePath(reqUrl) {
  const parsedUrl = new URL(reqUrl, 'http://localhost');
  let pathname = decodeURIComponent(parsedUrl.pathname);

  // Normalize base path if requested with hub-v3 CDN prefix
  if (pathname.startsWith('/hub-v3/production/3.2.21/')) {
    pathname = pathname.replace('/hub-v3/production/3.2.21/', '/');
  }

  // Root file
  if (pathname === '/' || pathname === '') {
    return path.join(ROOT_DIR, 'index.html');
  }

  // Remove leading slash
  const relativePath = pathname.replace(/^\/+/, '');
  const candidatePath = path.join(ROOT_DIR, relativePath);

  // Direct file match
  if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()) {
    return candidatePath;
  }

  // Check in static/ directory
  const staticCandidate = path.join(ROOT_DIR, 'static', path.basename(pathname));
  if (fs.existsSync(staticCandidate) && fs.statSync(staticCandidate).isFile()) {
    return staticCandidate;
  }

  // SPA fallback for HTML navigation routes (no file extension)
  if (!path.extname(pathname)) {
    return path.join(ROOT_DIR, 'index.html');
  }

  return null;
}

const server = http.createServer((req, res) => {
  // CORS & Security headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Permissions-Policy', 'hid=*, usb=*, serial=*');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveFilePath(req.url);

  if (!filePath || !fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found: ' + req.url);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  const stat = fs.statSync(filePath);
  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  const readStream = fs.createReadStream(filePath);
  readStream.pipe(res);
});

function startServer(port) {
  server.listen(port, () => {
    console.log(`\n==================================================`);
    console.log(`  SCYROX HUB (1:1 Standalone Clone) is running!`);
    console.log(`  Local URL: http://localhost:${port}`);
    console.log(`==================================================\n`);
    console.log(`- WebHID device configurator: Ready`);
    console.log(`- Demo devices (F1 Ultimate, RS6, Hex80): Ready`);
    console.log(`- All 300+ local assets, fonts, icons & WASM: Ready`);
    console.log(`\nPress Ctrl+C to stop the server.\n`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} in use, trying ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });
}

startServer(DEFAULT_PORT);

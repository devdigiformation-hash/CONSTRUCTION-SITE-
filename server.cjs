const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 7079;
const DIST_DIR = path.resolve(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4'
};

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  let filePath = path.join(DIST_DIR, pathname);

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      serveFile(filePath, res);
    } else {
      const indexPath = path.join(filePath, 'index.html');
      fs.stat(indexPath, (err2, stats2) => {
        if (!err2 && stats2.isFile()) {
          serveFile(indexPath, res);
        } else {
          const spaIndex = path.join(DIST_DIR, 'index.html');
          serveFile(spaIndex, res);
        }
      });
    }
  });
});

function serveFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  // Static asset caching strategy
  if (['.webp', '.jpg', '.jpeg', '.png', '.svg', '.woff', '.woff2', '.ttf'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  } else if (['.js', '.css'].includes(ext)) {
    res.setHeader('Cache-Control', 'public, max-age=86400');
  } else {
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  }

  res.setHeader('Content-Type', contentType);

  const stream = fs.createReadStream(filePath);

  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
    }
    res.end();
  });

  res.on('error', () => {
    stream.destroy();
  });

  res.on('close', () => {
    stream.destroy();
  });

  stream.pipe(res);
}

// Keep server alive & ignore client connection drops during scroll
process.on('uncaughtException', (err) => {
  if (err.code === 'EPIPE' || err.code === 'ECONNRESET' || err.code === 'ERR_STREAM_PREMATURE_CLOSE') {
    return;
  }
  console.error('Server error:', err);
});

process.on('unhandledRejection', () => {});

server.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` BuildRight Production Server Running at:`);
  console.log(` ➜ Local:   http://localhost:${PORT}/`);
  console.log(` ➜ Network: http://127.0.0.1:${PORT}/`);
  console.log(`=======================================================`);
});

// Standing heartbeat interval
setInterval(() => {}, 1000 * 60 * 60);

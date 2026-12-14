const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;
const BACKEND_TARGET = process.env.BACKEND_API_URL || 'http://66.116.227.217:3001';
const PUBLIC_ROOT = path.resolve(__dirname);
const BLOCKED_STATIC_FILES = new Set(['server.js', 'package.json', 'package-lock.json', 'render.yaml']);

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const CSP_POLICY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://unpkg.com",
  "style-src 'self' 'unsafe-inline' https://unpkg.com",
  "img-src 'self' data: blob: https://*.tile.openstreetmap.org https://unpkg.com https:",
  "connect-src 'self' https://api.open-meteo.com https://rmssystem.in ws: wss:",
  "font-src 'self' data:",
  "frame-ancestors 'none'",
  "base-uri 'self'",
].join('; ');

const setSecurityHeaders = (res, isHtmlOrDoc = false) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(self), geolocation=(self)');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  if (isHtmlOrDoc) {
    res.setHeader('Content-Security-Policy', CSP_POLICY);
  }
};

const server = http.createServer((req, res) => {
  let reqPath = (req.url || '/').split('?')[0];

  setSecurityHeaders(res, true);

  // Global CORS headers for API & preflight calls (including PATCH for AI config)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // 1. Live RMS Hardware Telemetry Proxy Endpoint
  if (reqPath === '/api/rms-live') {
    const rmsReq = https.get('https://rmssystem.in/CNP/load.php', {
      headers: { 'User-Agent': 'SmartKisan-Web/2.0' },
      timeout: 10000
    }, (remoteRes) => {
      let body = '';
      remoteRes.on('data', chunk => {
        if (body.length < 2 * 1024 * 1024) body += chunk;
      });
      remoteRes.on('end', () => {
        try {
          const trMatches = body.match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
          const data = [];
          for (let i = 1; i < trMatches.length; i++) {
            const tdMatches = trMatches[i].match(/<td[^>]*>([\s\S]*?)<\/td>/gi) || [];
            const cells = tdMatches.map(c => c.replace(/<[^>]+>/g, '').trim());
            if (cells.length >= 17 && cells[0]) {
              data.push({
                sNo: parseInt(cells[0], 10) || i,
                rmsNo: cells[1],
                imei: cells[2],
                simId: cells[3] || '',
                power: parseInt(cells[4], 10) || 0,
                motor: parseInt(cells[5], 10) || 0,
                error: cells[6] || '00',
                voltage: parseFloat(cells[7]) || 0.0,
                current: parseFloat(cells[8]) || 0.0,
                frequency: parseInt(cells[9], 10) || 0,
                kwh: parseFloat(cells[12]) || 0.0,
                lat: parseFloat(cells[14]) || 0.0,
                lng: parseFloat(cells[15]) || 0.0,
                gsm: parseInt(cells[16], 10) || 0,
                timestamp: cells[17] || ''
              });
            }
          }
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, count: data.length, rows: data }));
        } catch (parseErr) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'Failed to parse RMS telemetry response' }));
        }
      });
    });
    rmsReq.on('timeout', () => rmsReq.destroy(new Error('RMS upstream timeout')));
    rmsReq.on('error', () => {
      if (!res.headersSent) {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'RMS telemetry upstream unreachable' }));
      }
    });
    return;
  }

  // 2. Reverse Proxy for Backend APIs (forwards to same API as mobile app)
  if (reqPath.startsWith('/api/')) {
    try {
      const targetUrl = new URL(req.url, BACKEND_TARGET);
      const isHttps = targetUrl.protocol === 'https:';
      const transport = isHttps ? https : http;

      const forwardHeaders = { ...req.headers, host: targetUrl.host };
      delete forwardHeaders.origin;
      delete forwardHeaders.referer;

      const proxyReq = transport.request(targetUrl, {
        method: req.method,
        headers: forwardHeaders,
        timeout: 15000
      }, (proxyRes) => {
        const mergedHeaders = {
          ...proxyRes.headers,
          'access-control-allow-origin': '*',
          'access-control-allow-methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
          'access-control-allow-headers': 'Content-Type, Authorization, X-Requested-With'
        };
        res.writeHead(proxyRes.statusCode, mergedHeaders);
        proxyRes.pipe(res);
      });

      proxyReq.on('timeout', () => proxyReq.destroy(new Error('Upstream timeout')));
      proxyReq.on('error', (err) => {
        console.warn('[Proxy Error] Backend forwarding failed:', err.message);
        if (!res.headersSent) {
          res.writeHead(502, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Backend API service temporarily unavailable' }));
        }
      });

      req.pipe(proxyReq);
      return;
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Proxy request failed' }));
      return;
    }
  }

  // 3. Static File Serving (with traversal & sensitive file blocking)
  if (reqPath === '/') reqPath = '/index.html';

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(reqPath);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('Bad Request');
    return;
  }

  const normalizedRel = path.posix.normalize('/' + decodedPath).slice(1);
  const segments = normalizedRel.split('/').filter(Boolean);
  const isDotOrServerFile =
    segments.some((seg) => seg.startsWith('.') || seg === '..') ||
    BLOCKED_STATIC_FILES.has(normalizedRel.toLowerCase());

  if (isDotOrServerFile) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  const filePath = path.resolve(PUBLIC_ROOT, normalizedRel);
  if (filePath !== PUBLIC_ROOT && !filePath.startsWith(PUBLIC_ROOT + path.sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (!err && stats.isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    } else {
      const indexPath = path.join(PUBLIC_ROOT, 'index.html');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      fs.createReadStream(indexPath).pipe(res);
    }
  });
});

server.keepAliveTimeout = 65000;
server.headersTimeout = 66000;
server.requestTimeout = 30000;

server.listen(PORT, '0.0.0.0', () => {
  console.log(`SmartKisan Web Portal running on port ${PORT}`);
  console.log(`Backend API Proxy configured`);
  console.log(`Access at: http://localhost:${PORT}`);
});

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const db = require('./db');
const provider = require('./animeProvider');

const PORT = Number(process.env.PORT || 3000);
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.vtt': 'text/vtt; charset=utf-8',
  '.ico': 'image/x-icon'
};

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 256 * 1024) {
        reject(new Error('Payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function normalizeYouTubeId(input) {
  const str = String(input || '').trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(str)) return str;
  try {
    const parsed = new URL(str);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace(/^\//, '').slice(0, 11);
      if (/^[a-zA-Z0-9_-]{11}$/.test(id)) return id;
    }
    const v = parsed.searchParams.get('v');
    if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
    const match = parsed.pathname.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
  } catch {
    // Not a full URL
  }
  return null;
}

function validateSafeUrl(str) {
  try {
    const parsed = new URL(str);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function checkAdminAuth(req) {
  if (!ADMIN_KEY) return true;
  const provided = req.headers['x-admin-key'] || '';
  return provided === ADMIN_KEY;
}

function serveStaticFile(res, pathname) {
  const safePath = pathname === '/' ? '/index.html' : pathname;
  const resolved = path.resolve(PUBLIC_DIR, `.${safePath}`);
  if (!resolved.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      // SPA fallback to index.html for unknown non-API routes
      const indexFile = path.join(PUBLIC_DIR, 'index.html');
      fs.readFile(indexFile, (readErr, data) => {
        if (readErr) {
          res.writeHead(404);
          res.end('Not Found');
          return;
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(data);
      });
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

async function handleApi(req, res, urlObj) {
  const { pathname, searchParams } = urlObj;
  const method = req.method || 'GET';

  // Health & Config
  if (method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      app: 'OB ANIME',
      adminKeyRequired: Boolean(ADMIN_KEY),
      timestamp: new Date().toISOString()
    });
  }

  // Live Catalog: Seasonal
  if (method === 'GET' && pathname === '/api/anime/seasonal') {
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    const result = await provider.getSeasonalAnime(page);
    return sendJson(res, 200, result);
  }

  // Live Catalog: Top
  if (method === 'GET' && pathname === '/api/anime/top') {
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    const filter = searchParams.get('filter') || 'bypopularity';
    const result = await provider.getTopAnime(page, filter);
    return sendJson(res, 200, result);
  }

  // Live Catalog: Search
  if (method === 'GET' && pathname === '/api/anime/search') {
    const q = searchParams.get('q') || '';
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    const result = await provider.searchAnime(q, page);
    return sendJson(res, 200, result);
  }

  // Anime Episodes
  const epMatch = pathname.match(/^\/api\/anime\/(\d+)\/episodes$/);
  if (method === 'GET' && epMatch) {
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    const result = await provider.getAnimeEpisodes(epMatch[1], page);
    return sendJson(res, 200, result);
  }

  // Anime Full Details
  const detailMatch = pathname.match(/^\/api\/anime\/(\d+)$/);
  if (method === 'GET' && detailMatch) {
    const result = await provider.getAnimeDetails(detailMatch[1]);
    if (!result) return sendJson(res, 404, { error: 'Anime not found' });
    return sendJson(res, 200, result);
  }

  // Servers for specific Anime + Episode
  const srvMatch = pathname.match(/^\/api\/servers\/(\d+)\/(\d+)$/);
  if (method === 'GET' && srvMatch) {
    const servers = db.listServersForEpisode(srvMatch[1], srvMatch[2]);
    return sendJson(res, 200, { servers });
  }

  // Admin: List all servers
  if (method === 'GET' && pathname === '/api/admin/servers') {
    const servers = db.listAllServers(150);
    return sendJson(res, 200, { servers });
  }

  // Admin: Add new licensed server
  if (method === 'POST' && pathname === '/api/admin/servers') {
    if (!checkAdminAuth(req)) {
      return sendJson(res, 401, { error: 'Unauthorized: invalid X-Admin-Key' });
    }
    const body = await readJsonBody(req);
    const malId = Number(body.mal_id);
    const episodeNumber = Number(body.episode_number || 1);
    const language = String(body.language || '').toLowerCase();
    const mode = String(body.mode || '').toLowerCase();
    const streamType = String(body.stream_type || '').toLowerCase();
    const name = String(body.name || '').trim();
    let streamUrl = String(body.stream_url || '').trim();
    const subtitleUrl = String(body.subtitle_url || '').trim();

    if (!Number.isInteger(malId) || malId <= 0) {
      return sendJson(res, 400, { error: 'mal_id must be a positive integer' });
    }
    if (!Number.isInteger(episodeNumber) || episodeNumber <= 0) {
      return sendJson(res, 400, { error: 'episode_number must be a positive integer' });
    }
    if (!['ar', 'en', 'jp'].includes(language)) {
      return sendJson(res, 400, { error: 'language must be ar, en, or jp' });
    }
    if (!['sub', 'dub'].includes(mode)) {
      return sendJson(res, 400, { error: 'mode must be sub or dub' });
    }
    if (!['hls', 'mp4', 'youtube'].includes(streamType)) {
      return sendJson(res, 400, { error: 'stream_type must be hls, mp4, or youtube' });
    }
    if (!name) {
      return sendJson(res, 400, { error: 'name is required' });
    }

    if (streamType === 'youtube') {
      const ytId = normalizeYouTubeId(streamUrl);
      if (!ytId) {
        return sendJson(res, 400, { error: 'Invalid YouTube video URL or 11-char ID' });
      }
      streamUrl = ytId;
    } else if (!validateSafeUrl(streamUrl)) {
      return sendJson(res, 400, { error: 'stream_url must be a valid http(s) URL' });
    }

    if (subtitleUrl && !validateSafeUrl(subtitleUrl)) {
      return sendJson(res, 400, { error: 'subtitle_url must be a valid http(s) URL' });
    }

    const created = db.addServer({
      mal_id: malId,
      episode_number: episodeNumber,
      language,
      mode,
      name,
      stream_type: streamType,
      stream_url: streamUrl,
      subtitle_url: subtitleUrl,
      max_quality: body.max_quality || '1080p',
      region: body.region || 'Global CDN'
    });

    return sendJson(res, 201, { server: created });
  }

  // Admin: Delete server
  const delSrvMatch = pathname.match(/^\/api\/admin\/servers\/(\d+)$/);
  if (method === 'DELETE' && delSrvMatch) {
    if (!checkAdminAuth(req)) {
      return sendJson(res, 401, { error: 'Unauthorized: invalid X-Admin-Key' });
    }
    const ok = db.deleteServer(delSrvMatch[1]);
    if (!ok) return sendJson(res, 404, { error: 'Server not found' });
    return sendJson(res, 200, { deleted: true });
  }

  // Watchlist
  if (method === 'GET' && pathname === '/api/watchlist') {
    return sendJson(res, 200, { items: db.getWatchlist() });
  }
  if (method === 'POST' && pathname === '/api/watchlist') {
    const body = await readJsonBody(req);
    if (!Number.isInteger(Number(body.mal_id)) || Number(body.mal_id) <= 0) {
      return sendJson(res, 400, { error: 'Valid mal_id is required' });
    }
    const items = db.addToWatchlist(body);
    return sendJson(res, 200, { items });
  }
  const delWatchMatch = pathname.match(/^\/api\/watchlist\/(\d+)$/);
  if (method === 'DELETE' && delWatchMatch) {
    const items = db.removeFromWatchlist(delWatchMatch[1]);
    return sendJson(res, 200, { items });
  }

  // Watch History (Continue Watching)
  if (method === 'GET' && pathname === '/api/history') {
    return sendJson(res, 200, { items: db.getHistory(20) });
  }
  if (method === 'POST' && pathname === '/api/history') {
    const body = await readJsonBody(req);
    if (!Number.isInteger(Number(body.mal_id)) || Number(body.mal_id) <= 0) {
      return sendJson(res, 400, { error: 'Valid mal_id is required' });
    }
    const items = db.upsertHistory(body);
    return sendJson(res, 200, { items });
  }

  return sendJson(res, 404, { error: 'API endpoint not found' });
}

function createAppServer() {
  db.getDb();

  return http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

      // Basic security headers
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

      if (urlObj.pathname.startsWith('/api/')) {
        await handleApi(req, res, urlObj);
        return;
      }

      serveStaticFile(res, urlObj.pathname);
    } catch (err) {
      sendJson(res, 500, { error: err.message || 'Internal Server Error' });
    }
  });
}

if (require.main === module) {
  const server = createAppServer();
  server.listen(PORT, () => {
    console.log(`OB ANIME server running on http://localhost:${PORT}`);
  });
}

module.exports = { createAppServer };

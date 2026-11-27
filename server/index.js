const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');

const db = require('./db');
const provider = require('./animeProvider');
const streaming = require('./streamingService');
const subtitles = require('./subtitles');

const PORT = Number(process.env.PORT || 3000);
const ADMIN_KEY = process.env.ADMIN_KEY || '';
const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const MEDIA_DIR = path.resolve(process.env.MEDIA_DIR || path.join(__dirname, '..', 'media'));
const REQUIRE_MEDIA_TOKEN = process.env.REQUIRE_MEDIA_TOKEN === '1';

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
  '.srt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.m4s': 'video/iso.segment',
  '.m4v': 'video/mp4',
  '.webm': 'video/webm',
  '.m3u8': 'application/vnd.apple.mpegurl',
  '.ts': 'video/mp2t',
  '.mpd': 'application/dash+xml'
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
      if (raw.length > 1024 * 1024) {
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

function checkAdminAuth(req) {
  if (!ADMIN_KEY) return true;
  return (req.headers['x-admin-key'] || '') === ADMIN_KEY;
}

/**
 * Self-hosted direct media delivery with full HTTP Range Requests (206 Partial Content),
 * CORS headers for HLS.js / dash.js, and optional HMAC signed-token validation.
 */
function serveSelfHostedMedia(req, res, urlObj) {
  const relPath = decodeURIComponent(urlObj.pathname.replace(/^\/media\//, ''));
  const resolved = path.resolve(MEDIA_DIR, relPath);
  if (!resolved.startsWith(MEDIA_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  const obToken = urlObj.searchParams.get('ob_token');
  const obExp = urlObj.searchParams.get('ob_exp');
  if (REQUIRE_MEDIA_TOKEN || obToken || obExp) {
    if (!streaming.verifyStreamToken(urlObj.pathname, obToken, obExp)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Invalid or expired streaming token');
      return;
    }
  }

  fs.stat(resolved, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404);
      res.end('Media Not Found');
      return;
    }

    const ext = path.extname(resolved).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const fileSize = stat.size;
    const rangeHeader = req.headers.range;

    const commonHeaders = {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': ext === '.m3u8' || ext === '.mpd' ? 'public, max-age=5' : 'public, max-age=3600'
    };

    if (rangeHeader && /^bytes=\d*-\d*$/i.test(rangeHeader.trim())) {
      const [startStr, endStr] = rangeHeader.replace(/bytes=/i, '').split('-');
      let start = startStr ? parseInt(startStr, 10) : 0;
      let end = endStr ? parseInt(endStr, 10) : fileSize - 1;

      if (!startStr && endStr) {
        // Suffix byte range: bytes=-500
        start = Math.max(0, fileSize - parseInt(endStr, 10));
        end = fileSize - 1;
      }

      if (Number.isNaN(start) || Number.isNaN(end) || start >= fileSize || start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${fileSize}` });
        res.end();
        return;
      }

      end = Math.min(end, fileSize - 1);
      const chunkSize = end - start + 1;
      res.writeHead(206, {
        ...commonHeaders,
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Content-Length': chunkSize
      });
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      fs.createReadStream(resolved, { start, end }).pipe(res);
      return;
    }

    res.writeHead(200, {
      ...commonHeaders,
      'Content-Length': fileSize
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(resolved).pipe(res);
  });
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
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=300'
    });
    fs.createReadStream(resolved).pipe(res);
  });
}

async function handleApi(req, res, urlObj) {
  const { pathname, searchParams } = urlObj;
  const method = req.method || 'GET';
  const localOrigin = `http://${req.headers.host || `127.0.0.1:${PORT}`}`;

  // Health & Config
  if (method === 'GET' && pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'ok',
      app: 'OB ANIME',
      streamingEngine: 'multi-protocol-v2 (HLS/MP4/WebM/MPEG-DASH)',
      youtubeDependency: false,
      adminKeyRequired: Boolean(ADMIN_KEY),
      timestamp: new Date().toISOString()
    });
  }

  // ==================== LIVE ANIME CATALOG ====================
  if (method === 'GET' && pathname === '/api/anime/seasonal') {
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    return sendJson(res, 200, await provider.getSeasonalAnime(page));
  }

  if (method === 'GET' && pathname === '/api/anime/top') {
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    return sendJson(res, 200, await provider.getTopAnime(page));
  }

  if (method === 'GET' && pathname === '/api/anime/search') {
    const q = searchParams.get('q') || '';
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    return sendJson(res, 200, await provider.searchAnime(q, page));
  }

  const seasonsMatch = pathname.match(/^\/api\/anime\/(\d+)\/seasons$/);
  if (method === 'GET' && seasonsMatch) {
    return sendJson(res, 200, { seasons: db.listSeasonsForAnime(seasonsMatch[1]) });
  }

  const epMatch = pathname.match(/^\/api\/anime\/(\d+)\/episodes$/);
  if (method === 'GET' && epMatch) {
    const page = Math.max(1, Number(searchParams.get('page') || 1));
    const season = Math.max(1, Number(searchParams.get('season') || 1));
    const result = await provider.getAnimeEpisodes(epMatch[1], page);
    const progressRows = db.getAllProgressForAnime(epMatch[1], season);
    const progMap = new Map(progressRows.map((p) => [p.episode_number, p]));

    const items = (result.items || []).map((ep) => {
      const p = progMap.get(ep.number);
      const srcCount = db.listSourcesForEpisode(epMatch[1], season, ep.number, { onlyEnabled: true }).length;
      return {
        ...ep,
        season_number: season,
        sources_count: srcCount,
        progress_sec: p ? p.progress_sec : 0,
        duration_sec: p ? p.duration_sec : 0,
        completed: p ? Boolean(p.completed) : false
      };
    });
    return sendJson(res, 200, { ...result, season, items });
  }

  const detailMatch = pathname.match(/^\/api\/anime\/(\d+)$/);
  if (method === 'GET' && detailMatch) {
    const result = await provider.getAnimeDetails(detailMatch[1]);
    if (!result) return sendJson(res, 404, { error: 'Anime not found' });
    db.upsertAnimeRecord(result.item);
    return sendJson(res, 200, {
      ...result,
      seasons: db.listSeasonsForAnime(detailMatch[1])
    });
  }

  // ==================== SECURE EPISODE PLAYBACK API ====================
  const playbackMatch = pathname.match(/^\/api\/episodes\/(\d+)\/(\d+)\/(\d+)\/playback$/);
  if (method === 'GET' && playbackMatch) {
    const [, malId, seasonNum, epNum] = playbackMatch;
    const payload = streaming.buildEpisodePlayback(malId, seasonNum, epNum);
    return sendJson(res, 200, payload);
  }

  // Serve WebVTT subtitle track (automatically converts SRT -> WebVTT)
  const subVttMatch = pathname.match(/^\/api\/subtitles\/(\d+)\.vtt$/);
  if (method === 'GET' && subVttMatch) {
    const track = db.getSubtitleById(subVttMatch[1]);
    if (!track) {
      res.writeHead(404);
      res.end('Subtitle not found');
      return;
    }
    try {
      const vtt = await subtitles.resolveTrackToWebVtt(track);
      res.writeHead(200, {
        'Content-Type': 'text/vtt; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'public, max-age=300'
      });
      res.end(vtt);
    } catch (err) {
      res.writeHead(502, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Failed to load subtitle: ${err.message}`);
    }
    return;
  }

  // ==================== WATCH PROGRESS & HISTORY ====================
  const progMatch = pathname.match(/^\/api\/progress\/(\d+)\/(\d+)\/(\d+)$/);
  if (method === 'GET' && progMatch) {
    const [, malId, seasonNum, epNum] = progMatch;
    const progress = db.getEpisodeProgress(malId, seasonNum, epNum) || { progress_sec: 0, duration_sec: 0, completed: 0 };
    return sendJson(res, 200, { progress });
  }

  if (method === 'POST' && pathname === '/api/progress') {
    const body = await readJsonBody(req);
    const malId = Number(body.anime_mal_id || body.mal_id);
    if (!Number.isInteger(malId) || malId <= 0) {
      return sendJson(res, 400, { error: 'Valid anime_mal_id is required' });
    }
    const saved = db.upsertProgress(body);
    return sendJson(res, 200, { progress: saved, history: db.getHistory(20) });
  }

  if (method === 'GET' && pathname === '/api/history') {
    return sendJson(res, 200, { items: db.getHistory(20) });
  }
  if (method === 'POST' && pathname === '/api/history') {
    const body = await readJsonBody(req);
    const malId = Number(body.anime_mal_id || body.mal_id);
    if (!Number.isInteger(malId) || malId <= 0) {
      return sendJson(res, 400, { error: 'Valid mal_id is required' });
    }
    db.upsertProgress(body);
    return sendJson(res, 200, { items: db.getHistory(20) });
  }

  // ==================== WATCHLIST ====================
  if (method === 'GET' && pathname === '/api/watchlist') {
    return sendJson(res, 200, { items: db.getWatchlist() });
  }
  if (method === 'POST' && pathname === '/api/watchlist') {
    const body = await readJsonBody(req);
    if (!Number.isInteger(Number(body.mal_id)) || Number(body.mal_id) <= 0) {
      return sendJson(res, 400, { error: 'Valid mal_id is required' });
    }
    return sendJson(res, 200, { items: db.addToWatchlist(body) });
  }
  const delWatchMatch = pathname.match(/^\/api\/watchlist\/(\d+)$/);
  if (method === 'DELETE' && delWatchMatch) {
    return sendJson(res, 200, { items: db.removeFromWatchlist(delWatchMatch[1]) });
  }

  // ==================== ADMIN: STREAMING PROVIDERS ====================
  if (method === 'GET' && pathname === '/api/admin/providers') {
    return sendJson(res, 200, { providers: db.listProviders() });
  }
  if (method === 'POST' && pathname === '/api/admin/providers') {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    const allowedTypes = ['hls', 'mp4', 'webm', 'dash', 'cdn', 'self_hosted', 'authorized'];
    if (!body.name || !allowedTypes.includes(body.provider_type)) {
      return sendJson(res, 400, { error: 'Valid name and provider_type are required' });
    }
    const created = db.createProvider(body);
    return sendJson(res, 201, { provider: created });
  }
  const patchProvMatch = pathname.match(/^\/api\/admin\/providers\/(\d+)$/);
  if ((method === 'PATCH' || method === 'PUT') && patchProvMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    const updated = db.updateProvider(patchProvMatch[1], body);
    if (!updated) return sendJson(res, 404, { error: 'Provider not found' });
    return sendJson(res, 200, { provider: updated });
  }
  if (method === 'DELETE' && patchProvMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const ok = db.deleteProvider(patchProvMatch[1]);
    if (!ok) return sendJson(res, 404, { error: 'Provider not found' });
    return sendJson(res, 200, { deleted: true });
  }

  // ==================== ADMIN: SEASONS & EPISODE TIMESTAMPS ====================
  if (method === 'POST' && pathname === '/api/admin/seasons') {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    if (!body.anime_mal_id || !body.season_number) {
      return sendJson(res, 400, { error: 'anime_mal_id and season_number required' });
    }
    const season = db.upsertSeason(body.anime_mal_id, body.season_number, body.title, body.episode_count);
    return sendJson(res, 201, { season });
  }

  const epMetaMatch = pathname.match(/^\/api\/admin\/episodes\/(\d+)\/(\d+)\/(\d+)$/);
  if (method === 'PUT' && epMetaMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    const updated = db.updateEpisodeMetadata(epMetaMatch[1], epMetaMatch[2], epMetaMatch[3], body);
    return sendJson(res, 200, { episode: updated });
  }

  // ==================== ADMIN: STREAMING SOURCES ====================
  if (method === 'GET' && pathname === '/api/admin/sources') {
    const sources = db.listAllSources({
      mal_id: searchParams.get('mal_id'),
      provider_id: searchParams.get('provider_id'),
      stream_type: searchParams.get('stream_type'),
      limit: searchParams.get('limit')
    });
    return sendJson(res, 200, { sources });
  }

  if (method === 'POST' && pathname === '/api/admin/sources') {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    const malId = Number(body.anime_mal_id || body.mal_id);
    const streamType = String(body.stream_type || '').toLowerCase();
    const language = String(body.language || 'ar').toLowerCase();
    const mode = String(body.mode || 'sub').toLowerCase();

    if (!Number.isInteger(malId) || malId <= 0) {
      return sendJson(res, 400, { error: 'anime_mal_id must be a positive integer' });
    }
    if (!['hls', 'mp4', 'webm', 'dash'].includes(streamType)) {
      return sendJson(res, 400, { error: 'stream_type must be hls, mp4, webm, or dash (YouTube is not allowed)' });
    }
    if (!['ar', 'en', 'jp'].includes(language)) {
      return sendJson(res, 400, { error: 'language must be ar, en, or jp' });
    }
    if (!['sub', 'dub'].includes(mode)) {
      return sendJson(res, 400, { error: 'mode must be sub or dub' });
    }
    if (!body.name || !String(body.name).trim()) {
      return sendJson(res, 400, { error: 'name is required' });
    }
    if (!streaming.isAllowedStreamUrl(body.stream_url)) {
      return sendJson(res, 400, { error: 'stream_url must be a valid direct/CDN http(s) or /media/ URL (YouTube URLs are rejected)' });
    }

    const created = db.createSource({ ...body, anime_mal_id: malId, stream_type: streamType, language, mode });
    return sendJson(res, 201, { source: created });
  }

  const srcTestMatch = pathname.match(/^\/api\/admin\/sources\/(\d+)\/test$/);
  if (method === 'POST' && srcTestMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const src = db.getSourceById(srcTestMatch[1]);
    if (!src) return sendJson(res, 404, { error: 'Source not found' });
    const report = await streaming.testSourceAvailability(src, localOrigin);
    return sendJson(res, 200, { report, source: db.getSourceById(src.id) });
  }

  const srcToggleMatch = pathname.match(/^\/api\/admin\/sources\/(\d+)\/toggle$/);
  if (method === 'PATCH' && srcToggleMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    const updated = db.toggleSourceEnabled(srcToggleMatch[1], body.is_enabled);
    if (!updated) return sendJson(res, 404, { error: 'Source not found' });
    return sendJson(res, 200, { source: updated });
  }

  const srcDefaultMatch = pathname.match(/^\/api\/admin\/sources\/(\d+)\/default$/);
  if (method === 'PATCH' && srcDefaultMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const updated = db.setDefaultSource(srcDefaultMatch[1]);
    if (!updated) return sendJson(res, 404, { error: 'Source not found' });
    return sendJson(res, 200, { source: updated });
  }

  const srcIdMatch = pathname.match(/^\/api\/admin\/sources\/(\d+)$/);
  if (method === 'PUT' && srcIdMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    if (body.stream_url !== undefined && !streaming.isAllowedStreamUrl(body.stream_url)) {
      return sendJson(res, 400, { error: 'Invalid or disallowed stream_url' });
    }
    if (body.stream_type !== undefined && !['hls', 'mp4', 'webm', 'dash'].includes(body.stream_type)) {
      return sendJson(res, 400, { error: 'stream_type must be hls, mp4, webm, or dash' });
    }
    const updated = db.updateSource(srcIdMatch[1], body);
    if (!updated) return sendJson(res, 404, { error: 'Source not found' });
    return sendJson(res, 200, { source: updated });
  }

  if (method === 'DELETE' && srcIdMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const ok = db.deleteSource(srcIdMatch[1]);
    if (!ok) return sendJson(res, 404, { error: 'Source not found' });
    return sendJson(res, 200, { deleted: true });
  }

  // ==================== ADMIN: SUBTITLES ====================
  if (method === 'GET' && pathname === '/api/admin/subtitles') {
    return sendJson(res, 200, { subtitles: db.listAllSubtitles(searchParams.get('mal_id')) });
  }

  if (method === 'POST' && pathname === '/api/admin/subtitles') {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const body = await readJsonBody(req);
    const malId = Number(body.anime_mal_id || body.mal_id);
    if (!Number.isInteger(malId) || malId <= 0) {
      return sendJson(res, 400, { error: 'Valid anime_mal_id is required' });
    }
    const format = String(body.format || 'vtt').toLowerCase();
    if (!['vtt', 'srt'].includes(format)) {
      return sendJson(res, 400, { error: 'format must be vtt or srt' });
    }
    if (!body.source_url && !body.content) {
      return sendJson(res, 400, { error: 'Either source_url or inline subtitle content is required' });
    }
    const created = db.createSubtitle({ ...body, anime_mal_id: malId, format });
    return sendJson(res, 201, {
      subtitle: {
        ...created,
        vtt_url: `./api/subtitles/${created.id}.vtt`
      }
    });
  }

  const delSubMatch = pathname.match(/^\/api\/admin\/subtitles\/(\d+)$/);
  if (method === 'DELETE' && delSubMatch) {
    if (!checkAdminAuth(req)) return sendJson(res, 401, { error: 'Unauthorized' });
    const ok = db.deleteSubtitle(delSubMatch[1]);
    if (!ok) return sendJson(res, 404, { error: 'Subtitle not found' });
    return sendJson(res, 200, { deleted: true });
  }

  return sendJson(res, 404, { error: 'API endpoint not found' });
}

function createAppServer() {
  db.getDb();

  return http.createServer(async (req, res) => {
    try {
      const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');

      if (urlObj.pathname.startsWith('/api/')) {
        await handleApi(req, res, urlObj);
        return;
      }

      if (urlObj.pathname.startsWith('/media/')) {
        serveSelfHostedMedia(req, res, urlObj);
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
    console.log(`OB ANIME streaming server running on http://localhost:${PORT}`);
  });
}

module.exports = { createAppServer };

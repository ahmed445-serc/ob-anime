/**
 * Modular Streaming Sources Service.
 *
 * Responsibilities:
 * - Resolves episode playback payloads securely from SQLite (zero hardcoded URLs in frontend).
 * - Signs media URLs with expiring HMAC-SHA256 access tokens for CDN / self-hosted protection.
 * - Tests real availability and latency of HLS (.m3u8), MPEG-DASH (.mpd), and MP4/WebM sources.
 * - Never relies on YouTube or proxies large external video streams through Node.js.
 */

const crypto = require('node:crypto');
const { URL } = require('node:url');
const db = require('./db');

const DEFAULT_SIGNING_SECRET = process.env.STREAM_SIGNING_SECRET || 'ob-anime-local-stream-secret-change-in-prod';

function computeToken(resourcePath, expUnix, secret) {
  return crypto
    .createHmac('sha256', secret || DEFAULT_SIGNING_SECRET)
    .update(`${resourcePath}:${expUnix}`)
    .digest('base64url');
}

function signStreamUrl(rawUrl, ttlSec = 3600, customSecret = '') {
  const exp = Math.floor(Date.now() / 1000) + Math.max(60, Number(ttlSec) || 3600);
  const secret = customSecret || DEFAULT_SIGNING_SECRET;

  // Support both relative self-hosted (/media/...) and absolute CDN (https://...) URLs
  if (rawUrl.startsWith('/')) {
    const parsed = new URL(rawUrl, 'http://localhost');
    const token = computeToken(parsed.pathname, exp, secret);
    parsed.searchParams.set('ob_exp', String(exp));
    parsed.searchParams.set('ob_token', token);
    return `${parsed.pathname}${parsed.search}`;
  }

  const parsed = new URL(rawUrl);
  const token = computeToken(parsed.pathname, exp, secret);
  parsed.searchParams.set('ob_exp', String(exp));
  parsed.searchParams.set('ob_token', token);
  return parsed.toString();
}

function verifyStreamToken(pathname, token, expStr, customSecret = '') {
  const exp = Number(expStr);
  if (!token || !Number.isFinite(exp)) return false;
  if (exp < Math.floor(Date.now() / 1000)) return false;

  const expected = computeToken(pathname, exp, customSecret || DEFAULT_SIGNING_SECRET);
  const a = Buffer.from(String(token));
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function isAllowedStreamUrl(rawUrl) {
  const str = String(rawUrl || '').trim();
  if (!str) return false;
  // Disallow YouTube URLs as primary streaming sources
  if (/(^|\/\/|\.)(youtube\.com|youtu\.be|youtube-nocookie\.com)(\/|$)/i.test(str)) {
    return false;
  }
  // Allow self-hosted relative /media/ paths
  if (str.startsWith('/media/')) return true;
  try {
    const parsed = new URL(str);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Builds the complete secure playback response for an anime episode.
 */
function buildEpisodePlayback(malId, seasonNumber = 1, episodeNumber = 1) {
  const mId = Number(malId);
  const sNum = Math.max(1, Number(seasonNumber) || 1);
  const eNum = Math.max(1, Number(episodeNumber) || 1);

  const episode = db.getEpisodeRecord(mId, sNum, eNum) || {
    anime_mal_id: mId,
    season_number: sNum,
    episode_number: eNum,
    title: `Episode ${eNum}`,
    duration_sec: 1440,
    intro_start_sec: 5,
    intro_end_sec: 90,
    outro_start_sec: 1320,
    outro_end_sec: 1440
  };

  const rawSources = db.listSourcesForEpisode(mId, sNum, eNum, { onlyEnabled: true });
  const sources = rawSources.map((src) => {
    const needsSign = Boolean(src.requires_token || src.provider_requires_signed);
    const playbackUrl = needsSign
      ? signStreamUrl(src.stream_url, src.token_ttl_sec || 3600, src.provider_signing_secret || '')
      : src.stream_url;

    return {
      id: src.id,
      name: src.name,
      provider_id: src.provider_id,
      provider_name: src.provider_name || 'Authorized Stream',
      provider_type: src.provider_type || src.stream_type,
      stream_type: src.stream_type,
      playback_url: playbackUrl,
      language: src.language,
      mode: src.mode,
      max_quality: src.max_quality,
      priority: src.priority,
      is_default: Boolean(src.is_default),
      signed: needsSign,
      last_status: src.last_status,
      last_latency_ms: src.last_latency_ms
    };
  });

  const rawSubtitles = db.listSubtitlesForEpisode(mId, sNum, eNum);
  const subtitles = rawSubtitles.map((sub) => ({
    id: sub.id,
    language: sub.language,
    label: sub.label,
    format: sub.format,
    is_default: Boolean(sub.is_default),
    vtt_url: `./api/subtitles/${sub.id}.vtt`
  }));

  const progress = db.getEpisodeProgress(mId, sNum, eNum) || {
    progress_sec: 0,
    duration_sec: 0,
    completed: 0
  };

  return {
    episode: {
      anime_mal_id: mId,
      season_number: sNum,
      episode_number: eNum,
      title: episode.title,
      duration_sec: episode.duration_sec,
      intro_start_sec: episode.intro_start_sec,
      intro_end_sec: episode.intro_end_sec,
      outro_start_sec: episode.outro_start_sec,
      outro_end_sec: episode.outro_end_sec
    },
    sources,
    subtitles,
    progress: {
      progress_sec: Number(progress.progress_sec || 0),
      duration_sec: Number(progress.duration_sec || 0),
      completed: Boolean(progress.completed)
    }
  };
}

/**
 * Tests real stream source availability (HLS manifest, MPEG-DASH MPD, or MP4/WebM Range).
 */
async function testSourceAvailability(source, localOrigin = 'http://127.0.0.1:3000') {
  const started = Date.now();
  const needsSign = Boolean(source.requires_token || source.provider_requires_signed);
  let targetUrl = needsSign
    ? signStreamUrl(source.stream_url, 300, source.provider_signing_secret || '')
    : source.stream_url;

  if (targetUrl.startsWith('/')) {
    targetUrl = `${localOrigin}${targetUrl}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);

  try {
    const headers = { 'User-Agent': 'OB-ANIME-HealthCheck/1.0' };
    if (source.stream_type === 'mp4' || source.stream_type === 'webm') {
      headers.Range = 'bytes=0-1023';
    }

    const res = await fetch(targetUrl, { method: 'GET', headers, signal: controller.signal });
    const latencyMs = Date.now() - started;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    const acceptRanges = res.headers.get('accept-ranges') || '';

    if (res.status !== 200 && res.status !== 206) {
      db.updateSourceHealth(source.id, 'offline', latencyMs);
      return { ok: false, status: 'offline', http_status: res.status, latency_ms: latencyMs, detail: `HTTP ${res.status}` };
    }

    if (source.stream_type === 'hls') {
      const body = (await res.text()).slice(0, 512);
      const validHls = body.includes('#EXTM3U');
      const status = validHls ? 'online' : 'offline';
      db.updateSourceHealth(source.id, status, latencyMs);
      return {
        ok: validHls,
        status,
        http_status: res.status,
        latency_ms: latencyMs,
        detail: validHls ? 'Valid HLS #EXTM3U manifest' : 'Response is not a valid HLS playlist'
      };
    }

    if (source.stream_type === 'dash') {
      const body = (await res.text()).slice(0, 1024);
      const validDash = /<MPD\b/i.test(body);
      const status = validDash ? 'online' : 'offline';
      db.updateSourceHealth(source.id, status, latencyMs);
      return {
        ok: validDash,
        status,
        http_status: res.status,
        latency_ms: latencyMs,
        detail: validDash ? 'Valid MPEG-DASH MPD manifest' : 'Response is not a valid DASH MPD'
      };
    }

    // MP4 / WebM direct check
    const buf = await res.arrayBuffer();
    const validMedia = buf.byteLength > 0 && (res.status === 206 || contentType.includes('video/') || contentType.includes('octet-stream'));
    const status = validMedia ? 'online' : 'offline';
    db.updateSourceHealth(source.id, status, latencyMs);
    return {
      ok: validMedia,
      status,
      http_status: res.status,
      latency_ms: latencyMs,
      accept_ranges: acceptRanges,
      detail: validMedia ? `Direct stream reachable (${contentType || 'video'})` : 'Unexpected media response'
    };
  } catch (err) {
    const latencyMs = Date.now() - started;
    db.updateSourceHealth(source.id, 'offline', latencyMs);
    return { ok: false, status: 'offline', http_status: 0, latency_ms: latencyMs, detail: err.message };
  } finally {
    clearTimeout(timer);
  }
}

module.exports = {
  signStreamUrl,
  verifyStreamToken,
  isAllowedStreamUrl,
  buildEpisodePlayback,
  testSourceAvailability
};

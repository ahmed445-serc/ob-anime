const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'ob_anime.db');

let dbInstance = null;

function getDb() {
  if (dbInstance) return dbInstance;

  if (DB_PATH !== ':memory:') {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS anime (
      mal_id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      title_en TEXT DEFAULT '',
      title_jp TEXT DEFAULT '',
      title_ar TEXT DEFAULT '',
      poster_url TEXT DEFAULT '',
      banner_url TEXT DEFAULT '',
      synopsis TEXT DEFAULT '',
      year INTEGER DEFAULT 0,
      score REAL DEFAULT 0,
      status TEXT DEFAULT 'Unknown',
      updated_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS seasons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      anime_mal_id INTEGER NOT NULL,
      season_number INTEGER NOT NULL DEFAULT 1,
      title TEXT NOT NULL DEFAULT 'Season 1',
      episode_count INTEGER DEFAULT 12,
      created_at INTEGER NOT NULL DEFAULT (unixepoch()),
      UNIQUE(anime_mal_id, season_number)
    );

    CREATE TABLE IF NOT EXISTS episodes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      season_id INTEGER,
      anime_mal_id INTEGER NOT NULL,
      season_number INTEGER NOT NULL DEFAULT 1,
      episode_number INTEGER NOT NULL DEFAULT 1,
      title TEXT DEFAULT '',
      duration_sec INTEGER DEFAULT 1440,
      intro_start_sec INTEGER DEFAULT 5,
      intro_end_sec INTEGER DEFAULT 90,
      outro_start_sec INTEGER DEFAULT 1320,
      outro_end_sec INTEGER DEFAULT 1440,
      created_at INTEGER NOT NULL DEFAULT (unixepoch()),
      UNIQUE(anime_mal_id, season_number, episode_number),
      FOREIGN KEY (season_id) REFERENCES seasons(id) ON DELETE SET NULL
    );

    CREATE TABLE IF NOT EXISTS streaming_providers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      provider_type TEXT NOT NULL CHECK(provider_type IN ('hls', 'mp4', 'webm', 'dash', 'cdn', 'self_hosted', 'authorized')),
      base_domain TEXT DEFAULT '',
      signing_secret TEXT DEFAULT '',
      requires_signed_url INTEGER NOT NULL DEFAULT 0,
      is_enabled INTEGER NOT NULL DEFAULT 1,
      priority INTEGER NOT NULL DEFAULT 10,
      created_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS streaming_sources (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      episode_id INTEGER,
      anime_mal_id INTEGER NOT NULL,
      season_number INTEGER NOT NULL DEFAULT 1,
      episode_number INTEGER NOT NULL DEFAULT 1,
      provider_id INTEGER,
      name TEXT NOT NULL,
      stream_type TEXT NOT NULL CHECK(stream_type IN ('hls', 'mp4', 'webm', 'dash')),
      stream_url TEXT NOT NULL,
      language TEXT NOT NULL DEFAULT 'ar' CHECK(language IN ('ar', 'en', 'jp')),
      mode TEXT NOT NULL DEFAULT 'sub' CHECK(mode IN ('sub', 'dub')),
      max_quality TEXT NOT NULL DEFAULT '1080p',
      priority INTEGER NOT NULL DEFAULT 10,
      is_default INTEGER NOT NULL DEFAULT 0,
      is_enabled INTEGER NOT NULL DEFAULT 1,
      requires_token INTEGER NOT NULL DEFAULT 0,
      token_ttl_sec INTEGER NOT NULL DEFAULT 3600,
      last_status TEXT NOT NULL DEFAULT 'unknown' CHECK(last_status IN ('unknown', 'online', 'offline')),
      last_latency_ms INTEGER DEFAULT NULL,
      last_checked_at INTEGER DEFAULT NULL,
      created_at INTEGER NOT NULL DEFAULT (unixepoch()),
      FOREIGN KEY (episode_id) REFERENCES episodes(id) ON DELETE SET NULL,
      FOREIGN KEY (provider_id) REFERENCES streaming_providers(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_sources_ep
      ON streaming_sources(anime_mal_id, season_number, episode_number, is_enabled, is_default, priority);

    CREATE TABLE IF NOT EXISTS subtitle_tracks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      episode_id INTEGER,
      anime_mal_id INTEGER NOT NULL,
      season_number INTEGER NOT NULL DEFAULT 1,
      episode_number INTEGER NOT NULL DEFAULT 1,
      language TEXT NOT NULL DEFAULT 'ar',
      label TEXT NOT NULL DEFAULT 'العربية',
      format TEXT NOT NULL DEFAULT 'vtt' CHECK(format IN ('vtt', 'srt')),
      source_url TEXT DEFAULT '',
      content TEXT DEFAULT '',
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL DEFAULT (unixepoch()),
      FOREIGN KEY (episode_id) REFERENCES episodes(id) ON DELETE SET NULL
    );

    CREATE INDEX IF NOT EXISTS idx_subtitles_ep
      ON subtitle_tracks(anime_mal_id, season_number, episode_number);

    CREATE TABLE IF NOT EXISTS watch_progress (
      anime_mal_id INTEGER NOT NULL,
      season_number INTEGER NOT NULL DEFAULT 1,
      episode_number INTEGER NOT NULL DEFAULT 1,
      progress_sec REAL NOT NULL DEFAULT 0,
      duration_sec REAL NOT NULL DEFAULT 0,
      completed INTEGER NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
      PRIMARY KEY (anime_mal_id, season_number, episode_number)
    );

    CREATE TABLE IF NOT EXISTS playback_history (
      mal_id INTEGER PRIMARY KEY,
      season_number INTEGER NOT NULL DEFAULT 1,
      episode_number INTEGER NOT NULL DEFAULT 1,
      title TEXT NOT NULL,
      poster_url TEXT DEFAULT '',
      progress_sec REAL NOT NULL DEFAULT 0,
      duration_sec REAL NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS watchlist (
      mal_id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      title_ar TEXT DEFAULT '',
      poster_url TEXT DEFAULT '',
      score REAL DEFAULT 0,
      year INTEGER DEFAULT 0,
      episodes INTEGER DEFAULT 0,
      added_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS api_cache (
      cache_key TEXT PRIMARY KEY,
      payload TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );
  `);

  seedDefaultProviders(db);
  dbInstance = db;
  return db;
}

/**
 * Seeds legitimate, non-YouTube streaming providers into streaming_providers on first run.
 * Does NOT hardcode any fake/sample video URLs into streaming_sources.
 */
function seedDefaultProviders(db) {
  const row = db.prepare('SELECT COUNT(*) AS cnt FROM streaming_providers').get();
  if (row && row.cnt > 0) return;

  const insert = db.prepare(`
    INSERT INTO streaming_providers
      (slug, name, provider_type, base_domain, requires_signed_url, is_enabled, priority)
    VALUES (?, ?, ?, ?, ?, 1, ?)
  `);

  const providers = [
    ['hls-cdn', 'OB HLS Adaptive CDN', 'hls', '', 0, 1],
    ['direct-mp4', 'Direct MP4 / WebM Delivery', 'mp4', '', 0, 2],
    ['mpeg-dash', 'MPEG-DASH Adaptive Stream', 'dash', '', 0, 3],
    ['self-hosted-nginx', 'Self-Hosted Nginx HLS/MP4', 'self_hosted', '', 1, 4],
    ['authorized-cdn', 'Authorized Cloud CDN (Signed)', 'cdn', '', 1, 5]
  ];

  for (const p of providers) {
    insert.run(...p);
  }
}

// ==================== ANIME, SEASONS, EPISODES ====================
function upsertAnimeRecord(anime) {
  const db = getDb();
  const malId = Number(anime.mal_id);
  if (!Number.isInteger(malId) || malId <= 0) return null;
  db.prepare(`
    INSERT INTO anime (mal_id, title, title_en, title_jp, title_ar, poster_url, banner_url, synopsis, year, score, status, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, unixepoch())
    ON CONFLICT(mal_id) DO UPDATE SET
      title = excluded.title,
      title_en = excluded.title_en,
      title_jp = excluded.title_jp,
      title_ar = excluded.title_ar,
      poster_url = excluded.poster_url,
      banner_url = excluded.banner_url,
      synopsis = excluded.synopsis,
      year = excluded.year,
      score = excluded.score,
      status = excluded.status,
      updated_at = unixepoch()
  `).run(
    malId,
    String(anime.title || `Anime #${malId}`),
    String(anime.title_english || anime.title_en || ''),
    String(anime.title_japanese || anime.title_jp || ''),
    String(anime.title_ar || ''),
    String(anime.poster_url || ''),
    String(anime.banner_url || ''),
    String(anime.synopsis || ''),
    Number(anime.year || 0),
    Number(anime.score || 0),
    String(anime.status || 'Unknown')
  );
  return db.prepare('SELECT * FROM anime WHERE mal_id = ?').get(malId);
}

function ensureSeasonAndEpisode(malId, seasonNumber = 1, episodeNumber = 1, meta = {}) {
  const db = getDb();
  const mId = Number(malId);
  const sNum = Math.max(1, Number(seasonNumber) || 1);
  const eNum = Math.max(1, Number(episodeNumber) || 1);

  db.prepare(`
    INSERT OR IGNORE INTO seasons (anime_mal_id, season_number, title, episode_count)
    VALUES (?, ?, ?, ?)
  `).run(mId, sNum, meta.season_title || `Season ${sNum}`, Number(meta.episode_count || 12));

  const season = db
    .prepare('SELECT * FROM seasons WHERE anime_mal_id = ? AND season_number = ?')
    .get(mId, sNum);

  db.prepare(`
    INSERT OR IGNORE INTO episodes
      (season_id, anime_mal_id, season_number, episode_number, title, duration_sec, intro_start_sec, intro_end_sec, outro_start_sec, outro_end_sec)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    season.id,
    mId,
    sNum,
    eNum,
    meta.title || `Episode ${eNum}`,
    Number(meta.duration_sec || 1440),
    Number(meta.intro_start_sec ?? 5),
    Number(meta.intro_end_sec ?? 90),
    Number(meta.outro_start_sec ?? 1320),
    Number(meta.outro_end_sec ?? 1440)
  );

  return db
    .prepare('SELECT * FROM episodes WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?')
    .get(mId, sNum, eNum);
}

function listSeasonsForAnime(malId) {
  const db = getDb();
  const rows = db
    .prepare('SELECT * FROM seasons WHERE anime_mal_id = ? ORDER BY season_number ASC')
    .all(Number(malId));
  if (rows.length > 0) return rows;
  return [{ id: 0, anime_mal_id: Number(malId), season_number: 1, title: 'Season 1', episode_count: 12 }];
}

function upsertSeason(malId, seasonNumber, title, episodeCount = 12) {
  const db = getDb();
  db.prepare(`
    INSERT INTO seasons (anime_mal_id, season_number, title, episode_count)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(anime_mal_id, season_number) DO UPDATE SET
      title = excluded.title,
      episode_count = excluded.episode_count
  `).run(Number(malId), Number(seasonNumber), String(title || `Season ${seasonNumber}`), Number(episodeCount || 12));
  return db
    .prepare('SELECT * FROM seasons WHERE anime_mal_id = ? AND season_number = ?')
    .get(Number(malId), Number(seasonNumber));
}

function updateEpisodeMetadata(malId, seasonNumber, episodeNumber, patch) {
  const db = getDb();
  const ep = ensureSeasonAndEpisode(malId, seasonNumber, episodeNumber);
  db.prepare(`
    UPDATE episodes SET
      title = ?,
      duration_sec = ?,
      intro_start_sec = ?,
      intro_end_sec = ?,
      outro_start_sec = ?,
      outro_end_sec = ?
    WHERE id = ?
  `).run(
    patch.title !== undefined ? String(patch.title) : ep.title,
    patch.duration_sec !== undefined ? Number(patch.duration_sec) : ep.duration_sec,
    patch.intro_start_sec !== undefined ? Number(patch.intro_start_sec) : ep.intro_start_sec,
    patch.intro_end_sec !== undefined ? Number(patch.intro_end_sec) : ep.intro_end_sec,
    patch.outro_start_sec !== undefined ? Number(patch.outro_start_sec) : ep.outro_start_sec,
    patch.outro_end_sec !== undefined ? Number(patch.outro_end_sec) : ep.outro_end_sec,
    ep.id
  );
  return db.prepare('SELECT * FROM episodes WHERE id = ?').get(ep.id);
}

function getEpisodeRecord(malId, seasonNumber, episodeNumber) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM episodes WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?')
    .get(Number(malId), Number(seasonNumber), Number(episodeNumber));
}

// ==================== STREAMING PROVIDERS ====================
function listProviders() {
  const db = getDb();
  return db.prepare('SELECT * FROM streaming_providers ORDER BY priority ASC, id ASC').all();
}

function getProviderById(id) {
  const db = getDb();
  return db.prepare('SELECT * FROM streaming_providers WHERE id = ?').get(Number(id));
}

function createProvider(input) {
  const db = getDb();
  const slug = String(input.slug || input.name || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `provider-${Date.now()}`;
  const info = db.prepare(`
    INSERT INTO streaming_providers
      (slug, name, provider_type, base_domain, signing_secret, requires_signed_url, is_enabled, priority)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    slug,
    String(input.name).trim(),
    String(input.provider_type),
    String(input.base_domain || '').trim(),
    String(input.signing_secret || '').trim(),
    input.requires_signed_url ? 1 : 0,
    input.is_enabled === false ? 0 : 1,
    Number(input.priority || 10)
  );
  return getProviderById(info.lastInsertRowid);
}

function updateProvider(id, patch) {
  const db = getDb();
  const cur = getProviderById(id);
  if (!cur) return null;
  db.prepare(`
    UPDATE streaming_providers SET
      name = ?,
      provider_type = ?,
      base_domain = ?,
      signing_secret = ?,
      requires_signed_url = ?,
      is_enabled = ?,
      priority = ?
    WHERE id = ?
  `).run(
    patch.name !== undefined ? String(patch.name).trim() : cur.name,
    patch.provider_type !== undefined ? String(patch.provider_type) : cur.provider_type,
    patch.base_domain !== undefined ? String(patch.base_domain).trim() : cur.base_domain,
    patch.signing_secret !== undefined ? String(patch.signing_secret).trim() : cur.signing_secret,
    patch.requires_signed_url !== undefined ? (patch.requires_signed_url ? 1 : 0) : cur.requires_signed_url,
    patch.is_enabled !== undefined ? (patch.is_enabled ? 1 : 0) : cur.is_enabled,
    patch.priority !== undefined ? Number(patch.priority) : cur.priority,
    cur.id
  );
  return getProviderById(cur.id);
}

function deleteProvider(id) {
  const db = getDb();
  const res = db.prepare('DELETE FROM streaming_providers WHERE id = ?').run(Number(id));
  return res.changes > 0;
}

// ==================== STREAMING SOURCES ====================
function listSourcesForEpisode(malId, seasonNumber, episodeNumber, { onlyEnabled = false } = {}) {
  const db = getDb();
  const enabledClause = onlyEnabled
    ? 'AND s.is_enabled = 1 AND (p.id IS NULL OR p.is_enabled = 1)'
    : '';
  return db
    .prepare(`
      SELECT s.*, p.name AS provider_name, p.slug AS provider_slug, p.provider_type,
             p.requires_signed_url AS provider_requires_signed, p.signing_secret AS provider_signing_secret
      FROM streaming_sources s
      LEFT JOIN streaming_providers p ON p.id = s.provider_id
      WHERE s.anime_mal_id = ? AND s.season_number = ? AND s.episode_number = ?
      ${enabledClause}
      ORDER BY s.is_default DESC, s.priority ASC, s.id ASC
    `)
    .all(Number(malId), Number(seasonNumber), Number(episodeNumber));
}

function listAllSources(filters = {}) {
  const db = getDb();
  const where = [];
  const params = [];

  if (filters.mal_id) {
    where.push('s.anime_mal_id = ?');
    params.push(Number(filters.mal_id));
  }
  if (filters.provider_id) {
    where.push('s.provider_id = ?');
    params.push(Number(filters.provider_id));
  }
  if (filters.stream_type) {
    where.push('s.stream_type = ?');
    params.push(String(filters.stream_type));
  }

  const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const limit = Math.min(300, Math.max(1, Number(filters.limit || 200)));
  params.push(limit);

  return db
    .prepare(`
      SELECT s.*, p.name AS provider_name, p.slug AS provider_slug, p.provider_type
      FROM streaming_sources s
      LEFT JOIN streaming_providers p ON p.id = s.provider_id
      ${clause}
      ORDER BY s.anime_mal_id DESC, s.season_number ASC, s.episode_number ASC, s.is_default DESC, s.priority ASC, s.id DESC
      LIMIT ?
    `)
    .all(...params);
}

function getSourceById(id) {
  const db = getDb();
  return db
    .prepare(`
      SELECT s.*, p.name AS provider_name, p.slug AS provider_slug, p.provider_type,
             p.requires_signed_url AS provider_requires_signed, p.signing_secret AS provider_signing_secret
      FROM streaming_sources s
      LEFT JOIN streaming_providers p ON p.id = s.provider_id
      WHERE s.id = ?
    `)
    .get(Number(id));
}

function createSource(input) {
  const db = getDb();
  const malId = Number(input.anime_mal_id || input.mal_id);
  const seasonNum = Math.max(1, Number(input.season_number || 1));
  const epNum = Math.max(1, Number(input.episode_number || 1));
  const ep = ensureSeasonAndEpisode(malId, seasonNum, epNum);

  let providerId = input.provider_id ? Number(input.provider_id) : null;
  if (!providerId) {
    const slugMap = { hls: 'hls-cdn', mp4: 'direct-mp4', webm: 'direct-mp4', dash: 'mpeg-dash' };
    const matched = db
      .prepare('SELECT id FROM streaming_providers WHERE slug = ?')
      .get(slugMap[input.stream_type] || 'hls-cdn');
    if (matched) providerId = matched.id;
  }

  const isDefault = input.is_default ? 1 : 0;
  if (isDefault) {
    db.prepare(`
      UPDATE streaming_sources SET is_default = 0
      WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?
    `).run(malId, seasonNum, epNum);
  }

  const info = db.prepare(`
    INSERT INTO streaming_sources
      (episode_id, anime_mal_id, season_number, episode_number, provider_id, name, stream_type, stream_url,
       language, mode, max_quality, priority, is_default, is_enabled, requires_token, token_ttl_sec)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    ep.id,
    malId,
    seasonNum,
    epNum,
    providerId,
    String(input.name).trim(),
    String(input.stream_type),
    String(input.stream_url).trim(),
    String(input.language || 'ar'),
    String(input.mode || 'sub'),
    String(input.max_quality || '1080p'),
    Number(input.priority ?? 10),
    isDefault,
    input.is_enabled === false ? 0 : 1,
    input.requires_token ? 1 : 0,
    Number(input.token_ttl_sec || 3600)
  );

  return getSourceById(info.lastInsertRowid);
}

function updateSource(id, patch) {
  const db = getDb();
  const cur = getSourceById(id);
  if (!cur) return null;

  const malId = patch.anime_mal_id !== undefined ? Number(patch.anime_mal_id) : cur.anime_mal_id;
  const seasonNum = patch.season_number !== undefined ? Math.max(1, Number(patch.season_number)) : cur.season_number;
  const epNum = patch.episode_number !== undefined ? Math.max(1, Number(patch.episode_number)) : cur.episode_number;
  const ep = ensureSeasonAndEpisode(malId, seasonNum, epNum);

  const isDefault = patch.is_default !== undefined ? (patch.is_default ? 1 : 0) : cur.is_default;
  if (isDefault) {
    db.prepare(`
      UPDATE streaming_sources SET is_default = 0
      WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ? AND id != ?
    `).run(malId, seasonNum, epNum, cur.id);
  }

  db.prepare(`
    UPDATE streaming_sources SET
      episode_id = ?,
      anime_mal_id = ?,
      season_number = ?,
      episode_number = ?,
      provider_id = ?,
      name = ?,
      stream_type = ?,
      stream_url = ?,
      language = ?,
      mode = ?,
      max_quality = ?,
      priority = ?,
      is_default = ?,
      is_enabled = ?,
      requires_token = ?,
      token_ttl_sec = ?
    WHERE id = ?
  `).run(
    ep.id,
    malId,
    seasonNum,
    epNum,
    patch.provider_id !== undefined ? (patch.provider_id ? Number(patch.provider_id) : null) : cur.provider_id,
    patch.name !== undefined ? String(patch.name).trim() : cur.name,
    patch.stream_type !== undefined ? String(patch.stream_type) : cur.stream_type,
    patch.stream_url !== undefined ? String(patch.stream_url).trim() : cur.stream_url,
    patch.language !== undefined ? String(patch.language) : cur.language,
    patch.mode !== undefined ? String(patch.mode) : cur.mode,
    patch.max_quality !== undefined ? String(patch.max_quality) : cur.max_quality,
    patch.priority !== undefined ? Number(patch.priority) : cur.priority,
    isDefault,
    patch.is_enabled !== undefined ? (patch.is_enabled ? 1 : 0) : cur.is_enabled,
    patch.requires_token !== undefined ? (patch.requires_token ? 1 : 0) : cur.requires_token,
    patch.token_ttl_sec !== undefined ? Number(patch.token_ttl_sec) : cur.token_ttl_sec,
    cur.id
  );

  return getSourceById(cur.id);
}

function setDefaultSource(id) {
  const db = getDb();
  const cur = getSourceById(id);
  if (!cur) return null;
  db.prepare(`
    UPDATE streaming_sources SET is_default = 0
    WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?
  `).run(cur.anime_mal_id, cur.season_number, cur.episode_number);
  db.prepare('UPDATE streaming_sources SET is_default = 1, is_enabled = 1 WHERE id = ?').run(cur.id);
  return getSourceById(cur.id);
}

function toggleSourceEnabled(id, isEnabled) {
  const db = getDb();
  const cur = getSourceById(id);
  if (!cur) return null;
  const nextVal = isEnabled !== undefined ? (isEnabled ? 1 : 0) : (cur.is_enabled ? 0 : 1);
  db.prepare('UPDATE streaming_sources SET is_enabled = ? WHERE id = ?').run(nextVal, cur.id);
  return getSourceById(cur.id);
}

function updateSourceHealth(id, status, latencyMs) {
  const db = getDb();
  db.prepare(`
    UPDATE streaming_sources
    SET last_status = ?, last_latency_ms = ?, last_checked_at = unixepoch()
    WHERE id = ?
  `).run(status, latencyMs !== undefined ? Math.round(latencyMs) : null, Number(id));
  return getSourceById(id);
}

function deleteSource(id) {
  const db = getDb();
  const res = db.prepare('DELETE FROM streaming_sources WHERE id = ?').run(Number(id));
  return res.changes > 0;
}

// ==================== SUBTITLE TRACKS ====================
function listSubtitlesForEpisode(malId, seasonNumber, episodeNumber) {
  const db = getDb();
  return db
    .prepare(`
      SELECT id, episode_id, anime_mal_id, season_number, episode_number,
             language, label, format, source_url, is_default,
             CASE WHEN length(content) > 0 THEN 1 ELSE 0 END AS has_inline_content,
             created_at
      FROM subtitle_tracks
      WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?
      ORDER BY is_default DESC, id ASC
    `)
    .all(Number(malId), Number(seasonNumber), Number(episodeNumber));
}

function listAllSubtitles(malId) {
  const db = getDb();
  if (malId) {
    return db
      .prepare(`
        SELECT id, anime_mal_id, season_number, episode_number, language, label, format, source_url, is_default,
               CASE WHEN length(content) > 0 THEN 1 ELSE 0 END AS has_inline_content, created_at
        FROM subtitle_tracks WHERE anime_mal_id = ?
        ORDER BY season_number ASC, episode_number ASC, is_default DESC, id DESC
      `)
      .all(Number(malId));
  }
  return db
    .prepare(`
      SELECT id, anime_mal_id, season_number, episode_number, language, label, format, source_url, is_default,
             CASE WHEN length(content) > 0 THEN 1 ELSE 0 END AS has_inline_content, created_at
      FROM subtitle_tracks
      ORDER BY created_at DESC, id DESC LIMIT 200
    `)
    .all();
}

function getSubtitleById(id) {
  const db = getDb();
  return db.prepare('SELECT * FROM subtitle_tracks WHERE id = ?').get(Number(id));
}

function createSubtitle(input) {
  const db = getDb();
  const malId = Number(input.anime_mal_id || input.mal_id);
  const seasonNum = Math.max(1, Number(input.season_number || 1));
  const epNum = Math.max(1, Number(input.episode_number || 1));
  const ep = ensureSeasonAndEpisode(malId, seasonNum, epNum);

  const isDefault = input.is_default ? 1 : 0;
  if (isDefault) {
    db.prepare(`
      UPDATE subtitle_tracks SET is_default = 0
      WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?
    `).run(malId, seasonNum, epNum);
  }

  const info = db.prepare(`
    INSERT INTO subtitle_tracks
      (episode_id, anime_mal_id, season_number, episode_number, language, label, format, source_url, content, is_default)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    ep.id,
    malId,
    seasonNum,
    epNum,
    String(input.language || 'ar'),
    String(input.label || (input.language === 'en' ? 'English' : input.language === 'jp' ? '日本語' : 'العربية')),
    String(input.format || 'vtt').toLowerCase(),
    String(input.source_url || '').trim(),
    String(input.content || ''),
    isDefault
  );

  return getSubtitleById(info.lastInsertRowid);
}

function deleteSubtitle(id) {
  const db = getDb();
  const res = db.prepare('DELETE FROM subtitle_tracks WHERE id = ?').run(Number(id));
  return res.changes > 0;
}

// ==================== WATCH PROGRESS & PLAYBACK HISTORY ====================
function getEpisodeProgress(malId, seasonNumber, episodeNumber) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM watch_progress WHERE anime_mal_id = ? AND season_number = ? AND episode_number = ?')
    .get(Number(malId), Number(seasonNumber), Number(episodeNumber));
}

function upsertProgress(input) {
  const db = getDb();
  const malId = Number(input.anime_mal_id || input.mal_id);
  const seasonNum = Math.max(1, Number(input.season_number || 1));
  const epNum = Math.max(1, Number(input.episode_number || 1));
  const progress = Math.max(0, Number(input.progress_sec || 0));
  const duration = Math.max(0, Number(input.duration_sec || 0));
  const completed = duration > 0 && progress / duration >= 0.92 ? 1 : 0;

  db.prepare(`
    INSERT INTO watch_progress (anime_mal_id, season_number, episode_number, progress_sec, duration_sec, completed, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, unixepoch())
    ON CONFLICT(anime_mal_id, season_number, episode_number) DO UPDATE SET
      progress_sec = excluded.progress_sec,
      duration_sec = excluded.duration_sec,
      completed = excluded.completed,
      updated_at = unixepoch()
  `).run(malId, seasonNum, epNum, progress, duration, completed);

  if (input.title) {
    db.prepare(`
      INSERT INTO playback_history (mal_id, season_number, episode_number, title, poster_url, progress_sec, duration_sec, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, unixepoch())
      ON CONFLICT(mal_id) DO UPDATE SET
        season_number = excluded.season_number,
        episode_number = excluded.episode_number,
        title = excluded.title,
        poster_url = excluded.poster_url,
        progress_sec = excluded.progress_sec,
        duration_sec = excluded.duration_sec,
        updated_at = unixepoch()
    `).run(malId, seasonNum, epNum, String(input.title), String(input.poster_url || ''), progress, duration);
  }

  return getEpisodeProgress(malId, seasonNum, epNum);
}

function getHistory(limit = 20) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM playback_history ORDER BY updated_at DESC LIMIT ?')
    .all(Number(limit));
}

function getAllProgressForAnime(malId, seasonNumber) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM watch_progress WHERE anime_mal_id = ? AND season_number = ?')
    .all(Number(malId), Number(seasonNumber));
}

// ==================== WATCHLIST ====================
function getWatchlist() {
  const db = getDb();
  return db.prepare('SELECT * FROM watchlist ORDER BY added_at DESC').all();
}

function addToWatchlist(item) {
  const db = getDb();
  db.prepare(`
    INSERT INTO watchlist (mal_id, title, title_ar, poster_url, score, year, episodes, added_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, unixepoch())
    ON CONFLICT(mal_id) DO UPDATE SET
      title = excluded.title,
      title_ar = excluded.title_ar,
      poster_url = excluded.poster_url,
      score = excluded.score,
      year = excluded.year,
      episodes = excluded.episodes,
      added_at = unixepoch()
  `).run(
    Number(item.mal_id),
    String(item.title || ''),
    String(item.title_ar || ''),
    String(item.poster_url || ''),
    Number(item.score || 0),
    Number(item.year || 0),
    Number(item.episodes || 0)
  );
  return getWatchlist();
}

function removeFromWatchlist(malId) {
  const db = getDb();
  db.prepare('DELETE FROM watchlist WHERE mal_id = ?').run(Number(malId));
  return getWatchlist();
}

// ==================== API CACHE ====================
function getCache(key) {
  const db = getDb();
  const row = db.prepare('SELECT payload, expires_at FROM api_cache WHERE cache_key = ?').get(key);
  if (!row) return null;
  if (row.expires_at < Math.floor(Date.now() / 1000)) {
    db.prepare('DELETE FROM api_cache WHERE cache_key = ?').run(key);
    return null;
  }
  try {
    return JSON.parse(row.payload);
  } catch {
    return null;
  }
}

function setCache(key, data, ttlSec = 1800) {
  const db = getDb();
  const expiresAt = Math.floor(Date.now() / 1000) + Number(ttlSec);
  db.prepare(`
    INSERT INTO api_cache (cache_key, payload, expires_at)
    VALUES (?, ?, ?)
    ON CONFLICT(cache_key) DO UPDATE SET
      payload = excluded.payload,
      expires_at = excluded.expires_at
  `).run(key, JSON.stringify(data), expiresAt);
}

function closeDb() {
  if (dbInstance) {
    dbInstance.close();
    dbInstance = null;
  }
}

module.exports = {
  getDb,
  closeDb,
  upsertAnimeRecord,
  ensureSeasonAndEpisode,
  listSeasonsForAnime,
  upsertSeason,
  updateEpisodeMetadata,
  getEpisodeRecord,
  listProviders,
  getProviderById,
  createProvider,
  updateProvider,
  deleteProvider,
  listSourcesForEpisode,
  listAllSources,
  getSourceById,
  createSource,
  updateSource,
  setDefaultSource,
  toggleSourceEnabled,
  updateSourceHealth,
  deleteSource,
  listSubtitlesForEpisode,
  listAllSubtitles,
  getSubtitleById,
  createSubtitle,
  deleteSubtitle,
  getEpisodeProgress,
  upsertProgress,
  getHistory,
  getAllProgressForAnime,
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  getCache,
  setCache
};

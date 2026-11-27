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
    CREATE TABLE IF NOT EXISTS stream_servers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mal_id INTEGER NOT NULL,
      episode_number INTEGER NOT NULL DEFAULT 1,
      language TEXT NOT NULL CHECK(language IN ('ar', 'en', 'jp')),
      mode TEXT NOT NULL CHECK(mode IN ('sub', 'dub')),
      name TEXT NOT NULL,
      stream_type TEXT NOT NULL CHECK(stream_type IN ('hls', 'mp4', 'youtube')),
      stream_url TEXT NOT NULL,
      subtitle_url TEXT DEFAULT '',
      max_quality TEXT NOT NULL DEFAULT '1080p',
      region TEXT DEFAULT 'Global CDN',
      created_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE INDEX IF NOT EXISTS idx_servers_lookup
      ON stream_servers(mal_id, episode_number, language, mode);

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

    CREATE TABLE IF NOT EXISTS watch_history (
      mal_id INTEGER PRIMARY KEY,
      episode_number INTEGER NOT NULL DEFAULT 1,
      title TEXT NOT NULL,
      poster_url TEXT DEFAULT '',
      progress_sec REAL NOT NULL DEFAULT 0,
      duration_sec REAL NOT NULL DEFAULT 0,
      updated_at INTEGER NOT NULL DEFAULT (unixepoch())
    );

    CREATE TABLE IF NOT EXISTS api_cache (
      cache_key TEXT PRIMARY KEY,
      payload TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );
  `);

  seedInitialOfficialServers(db);
  dbInstance = db;
  return db;
}

/**
 * Seeds official YouTube trailer embeds on first run so users can test
 * real video playback and multi-language server switching immediately,
 * while easily adding their own licensed HLS (.m3u8) / MP4 / official streams
 * through the Admin Server Manager.
 */
function seedInitialOfficialServers(db) {
  const row = db.prepare('SELECT COUNT(*) as cnt FROM stream_servers').get();
  if (row && row.cnt > 0) return;

  const insert = db.prepare(`
    INSERT INTO stream_servers
      (mal_id, episode_number, language, mode, name, stream_type, stream_url, subtitle_url, max_quality, region)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const defaults = [
    [52991, 1, 'jp', 'sub', 'العرض الرسمي (YouTube Official)', 'youtube', 'Iwr1aLEDpe4', '', '1080p', 'YouTube Official'],
    [16498, 1, 'jp', 'sub', 'العرض الرسمي (YouTube Official)', 'youtube', 'LHtdKWJdif4', '', '1080p', 'YouTube Official'],
    [21, 1, 'jp', 'sub', 'العرض الرسمي (YouTube Official)', 'youtube', 'MCb13lbVGE0', '', '1080p', 'YouTube Official'],
    [38000, 1, 'jp', 'sub', 'العرض الرسمي (YouTube Official)', 'youtube', 'VQGCKyvzIM4', '', '1080p', 'YouTube Official'],
    [40748, 1, 'jp', 'sub', 'العرض الرسمي (YouTube Official)', 'youtube', '4A_X-Dvl0ws', '', '1080p', 'YouTube Official'],
    [52299, 1, 'jp', 'sub', 'العرض الرسمي (YouTube Official)', 'youtube', 'bssSj4cKsrI', '', '1080p', 'YouTube Official']
  ];

  for (const d of defaults) {
    insert.run(...d);
  }
}

// ==================== STREAM SERVERS ====================
function listServersForEpisode(malId, episodeNumber) {
  const db = getDb();
  return db
    .prepare(`
      SELECT * FROM stream_servers
      WHERE mal_id = ? AND episode_number = ?
      ORDER BY language ASC, mode ASC, id DESC
    `)
    .all(Number(malId), Number(episodeNumber));
}

function listAllServers(limit = 100) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM stream_servers ORDER BY created_at DESC, id DESC LIMIT ?')
    .all(Number(limit));
}

function addServer(input) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO stream_servers
      (mal_id, episode_number, language, mode, name, stream_type, stream_url, subtitle_url, max_quality, region)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const info = stmt.run(
    Number(input.mal_id),
    Number(input.episode_number || 1),
    String(input.language),
    String(input.mode),
    String(input.name).trim(),
    String(input.stream_type),
    String(input.stream_url).trim(),
    String(input.subtitle_url || '').trim(),
    String(input.max_quality || '1080p').trim(),
    String(input.region || 'Global CDN').trim()
  );
  return db.prepare('SELECT * FROM stream_servers WHERE id = ?').get(info.lastInsertRowid);
}

function deleteServer(id) {
  const db = getDb();
  const res = db.prepare('DELETE FROM stream_servers WHERE id = ?').run(Number(id));
  return res.changes > 0;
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

// ==================== WATCH HISTORY ====================
function getHistory(limit = 20) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM watch_history ORDER BY updated_at DESC LIMIT ?')
    .all(Number(limit));
}

function upsertHistory(item) {
  const db = getDb();
  db.prepare(`
    INSERT INTO watch_history (mal_id, episode_number, title, poster_url, progress_sec, duration_sec, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, unixepoch())
    ON CONFLICT(mal_id) DO UPDATE SET
      episode_number = excluded.episode_number,
      title = excluded.title,
      poster_url = excluded.poster_url,
      progress_sec = excluded.progress_sec,
      duration_sec = excluded.duration_sec,
      updated_at = unixepoch()
  `).run(
    Number(item.mal_id),
    Number(item.episode_number || 1),
    String(item.title || ''),
    String(item.poster_url || ''),
    Number(item.progress_sec || 0),
    Number(item.duration_sec || 0)
  );
  return getHistory();
}

// ==================== API CACHE ====================
function getCache(key) {
  const db = getDb();
  const row = db
    .prepare('SELECT payload, expires_at FROM api_cache WHERE cache_key = ?')
    .get(key);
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
  listServersForEpisode,
  listAllServers,
  addServer,
  deleteServer,
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  getHistory,
  upsertHistory,
  getCache,
  setCache
};

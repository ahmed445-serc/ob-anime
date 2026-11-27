/**
 * Live continuously-updating real anime metadata provider.
 *
 * Primary:  AniList GraphQL API (https://graphql.anilist.co) — fast, rich, official streaming links & trailers.
 * Backup:   Jikan API v4 (MyAnimeList public REST API — https://api.jikan.moe/v4).
 * Caching:  SQLite TTL cache (default 30 min) so pages stay instant and respect rate limits.
 * Fallback: Curated real anime catalog if running completely offline.
 */

const { getCache, setCache } = require('./db');
const { ARABIC_TITLES_BY_MAL_ID, FALLBACK_REAL_ANIME } = require('./seedRealAnime');

const ANILIST_URL = 'https://graphql.anilist.co';
const JIKAN_BASE = 'https://api.jikan.moe/v4';
const CACHE_TTL_SEC = Number(process.env.CACHE_TTL_SEC || 1800);
const FETCH_TIMEOUT_MS = Number(process.env.UPSTREAM_TIMEOUT_MS || 5000);

// Map common Arabic anime queries to canonical English/Romaji terms for live AniList search
const ARABIC_QUERY_MAP = {
  'ون بيس': 'One Piece',
  'هجوم العمالقة': 'Attack on Titan',
  'قاتل الشياطين': 'Demon Slayer',
  'جوجوتسو': 'Jujutsu Kaisen',
  'جوجوتسو كايسن': 'Jujutsu Kaisen',
  'القناص': 'Hunter x Hunter',
  'هنتر': 'Hunter x Hunter',
  'ناروتو': 'Naruto',
  'بليتش': 'Bleach',
  'فريرين': 'Frieren',
  'سولو ليفلينغ': 'Solo Leveling',
  'مذكرة الموت': 'Death Note',
  'شتاينز جيت': 'Steins;Gate',
  'فينلاند': 'Vinland Saga',
  'سباي فاميلي': 'Spy x Family',
  'كونان': 'Detective Conan',
  'المحقق كونان': 'Detective Conan',
  'دراغون بول': 'Dragon Ball',
  'أكاديمية بطلي': 'My Hero Academia',
  'ون بانش مان': 'One Punch Man',
  'الخيميائي': 'Fullmetal Alchemist'
};

function translateSearchQuery(raw) {
  const trimmed = String(raw || '').trim();
  for (const [ar, en] of Object.entries(ARABIC_QUERY_MAP)) {
    if (trimmed.includes(ar)) return en;
  }
  return trimmed;
}

function normalizeAniListMedia(m) {
  const malId = Number(m.idMal || m.id);
  const fallbackMatch = FALLBACK_REAL_ANIME.find((a) => a.mal_id === malId);
  const cleanDesc = (m.description || '').replace(/<[^>]+>/g, '').trim();
  const streamingLinks = (m.externalLinks || [])
    .filter((l) => l.type === 'STREAMING' && l.url)
    .map((l) => ({ name: l.site, url: l.url }));

  return {
    mal_id: malId,
    anilist_id: m.id,
    title: m.title?.romaji || m.title?.english || 'Untitled',
    title_english: m.title?.english || m.title?.romaji || '',
    title_japanese: m.title?.native || '',
    title_ar: ARABIC_TITLES_BY_MAL_ID[malId] || m.title?.english || m.title?.romaji || '',
    synopsis: fallbackMatch?.synopsis || cleanDesc,
    synopsis_en: cleanDesc || fallbackMatch?.synopsis_en || '',
    year: m.seasonYear || m.startDate?.year || fallbackMatch?.year || null,
    score: m.averageScore ? Number((m.averageScore / 10).toFixed(2)) : (fallbackMatch?.score || null),
    episodes: m.episodes || m.nextAiringEpisode?.episode - 1 || fallbackMatch?.episodes || null,
    status: m.status || 'Unknown',
    studios: (m.studios?.nodes || []).map((s) => s.name),
    genres: m.genres || [],
    poster_url: m.coverImage?.extraLarge || m.coverImage?.large || fallbackMatch?.poster_url || '',
    banner_url: m.bannerImage || '',
    fallback_poster: fallbackMatch?.fallback_poster || '/assets/anime_silent_rain.jpg',
    trailer_youtube_id: m.trailer?.site === 'youtube' ? m.trailer.id : (fallbackMatch?.trailer_youtube_id || ''),
    streaming: streamingLinks.length > 0 ? streamingLinks : (fallbackMatch?.streaming || []),
    streaming_episodes: Array.isArray(m.streamingEpisodes) ? m.streamingEpisodes : []
  };
}

function normalizeJikanAnime(item) {
  const malId = Number(item.mal_id);
  const images = item.images?.webp || item.images?.jpg || {};
  const fallbackMatch = FALLBACK_REAL_ANIME.find((a) => a.mal_id === malId);
  return {
    mal_id: malId,
    title: item.title || item.title_english || 'Untitled',
    title_english: item.title_english || item.title || '',
    title_japanese: item.title_japanese || '',
    title_ar: ARABIC_TITLES_BY_MAL_ID[malId] || item.title_english || item.title || '',
    synopsis: fallbackMatch?.synopsis || item.synopsis || '',
    synopsis_en: item.synopsis || fallbackMatch?.synopsis_en || '',
    year: item.year || item.aired?.prop?.from?.year || fallbackMatch?.year || null,
    score: typeof item.score === 'number' ? item.score : (fallbackMatch?.score || null),
    episodes: item.episodes || fallbackMatch?.episodes || null,
    status: item.status || 'Unknown',
    studios: Array.isArray(item.studios) ? item.studios.map((s) => s.name) : [],
    genres: Array.isArray(item.genres) ? item.genres.map((g) => g.name) : [],
    poster_url: images.large_image_url || images.image_url || fallbackMatch?.poster_url || '',
    fallback_poster: fallbackMatch?.fallback_poster || '/assets/anime_silent_rain.jpg',
    trailer_youtube_id: item.trailer?.youtube_id || fallbackMatch?.trailer_youtube_id || '',
    streaming: Array.isArray(item.streaming) && item.streaming.length > 0
      ? item.streaming.map((s) => ({ name: s.name, url: s.url }))
      : (fallbackMatch?.streaming || [])
  };
}

async function fetchJsonWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'OB-ANIME/1.0',
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} from ${url}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

const ANILIST_MEDIA_FIELDS = `
  id
  idMal
  title { romaji english native }
  description(asHtml: false)
  seasonYear
  startDate { year }
  averageScore
  episodes
  nextAiringEpisode { episode }
  status
  genres
  studios(isMain: true) { nodes { name } }
  coverImage { extraLarge large }
  bannerImage
  trailer { id site }
  externalLinks { site url type }
  streamingEpisodes { title thumbnail url site }
`;

async function queryAniListPage(mode, query = '', page = 1) {
  const sort = mode === 'seasonal'
    ? ['TRENDING_DESC', 'POPULARITY_DESC']
    : mode === 'search'
      ? ['SEARCH_MATCH', 'POPULARITY_DESC']
      : ['SCORE_DESC', 'POPULARITY_DESC'];
  const statusFilter = mode === 'seasonal' ? ', status: RELEASING' : '';
  const searchFilter = query ? ', search: $search' : '';

  const gql = `
    query ($page: Int, $perPage: Int${query ? ', $search: String' : ''}) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, sort: [${sort.join(', ')}]${statusFilter}${searchFilter}, isAdult: false) {
          ${ANILIST_MEDIA_FIELDS}
        }
      }
    }
  `;

  const body = await fetchJsonWithTimeout(ANILIST_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: gql,
      variables: { page, perPage: 20, ...(query ? { search: query } : {}) }
    })
  });

  const mediaList = body?.data?.Page?.media || [];
  return mediaList.filter((m) => m.idMal).map(normalizeAniListMedia);
}

async function queryAniListByMalId(malId) {
  const gql = `
    query ($idMal: Int) {
      Media(idMal: $idMal, type: ANIME) {
        ${ANILIST_MEDIA_FIELDS}
      }
    }
  `;
  const body = await fetchJsonWithTimeout(ANILIST_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: gql,
      variables: { idMal: Number(malId) }
    })
  });
  const media = body?.data?.Media;
  return media ? normalizeAniListMedia(media) : null;
}

async function getSeasonalAnime(page = 1) {
  const key = `seasonal:p${page}`;
  const cached = getCache(key);
  if (cached) return { source: 'cache', live: true, items: cached };

  try {
    const items = await queryAniListPage('seasonal', '', page);
    if (items.length > 0) {
      setCache(key, items, CACHE_TTL_SEC);
      return { source: 'anilist', live: true, items };
    }
  } catch {
    try {
      const json = await fetchJsonWithTimeout(`${JIKAN_BASE}/seasons/now?sfw=true&limit=20&page=${page}`);
      const items = (json.data || []).map(normalizeJikanAnime);
      if (items.length > 0) {
        setCache(key, items, CACHE_TTL_SEC);
        return { source: 'jikan', live: true, items };
      }
    } catch {
      // Offline fallback below
    }
  }

  return { source: 'offline_fallback', live: false, items: FALLBACK_REAL_ANIME };
}

async function getTopAnime(page = 1) {
  const key = `top:p${page}`;
  const cached = getCache(key);
  if (cached) return { source: 'cache', live: true, items: cached };

  try {
    const items = await queryAniListPage('top', '', page);
    if (items.length > 0) {
      setCache(key, items, CACHE_TTL_SEC);
      return { source: 'anilist', live: true, items };
    }
  } catch {
    try {
      const json = await fetchJsonWithTimeout(`${JIKAN_BASE}/top/anime?sfw=true&limit=20&page=${page}`);
      const items = (json.data || []).map(normalizeJikanAnime);
      if (items.length > 0) {
        setCache(key, items, CACHE_TTL_SEC);
        return { source: 'jikan', live: true, items };
      }
    } catch {
      // Offline fallback below
    }
  }

  const sorted = [...FALLBACK_REAL_ANIME].sort((a, b) => (b.score || 0) - (a.score || 0));
  return { source: 'offline_fallback', live: false, items: sorted };
}

async function searchAnime(query, page = 1) {
  const cleanQ = translateSearchQuery(query);
  if (!cleanQ) return getTopAnime(page);

  const key = `search:${cleanQ.toLowerCase()}:p${page}`;
  const cached = getCache(key);
  if (cached) return { source: 'cache', live: true, items: cached };

  try {
    const items = await queryAniListPage('search', cleanQ, page);
    if (items.length > 0) {
      setCache(key, items, CACHE_TTL_SEC);
      return { source: 'anilist', live: true, items };
    }
  } catch {
    try {
      const json = await fetchJsonWithTimeout(
        `${JIKAN_BASE}/anime?sfw=true&limit=20&page=${page}&q=${encodeURIComponent(cleanQ)}`
      );
      const items = (json.data || []).map(normalizeJikanAnime);
      if (items.length > 0) {
        setCache(key, items, CACHE_TTL_SEC);
        return { source: 'jikan', live: true, items };
      }
    } catch {
      // Offline fallback below
    }
  }

  const qLower = String(query || '').trim().toLowerCase();
  const translatedLower = cleanQ.toLowerCase();
  const localMatches = FALLBACK_REAL_ANIME.filter((a) => {
    const hay = `${a.title} ${a.title_english} ${a.title_japanese} ${a.title_ar} ${a.genres.join(' ')} ${a.studios.join(' ')}`.toLowerCase();
    return hay.includes(qLower) || hay.includes(translatedLower);
  });

  return { source: 'offline_fallback', live: false, items: localMatches };
}

async function getAnimeDetails(malId) {
  const id = Number(malId);
  if (!Number.isInteger(id) || id <= 0) return null;

  const key = `detail:${id}`;
  const cached = getCache(key);
  if (cached) return { source: 'cache', live: true, item: cached };

  try {
    const item = await queryAniListByMalId(id);
    if (item) {
      setCache(key, item, CACHE_TTL_SEC);
      return { source: 'anilist', live: true, item };
    }
  } catch {
    try {
      const json = await fetchJsonWithTimeout(`${JIKAN_BASE}/anime/${id}/full`);
      if (json.data) {
        const item = normalizeJikanAnime(json.data);
        setCache(key, item, CACHE_TTL_SEC);
        return { source: 'jikan', live: true, item };
      }
    } catch {
      // Fallback below
    }
  }

  const local = FALLBACK_REAL_ANIME.find((a) => a.mal_id === id);
  if (!local) return null;
  return { source: 'offline_fallback', live: false, item: local };
}

async function getAnimeEpisodes(malId, page = 1) {
  const id = Number(malId);
  if (!Number.isInteger(id) || id <= 0) return { source: 'invalid', items: [] };

  const key = `episodes:${id}:p${page}`;
  const cached = getCache(key);
  if (cached) return { source: 'cache', live: true, items: cached };

  // Derive real episodes from AniList details (fast single query, often cached!)
  try {
    const detail = await getAnimeDetails(id);
    if (detail && detail.item) {
      const se = detail.item.streaming_episodes || [];
      if (se.length > 0) {
        const items = se.map((ep, idx) => ({
          number: idx + 1,
          title: ep.title || `Episode ${idx + 1}`,
          title_japanese: `第${idx + 1}話`,
          aired: '',
          official_url: ep.url || '',
          site: ep.site || ''
        }));
        setCache(key, items, CACHE_TTL_SEC);
        return { source: 'anilist', live: true, items };
      }
      const total = Math.min(Math.max(Number(detail.item.episodes) || 12, 1), 100);
      const items = [];
      for (let i = 1; i <= total; i++) {
        items.push({
          number: i,
          title: `Episode ${i}`,
          title_japanese: `第${i}話`,
          aired: ''
        });
      }
      setCache(key, items, CACHE_TTL_SEC);
      return { source: detail.source, live: detail.live, items };
    }
  } catch {
    // Fallback below
  }

  const local = FALLBACK_REAL_ANIME.find((a) => a.mal_id === id);
  const count = Math.min(local?.episodes || 12, 50);
  const items = [];
  for (let i = 1; i <= count; i++) {
    items.push({ number: i, title: `Episode ${i}`, title_japanese: `第${i}話`, aired: '' });
  }
  return { source: 'offline_fallback', live: false, items };
}

module.exports = {
  getSeasonalAnime,
  getTopAnime,
  searchAnime,
  getAnimeDetails,
  getAnimeEpisodes
};

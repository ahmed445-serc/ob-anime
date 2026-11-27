/* OB ANIME — Multi-Protocol Streaming Platform Client (Zero YouTube Dependency) */

const I18N = {
  ar: {
    dir: 'rtl',
    navSeasonal: 'الموسم الحالي',
    navTop: 'الأعلى تقييماً',
    navWatchlist: 'قائمتي',
    navAdmin: 'إدارة البث',
    searchPlaceholder: 'ابحث في 25,000+ أنمي حقيقي...',
    liveJikan: 'متصل مباشرة بـ MyAnimeList',
    liveAnilist: 'متصل مباشرة بـ AniList (تحديث تلقائي)',
    liveCache: 'مكتبة الأنمي الحية (تخزين مؤقت سريع)',
    liveOffline: 'وضع المكتبة المحلية',
    watchNow: 'مشاهدة الآن',
    save: 'إضافة للقائمة',
    saved: 'في قائمتي ✓',
    continueWatching: 'متابعة المشاهدة',
    seasonalTitle: 'أنميات الموسم الحالي',
    seasonalSub: 'بث مباشر داخل الموقع عبر HLS و MPEG-DASH و MP4/WebM بدون يوتيوب',
    topTitle: 'أفضل الأنميات على الإطلاق',
    topSub: 'الأعمال الأعلى تقييماً وشهرة عالمياً',
    searchTitle: 'نتائج البحث',
    watchlistTitle: 'قائمة المشاهدة الخاصة بك',
    watchlistSub: 'محفوظة ومرتبطة بحسابك / قاعدة البيانات',
    prevPage: 'السابق',
    nextPage: 'التالي',
    backToCatalog: 'العودة للمكتبة',
    theater: 'وضع المسرح',
    normalView: 'العرض العادي',
    addServerForEp: '+ إدارة مصادر الحلقة',
    modeLabel: 'النوع:',
    langLabel: 'اللغة:',
    all: 'الكل',
    sub: 'مترجم',
    dub: 'مدبلج',
    serversHeading: 'سيرفرات البث المتاحة لهذه الحلقة (HLS • MP4 • MPEG-DASH • CDN)',
    noSourcesNote: 'لا توجد مصادر بث مفعّلة لهذا الفلتر حالياً. يمكنك إضافة مصدر HLS / MP4 / WebM / MPEG-DASH من لوحة إدارة البث.',
    episodesHeading: 'المواسم والحلقات',
    prevEp: 'الحلقة السابقة',
    nextEp: 'الحلقة التالية',
    adminTitle: 'لوحة إدارة البث والسيرفرات (Streaming Management)',
    adminSub: 'تحكّم كامل بمزودي البث، مصادر الحلقات المستقلة (HLS / MP4 / WebM / MPEG-DASH)، الترجمات (SRT/VTT)، واختبار جاهزية السيرفرات.',
    tabSources: 'مصادر البث',
    tabProviders: 'مزودو البث',
    tabSubtitles: 'الترجمات (SRT/VTT)',
    addSourceTitle: 'إضافة مصدر بث جديد لحلقة',
    editSourceTitle: 'تعديل مصدر البث',
    saveSourceBtn: 'حفظ مصدر البث',
    updateSourceBtn: 'تحديث المصدر',
    emptySearchTitle: 'لا توجد نتائج مطابقة',
    emptySearchSub: 'جرّب تغيير التصنيف أو البحث بالاسم الإنجليزي أو العربي.',
    emptyWatchlistTitle: 'قائمتك فارغة حالياً',
    emptyWatchlistSub: 'احفظ أي أنمي لتجده هنا بسهولة.',
    epWord: 'الحلقة',
    seasonWord: 'الموسم',
    toastSaved: 'تمت الإضافة إلى قائمتي ✓',
    toastRemoved: 'تمت الإزالة من قائمتي',
    toastResumed: 'استكمال المشاهدة من',
    subTag: 'بث مباشر',
    footerNote: 'نظام بث أنمي متكامل ومستقل بالكامل (HLS / MPEG-DASH / MP4 / WebM)',
    genres: {
      All: 'الكل', Action: 'أكشن', Fantasy: 'خيال', Adventure: 'مغامرة',
      Drama: 'دراما', Comedy: 'كوميديا', 'Sci-Fi': 'خيال علمي', Romance: 'رومانسي'
    }
  },
  en: {
    dir: 'ltr',
    navSeasonal: 'Seasonal',
    navTop: 'Top Anime',
    navWatchlist: 'My List',
    navAdmin: 'Streaming Admin',
    searchPlaceholder: 'Search 25,000+ real anime...',
    liveJikan: 'Live connected to MyAnimeList',
    liveAnilist: 'Live connected to AniList (auto-updated)',
    liveCache: 'Live Anime Catalog (cached)',
    liveOffline: 'Local catalog fallback',
    watchNow: 'Watch Now',
    save: 'Add to List',
    saved: 'Saved ✓',
    continueWatching: 'Continue Watching',
    seasonalTitle: 'Currently Airing Seasonal Anime',
    seasonalSub: 'Direct in-site playback via HLS, MPEG-DASH, and MP4/WebM — zero YouTube dependency',
    topTitle: 'Top Rated Anime',
    topSub: 'Highest rated and most popular series worldwide',
    searchTitle: 'Search Results',
    watchlistTitle: 'Your Watchlist',
    watchlistSub: 'Saved in your database',
    prevPage: 'Previous',
    nextPage: 'Next',
    backToCatalog: 'Back to Library',
    theater: 'Theater Mode',
    normalView: 'Default View',
    addServerForEp: '+ Manage Episode Sources',
    modeLabel: 'Mode:',
    langLabel: 'Lang:',
    all: 'All',
    sub: 'Sub',
    dub: 'Dub',
    serversHeading: 'Available Streaming Servers (HLS • MP4 • MPEG-DASH • CDN)',
    noSourcesNote: 'No enabled streaming sources match this filter yet. Add HLS / MP4 / WebM / MPEG-DASH sources in Streaming Admin.',
    episodesHeading: 'Seasons & Episodes',
    prevEp: 'Previous',
    nextEp: 'Next Episode',
    adminTitle: 'Streaming Management Dashboard',
    adminSub: 'Manage legitimate providers, independent episode sources (HLS / MP4 / WebM / DASH), SRT/VTT subtitles, priorities, and live health checks.',
    tabSources: 'Sources',
    tabProviders: 'Providers',
    tabSubtitles: 'Subtitles',
    addSourceTitle: 'Add Streaming Source to Episode',
    editSourceTitle: 'Edit Streaming Source',
    saveSourceBtn: 'Save Streaming Source',
    updateSourceBtn: 'Update Source',
    emptySearchTitle: 'No matching anime found',
    emptySearchSub: 'Try another genre chip or search keyword.',
    emptyWatchlistTitle: 'Your watchlist is empty',
    emptyWatchlistSub: 'Save any anime to find it here anytime.',
    epWord: 'Episode',
    seasonWord: 'Season',
    toastSaved: 'Added to Watchlist ✓',
    toastRemoved: 'Removed from Watchlist',
    toastResumed: 'Resumed playback at',
    subTag: 'Direct Stream',
    footerNote: 'Independent multi-protocol anime streaming engine (HLS / DASH / MP4)',
    genres: {
      All: 'All', Action: 'Action', Fantasy: 'Fantasy', Adventure: 'Adventure',
      Drama: 'Drama', Comedy: 'Comedy', 'Sci-Fi': 'Sci-Fi', Romance: 'Romance'
    }
  },
  jp: {
    dir: 'ltr',
    navSeasonal: '今期アニメ',
    navTop: '人気ランキング',
    navWatchlist: 'マイリスト',
    navAdmin: '配信管理',
    searchPlaceholder: 'アニメを検索...',
    liveJikan: 'MyAnimeList連携中',
    liveAnilist: 'AniListリアルタイム連携中',
    liveCache: 'リアルタイムカタログ',
    liveOffline: 'ローカルカタログ',
    watchNow: '視聴する',
    save: 'リストに追加',
    saved: '保存済み ✓',
    continueWatching: '視聴を続ける',
    seasonalTitle: '今期放送中のアニメ',
    seasonalSub: 'HLS / MPEG-DASH / MP4・WebMによるサイト内直接再生',
    topTitle: '高評価アニメ一覧',
    topSub: '世界中で人気の名作・話題作',
    searchTitle: '検索結果',
    watchlistTitle: 'マイリスト',
    watchlistSub: '保存した作品一覧',
    prevPage: '前へ',
    nextPage: '次へ',
    backToCatalog: '一覧へ戻る',
    theater: 'シアター',
    normalView: '標準',
    addServerForEp: '+ ソース管理',
    modeLabel: '形式:',
    langLabel: '言語:',
    all: 'すべて',
    sub: '字幕',
    dub: '吹替',
    serversHeading: '利用可能な配信サーバー (HLS • MP4 • MPEG-DASH)',
    noSourcesNote: 'このエピソードの有効な配信ソースがありません。配信管理から追加してください。',
    episodesHeading: 'シーズン・エピソード',
    prevEp: '前の話',
    nextEp: '次の話',
    adminTitle: '配信ソース管理ダッシュボード',
    adminSub: 'プロバイダー、HLS/MP4/WebM/DASHソース、SRT/VTT字幕、優先度、死活監視を管理します。',
    tabSources: '配信ソース',
    tabProviders: 'プロバイダー',
    tabSubtitles: '字幕 (SRT/VTT)',
    addSourceTitle: '新しい配信ソースを追加',
    editSourceTitle: '配信ソースを編集',
    saveSourceBtn: 'ソースを保存',
    updateSourceBtn: 'ソースを更新',
    emptySearchTitle: '該当する作品が見つかりません',
    emptySearchSub: '別のキーワードをお試しください。',
    emptyWatchlistTitle: 'マイリストは空です',
    emptyWatchlistSub: '気になる作品を保存してください。',
    epWord: '第',
    seasonWord: 'シーズン',
    toastSaved: 'マイリストに追加しました ✓',
    toastRemoved: 'マイリストから削除しました',
    toastResumed: '前回の続きから再生:',
    subTag: '直接配信',
    footerNote: 'YouTube非依存マルチプロトコル配信システム',
    genres: {
      All: 'すべて', Action: 'アクション', Fantasy: 'ファンタジー', Adventure: '冒険',
      Drama: 'ドラマ', Comedy: 'コメディ', 'Sci-Fi': 'SF', Romance: 'ロマンス'
    }
  }
};

const ARABIC_TITLES = {
  52991: 'فريرين: ما وراء نهاية الرحلة',
  16498: 'هجوم العمالقة',
  21: 'ون بيس',
  38000: 'قاتل الشياطين',
  40748: 'جوجوتسو كايسن',
  11061: 'القناص (هنتر × هنتر)',
  5114: 'الخيميائي المعدني: الأخوّة',
  37521: 'فينلاند ساغا',
  50265: 'سباي × فاميلي',
  52299: 'سولو ليفلينغ',
  1535: 'مذكرة الموت',
  9253: 'شتاينز جيت',
  20: 'ناروتو',
  269: 'بليتش'
};

const ARABIC_SEARCH_MAP = {
  'ون بيس': 'One Piece',
  'هجوم العمالقة': 'Attack on Titan',
  'قاتل الشياطين': 'Demon Slayer',
  'جوجوتسو': 'Jujutsu Kaisen',
  'القناص': 'Hunter x Hunter',
  'ناروتو': 'Naruto',
  'بليتش': 'Bleach',
  'فريرين': 'Frieren',
  'سولو ليفلينغ': 'Solo Leveling',
  'مذكرة الموت': 'Death Note',
  'شتاينز جيت': 'Steins;Gate',
  'فينلاند': 'Vinland Saga',
  'سباي فاميلي': 'Spy x Family'
};

const GENRE_KEYS = ['All', 'Action', 'Fantasy', 'Adventure', 'Drama', 'Comedy', 'Sci-Fi', 'Romance'];
const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
const ANILIST_FIELDS = `
  id idMal title { romaji english native }
  description(asHtml: false) seasonYear startDate { year } averageScore episodes
  nextAiringEpisode { episode } status genres
  studios(isMain: true) { nodes { name } }
  coverImage { extraLarge large } bannerImage
  streamingEpisodes { title thumbnail url site }
`;

const DEFAULT_STATIC_PROVIDERS = [
  { id: 1, slug: 'hls-cdn', name: 'OB HLS Adaptive CDN', provider_type: 'hls', base_domain: '', requires_signed_url: 0, is_enabled: 1, priority: 1 },
  { id: 2, slug: 'direct-mp4', name: 'Direct MP4 / WebM Delivery', provider_type: 'mp4', base_domain: '', requires_signed_url: 0, is_enabled: 1, priority: 2 },
  { id: 3, slug: 'mpeg-dash', name: 'MPEG-DASH Adaptive Stream', provider_type: 'dash', base_domain: '', requires_signed_url: 0, is_enabled: 1, priority: 3 },
  { id: 4, slug: 'self-hosted-nginx', name: 'Self-Hosted Nginx HLS/MP4', provider_type: 'self_hosted', base_domain: '', requires_signed_url: 1, is_enabled: 1, priority: 4 }
];

const state = {
  backendAvailable: false,
  adminKeyRequired: false,
  uiLang: 'ar',
  theme: 'dark',
  view: 'catalog',
  catalogTab: 'seasonal',
  adminTab: 'sources',
  selectedGenre: 'All',
  page: 1,
  searchQuery: '',
  source: 'anilist',
  live: true,
  items: [],
  heroIndex: 0,
  heroTimer: null,
  watchlist: [],
  history: [],
  currentAnime: null,
  seasons: [],
  currentSeason: 1,
  currentEpisode: 1,
  episodes: [],
  playbackData: null,
  watchLang: 'all',
  watchMode: 'all',
  theater: false,
  providers: [],
  detailCache: {}
};

let player = null;

function t(key) { return I18N[state.uiLang][key] || I18N.ar[key] || key; }
function getDisplayTitle(a) {
  if (!a) return '';
  if (state.uiLang === 'ar') return a.title_ar || a.title_english || a.title;
  if (state.uiLang === 'jp') return a.title_japanese || a.title;
  return a.title_english || a.title;
}
function getDisplaySynopsis(a) {
  if (!a) return '';
  return state.uiLang === 'ar' ? (a.synopsis || a.synopsis_en || '') : (a.synopsis_en || a.synopsis || '');
}
function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function fmtMinSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
function showToast(msg) {
  const box = document.getElementById('toastContainer');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2600);
}
function lsGet(k, fb) { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } }
function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
function getAdminHeaders() {
  const key = document.getElementById('adminGlobalKey')?.value?.trim();
  return key ? { 'X-Admin-Key': key } : {};
}

async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

function normalizeAniListItem(m) {
  const malId = Number(m.idMal || m.id);
  const desc = (m.description || '').replace(/<[^>]+>/g, '').trim();
  return {
    mal_id: malId,
    title: m.title?.romaji || m.title?.english || 'Untitled',
    title_english: m.title?.english || m.title?.romaji || '',
    title_japanese: m.title?.native || '',
    title_ar: ARABIC_TITLES[malId] || m.title?.english || m.title?.romaji || '',
    synopsis: desc,
    synopsis_en: desc,
    year: m.seasonYear || m.startDate?.year || null,
    score: m.averageScore ? Number((m.averageScore / 10).toFixed(2)) : null,
    episodes: m.episodes || (m.nextAiringEpisode ? m.nextAiringEpisode.episode - 1 : null),
    status: m.status || 'Unknown',
    studios: (m.studios?.nodes || []).map((s) => s.name),
    genres: m.genres || [],
    poster_url: m.coverImage?.extraLarge || m.coverImage?.large || './assets/anime_silent_rain.jpg',
    banner_url: m.bannerImage || '',
    fallback_poster: './assets/anime_silent_rain.jpg',
    streaming_episodes: Array.isArray(m.streamingEpisodes) ? m.streamingEpisodes : []
  };
}

function translateArabicQuery(raw) {
  const trimmed = String(raw || '').trim();
  for (const [ar, en] of Object.entries(ARABIC_SEARCH_MAP)) {
    if (trimmed.includes(ar)) return en;
  }
  return trimmed;
}

// ==================== DATA ADAPTER (BACKEND SQLITE OR STATIC FALLBACK) ====================
async function fetchCatalogData(tab, page, query) {
  if (state.backendAvailable) {
    if (tab === 'seasonal') return apiJson(`./api/anime/seasonal?page=${page}`);
    if (tab === 'top') return apiJson(`./api/anime/top?page=${page}`);
    return apiJson(`./api/anime/search?q=${encodeURIComponent(query)}&page=${page}`);
  }
  const sort = tab === 'seasonal' ? ['TRENDING_DESC', 'POPULARITY_DESC'] : tab === 'search' ? ['SEARCH_MATCH', 'POPULARITY_DESC'] : ['SCORE_DESC', 'POPULARITY_DESC'];
  const statusFilter = tab === 'seasonal' ? ', status: RELEASING' : '';
  const translated = tab === 'search' ? translateArabicQuery(query) : '';
  const searchFilter = translated ? ', search: $search' : '';
  const gql = `query ($page: Int, $perPage: Int${translated ? ', $search: String' : ''}) { Page(page: $page, perPage: $perPage) { media(type: ANIME, sort: [${sort.join(', ')}]${statusFilter}${searchFilter}, isAdult: false) { ${ANILIST_FIELDS} } } }`;
  const res = await fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: gql, variables: { page, perPage: 20, ...(translated ? { search: translated } : {}) } })
  });
  const json = await res.json();
  const items = (json?.data?.Page?.media || []).filter((m) => m.idMal).map(normalizeAniListItem);
  for (const it of items) state.detailCache[it.mal_id] = it;
  return { source: 'anilist', live: true, items };
}

async function fetchAnimeAndEpisodes(malId, season = 1) {
  if (state.backendAvailable) {
    const [d, e] = await Promise.all([
      apiJson(`./api/anime/${malId}`),
      apiJson(`./api/anime/${malId}/episodes?season=${season}`)
    ]);
    return { item: d.item, seasons: d.seasons || [{ season_number: 1, title: 'Season 1' }], episodes: e.items || [] };
  }
  let item = state.detailCache[malId];
  if (!item) {
    const gql = `query ($idMal: Int) { Media(idMal: $idMal, type: ANIME) { ${ANILIST_FIELDS} } }`;
    const res = await fetch(ANILIST_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: gql, variables: { idMal: Number(malId) } }) });
    const json = await res.json();
    if (json?.data?.Media) {
      item = normalizeAniListItem(json.data.Media);
      state.detailCache[malId] = item;
    }
  }
  const count = Math.min(Math.max(Number(item?.episodes) || 12, 1), 100);
  const episodes = Array.from({ length: count }, (_, idx) => ({
    number: idx + 1,
    title: item?.streaming_episodes?.[idx]?.title || `Episode ${idx + 1}`,
    title_japanese: `第${idx + 1}話`,
    progress_sec: 0,
    duration_sec: 0
  }));
  return { item, seasons: [{ season_number: 1, title: 'Season 1' }], episodes };
}

async function fetchEpisodePlayback(malId, season, ep) {
  if (state.backendAvailable) {
    return apiJson(`./api/episodes/${malId}/${season}/${ep}/playback`);
  }
  // Static mode fallback (reads localStorage custom sources — zero hardcoded video URLs!)
  const allSrc = lsGet('ob_v3_sources', []);
  const sources = allSrc
    .filter((s) => Number(s.anime_mal_id) === Number(malId) && Number(s.season_number) === Number(season) && Number(s.episode_number) === Number(ep) && s.is_enabled !== false)
    .sort((a, b) => Number(b.is_default) - Number(a.is_default) || Number(a.priority) - Number(b.priority))
    .map((s) => ({ ...s, playback_url: s.stream_url }));
  const allSubs = lsGet('ob_v3_subtitles', []).filter((s) => Number(s.anime_mal_id) === Number(malId) && Number(s.season_number) === Number(season) && Number(s.episode_number) === Number(ep));
  const subtitles = allSubs.map((s) => ({
    ...s,
    vtt_url: s.content ? URL.createObjectURL(new Blob([s.content.startsWith('WEBVTT') ? s.content : `WEBVTT\n\n${s.content.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2')}`], { type: 'text/vtt' })) : s.source_url
  }));
  const progMap = lsGet('ob_v3_progress', {});
  const p = progMap[`${malId}-${season}-${ep}`] || { progress_sec: 0, duration_sec: 0 };
  return {
    episode: { anime_mal_id: malId, season_number: season, episode_number: ep, intro_start_sec: 5, intro_end_sec: 90, outro_start_sec: 1320, outro_end_sec: 1440 },
    sources,
    subtitles,
    progress: p
  };
}

async function savePlaybackProgress(sec, dur) {
  if (!state.currentAnime) return;
  const payload = {
    anime_mal_id: state.currentAnime.mal_id,
    season_number: state.currentSeason,
    episode_number: state.currentEpisode,
    title: getDisplayTitle(state.currentAnime),
    poster_url: state.currentAnime.poster_url || '',
    progress_sec: Math.floor(sec || 0),
    duration_sec: Math.floor(dur || 0)
  };
  if (state.backendAvailable) {
    try {
      const res = await apiJson('./api/progress', { method: 'POST', body: JSON.stringify(payload) });
      state.history = res.history || state.history;
    } catch { /* ignore */ }
  } else {
    const progMap = lsGet('ob_v3_progress', {});
    progMap[`${payload.anime_mal_id}-${payload.season_number}-${payload.episode_number}`] = { progress_sec: payload.progress_sec, duration_sec: payload.duration_sec };
    lsSet('ob_v3_progress', progMap);
    state.history = [{ ...payload, mal_id: payload.anime_mal_id }, ...state.history.filter((h) => Number(h.mal_id) !== Number(payload.anime_mal_id))].slice(0, 20);
    lsSet('ob_v3_history', state.history);
  }
}

async function loadUserCollections() {
  if (state.backendAvailable) {
    const [wl, hist] = await Promise.all([apiJson('./api/watchlist'), apiJson('./api/history')]);
    state.watchlist = wl.items || [];
    state.history = hist.items || [];
  } else {
    state.watchlist = lsGet('ob_v3_watchlist', []);
    state.history = lsGet('ob_v3_history', []);
  }
  updateWatchlistBadge();
}

function isSaved(malId) { return state.watchlist.some((w) => Number(w.mal_id) === Number(malId)); }

async function toggleWatchlist(anime) {
  const already = isSaved(anime.mal_id);
  if (state.backendAvailable) {
    const res = already
      ? await apiJson(`./api/watchlist/${anime.mal_id}`, { method: 'DELETE' })
      : await apiJson('./api/watchlist', { method: 'POST', body: JSON.stringify({ mal_id: anime.mal_id, title: anime.title_english || anime.title, title_ar: anime.title_ar || '', poster_url: anime.poster_url || '', score: anime.score || 0, year: anime.year || 0, episodes: anime.episodes || 0 }) });
    state.watchlist = res.items || [];
  } else {
    if (already) state.watchlist = state.watchlist.filter((w) => Number(w.mal_id) !== Number(anime.mal_id));
    else state.watchlist.unshift({ mal_id: anime.mal_id, title: anime.title_english || anime.title, title_ar: anime.title_ar || '', poster_url: anime.poster_url || '', score: anime.score || 0, year: anime.year || 0, episodes: anime.episodes || 0 });
    lsSet('ob_v3_watchlist', state.watchlist);
  }
  showToast(already ? t('toastRemoved') : t('toastSaved'));
  updateWatchlistBadge();
  if (state.view === 'catalog') state.catalogTab === 'watchlist' ? loadCatalog() : renderCatalog();
  if (state.view === 'watch') renderWatchDetails();
}

// ==================== UI CHROME & VIEWS ====================
function updateWatchlistBadge() {
  const badge = document.getElementById('watchlistBadge');
  badge.textContent = state.watchlist.length;
  badge.classList.toggle('hidden', state.watchlist.length === 0);
}

function applyUiChrome() {
  document.documentElement.lang = state.uiLang;
  document.documentElement.dir = t('dir');
  document.documentElement.dataset.theme = state.theme;

  document.getElementById('sunIcon').classList.toggle('hidden', state.theme !== 'dark');
  document.getElementById('moonIcon').classList.toggle('hidden', state.theme === 'dark');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    const nav = btn.dataset.nav;
    if (nav === 'seasonal') btn.textContent = t('navSeasonal');
    if (nav === 'top') btn.textContent = t('navTop');
    if (nav === 'admin') btn.textContent = t('navAdmin');
    if (nav === 'watchlist') btn.querySelector('.nav-watchlist-text').textContent = t('navWatchlist');
    btn.classList.toggle('active', (state.view === 'admin' && nav === 'admin') || (state.view === 'catalog' && state.catalogTab === nav));
  });

  document.querySelectorAll('[data-uilang]').forEach((b) => b.classList.toggle('active', b.dataset.uilang === state.uiLang));
  document.getElementById('searchInput').placeholder = t('searchPlaceholder');
  document.getElementById('prevPageBtn').textContent = t('prevPage');
  document.getElementById('nextPageBtn').textContent = t('nextPage');
  document.getElementById('backBtn').textContent = t('backToCatalog');
  document.getElementById('theaterBtn').textContent = state.theater ? t('normalView') : t('theater');
  document.getElementById('addServerForEpBtn').textContent = t('addServerForEp');
  document.getElementById('modeLabel').textContent = t('modeLabel');
  document.getElementById('langLabel').textContent = t('langLabel');
  document.querySelector('[data-watchmode="all"]').textContent = t('all');
  document.querySelector('[data-watchmode="sub"]').textContent = t('sub');
  document.querySelector('[data-watchmode="dub"]').textContent = t('dub');
  document.querySelector('[data-watchlang="all"]').textContent = t('all');
  document.getElementById('serversHeading').textContent = t('serversHeading');
  document.getElementById('episodesHeading').textContent = t('episodesHeading');
  document.getElementById('prevEpBtn').textContent = t('prevEp');
  document.getElementById('nextEpBtn').textContent = t('nextEp');
  document.getElementById('historyHeading').textContent = t('continueWatching');
  document.getElementById('adminTitle').textContent = t('adminTitle');
  document.getElementById('adminSub').textContent = t('adminSub');
  document.querySelector('[data-admintab="sources"]').textContent = t('tabSources');
  document.querySelector('[data-admintab="providers"]').textContent = t('tabProviders');
  document.querySelector('[data-admintab="subtitles"]').textContent = t('tabSubtitles');
  document.getElementById('footerNote').textContent = t('footerNote');
  syncSourceFormHeader();
  updateWatchlistBadge();
}

function switchView(viewName) {
  if (state.view === 'watch' && viewName !== 'watch') player?.stop();
  if (viewName !== 'catalog') stopHeroAutoRotate();
  state.view = viewName;
  document.getElementById('catalogView').classList.toggle('hidden', viewName !== 'catalog');
  document.getElementById('watchView').classList.toggle('hidden', viewName !== 'watch');
  document.getElementById('adminView').classList.toggle('hidden', viewName !== 'admin');
  applyUiChrome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== CATALOG & HERO CAROUSEL ====================
function stopHeroAutoRotate() { if (state.heroTimer) { clearInterval(state.heroTimer); state.heroTimer = null; } }
function startHeroAutoRotate() {
  stopHeroAutoRotate();
  const count = Math.min(5, state.items.length);
  if (count <= 1) return;
  state.heroTimer = setInterval(() => {
    if (state.view !== 'catalog') return;
    state.heroIndex = (state.heroIndex + 1) % count;
    renderHeroSlide();
  }, 5500);
}

function renderHeroSlide() {
  const slides = state.items.slice(0, 5);
  const heroCard = document.getElementById('heroCard');
  const show = (state.catalogTab === 'seasonal' || state.catalogTab === 'top') && state.page === 1 && slides.length > 0;
  heroCard.classList.toggle('hidden', !show);
  if (!show) { stopHeroAutoRotate(); return; }

  const idx = state.heroIndex % slides.length;
  const hero = slides[idx];
  const heroImg = document.getElementById('heroBg');
  const fallback = (hero.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
  heroImg.src = hero.banner_url || hero.poster_url || fallback;
  heroImg.onerror = () => { heroImg.src = fallback; };
  document.getElementById('heroScore').textContent = hero.score ? `★ ${Number(hero.score).toFixed(2)}` : 'HD';
  document.getElementById('heroYear').textContent = hero.year || '';
  document.getElementById('heroEps').textContent = hero.episodes ? `${hero.episodes} EP` : '';
  document.getElementById('heroStudio').textContent = (hero.studios || []).slice(0, 1).join('');
  document.getElementById('heroTitle').textContent = getDisplayTitle(hero);
  document.getElementById('heroSubTitle').textContent = hero.title_japanese || hero.title;
  document.getElementById('heroSynopsis').textContent = getDisplaySynopsis(hero);
  document.getElementById('heroWatchBtn').textContent = t('watchNow');
  document.getElementById('heroSaveBtn').textContent = isSaved(hero.mal_id) ? t('saved') : t('save');
  document.getElementById('heroWatchBtn').onclick = () => openWatchRoom(hero.mal_id, 1, 1);
  document.getElementById('heroSaveBtn').onclick = () => toggleWatchlist(hero);

  const dots = document.getElementById('heroDots');
  dots.innerHTML = '';
  slides.forEach((s, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `hero-dot ${i === idx ? 'active' : ''}`;
    dot.addEventListener('click', () => { state.heroIndex = i; renderHeroSlide(); startHeroAutoRotate(); });
    dots.appendChild(dot);
  });
}

function renderGenreChips() {
  const strip = document.getElementById('genreStrip');
  const show = state.catalogTab !== 'watchlist';
  strip.classList.toggle('hidden', !show);
  if (!show) return;
  strip.innerHTML = '';
  GENRE_KEYS.forEach((gk) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `genre-chip ${state.selectedGenre === gk ? 'active' : ''}`;
    btn.textContent = I18N[state.uiLang].genres[gk] || gk;
    btn.addEventListener('click', () => { state.selectedGenre = gk; renderGenreChips(); renderAnimeGridOnly(); });
    strip.appendChild(btn);
  });
}

async function loadCatalog() {
  switchView('catalog');
  state.heroIndex = 0;
  if (state.catalogTab === 'watchlist') {
    state.items = state.watchlist.map((w) => ({
      mal_id: w.mal_id, title: w.title, title_english: w.title, title_ar: w.title_ar || w.title,
      poster_url: w.poster_url, fallback_poster: './assets/anime_silent_rain.jpg', score: w.score, year: w.year, episodes: w.episodes, genres: []
    }));
    renderCatalog();
    return;
  }

  const loader = document.getElementById('catalogLoader');
  loader.innerHTML = Array.from({ length: 8 }, () => '<div class="skeleton-card"></div>').join('');
  loader.classList.remove('hidden');
  document.getElementById('animeGrid').classList.add('hidden');
  document.getElementById('catalogEmpty').classList.add('hidden');

  try {
    const data = await fetchCatalogData(state.catalogTab, state.page, state.searchQuery);
    state.items = data.items || [];
    state.source = data.source || 'anilist';
    state.live = Boolean(data.live);
  } catch (err) {
    console.error(err);
    state.items = [];
    state.live = false;
  } finally {
    loader.classList.add('hidden');
    renderCatalog();
  }
}

function renderCatalog() {
  document.getElementById('liveDot').classList.toggle('offline', !state.live);
  const st = document.getElementById('liveStatusText');
  st.textContent = state.source === 'jikan' ? t('liveJikan') : state.source === 'anilist' ? t('liveAnilist') : state.source === 'cache' ? t('liveCache') : t('liveOffline');

  const titleEl = document.getElementById('catalogTitle');
  const subEl = document.getElementById('catalogSub');
  if (state.catalogTab === 'seasonal') { titleEl.textContent = t('seasonalTitle'); subEl.textContent = t('seasonalSub'); }
  else if (state.catalogTab === 'top') { titleEl.textContent = t('topTitle'); subEl.textContent = t('topSub'); }
  else if (state.catalogTab === 'search') { titleEl.textContent = `${t('searchTitle')}: "${state.searchQuery}"`; subEl.textContent = ''; }
  else { titleEl.textContent = t('watchlistTitle'); subEl.textContent = t('watchlistSub'); }

  document.getElementById('paginationWrap').classList.toggle('hidden', state.catalogTab === 'watchlist');
  document.getElementById('pageIndicator').textContent = `${state.page}`;
  document.getElementById('prevPageBtn').disabled = state.page <= 1;
  document.getElementById('nextPageBtn').disabled = !state.live || state.items.length < 15;

  renderHeroSlide();
  startHeroAutoRotate();
  renderHistoryStrip();
  renderGenreChips();
  renderAnimeGridOnly();
}

function renderAnimeGridOnly() {
  const visible = state.selectedGenre === 'All' || state.catalogTab === 'watchlist'
    ? state.items
    : state.items.filter((a) => (a.genres || []).some((g) => g.toLowerCase() === state.selectedGenre.toLowerCase()));

  document.getElementById('catalogStats').textContent = `${visible.length} ANIME • HLS / DASH / MP4`;
  const grid = document.getElementById('animeGrid');
  const empty = document.getElementById('catalogEmpty');
  grid.innerHTML = '';

  if (visible.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    document.getElementById('emptyTitle').textContent = state.catalogTab === 'watchlist' ? t('emptyWatchlistTitle') : t('emptySearchTitle');
    document.getElementById('emptySub').textContent = state.catalogTab === 'watchlist' ? t('emptyWatchlistSub') : t('emptySearchSub');
    return;
  }

  empty.classList.add('hidden');
  grid.classList.remove('hidden');

  visible.forEach((anime, index) => {
    const saved = isSaved(anime.mal_id);
    const card = document.createElement('article');
    card.className = 'anime-card';
    card.style.animationDelay = `${Math.min(index * 36, 360)}ms`;
    const fallback = (anime.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
    card.innerHTML = `
      <div class="poster-box">
        <img src="${escapeHtml(anime.poster_url || fallback)}" alt="${escapeHtml(getDisplayTitle(anime))}" loading="lazy" />
        ${anime.score ? `<span class="poster-score">★ ${Number(anime.score).toFixed(1)}</span>` : ''}
        <span class="poster-sub-tag">${escapeHtml(t('subTag'))}</span>
        <button type="button" class="poster-save-btn" aria-label="${escapeHtml(t('save'))}">
          <svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"></path>
          </svg>
        </button>
        <div class="poster-play-overlay"><span class="poster-play-circle"><svg viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z"/></svg></span></div>
      </div>
      <h3 class="card-title">${escapeHtml(getDisplayTitle(anime))}</h3>
      <p class="card-meta"><span>${anime.year || '—'}</span><span>${anime.episodes ? `${anime.episodes} EP` : 'Ongoing'}</span></p>
    `;
    const img = card.querySelector('img');
    img.addEventListener('error', () => { if (!img.dataset.fb) { img.dataset.fb = '1'; img.src = fallback; } });
    card.addEventListener('click', (e) => { if (!e.target.closest('.poster-save-btn')) openWatchRoom(anime.mal_id, 1, 1); });
    card.querySelector('.poster-save-btn').addEventListener('click', (e) => { e.stopPropagation(); toggleWatchlist(anime); });
    grid.appendChild(card);
  });
}

function renderHistoryStrip() {
  const sec = document.getElementById('historySection');
  const row = document.getElementById('historyRow');
  const show = state.catalogTab === 'seasonal' && state.page === 1 && state.history.length > 0;
  sec.classList.toggle('hidden', !show);
  if (!show) return;
  row.innerHTML = '';
  for (const h of state.history.slice(0, 4)) {
    const pct = h.duration_sec > 0 ? Math.min(100, Math.round((h.progress_sec / h.duration_sec) * 100)) : 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item';
    btn.innerHTML = `
      <img class="history-thumb" src="${escapeHtml(h.poster_url || './assets/anime_silent_rain.jpg')}" alt="" />
      <div style="min-width:0;flex:1">
        <div class="card-title">${escapeHtml(h.title)}</div>
        <div class="muted-text text-xs">S${h.season_number || 1} • ${escapeHtml(t('epWord'))} ${h.episode_number}${h.progress_sec > 0 ? ` (${fmtMinSec(h.progress_sec)})` : ''}</div>
        ${pct > 0 ? `<div class="ep-prog-bar"><div class="ep-prog-fill" style="width:${pct}%"></div></div>` : ''}
      </div>
    `;
    btn.querySelector('img').addEventListener('error', (e) => { e.target.src = './assets/anime_silent_rain.jpg'; });
    btn.addEventListener('click', () => openWatchRoom(h.mal_id, h.season_number || 1, h.episode_number || 1));
    row.appendChild(btn);
  }
}

// ==================== WATCH ROOM (MULTI-PROTOCOL STREAMING) ====================
function ensurePlayerMounted() {
  if (player) return;
  player = new window.OBAnimePlayer(document.getElementById('playerMount'), {
    hasNextEpisode: () => state.currentEpisode < state.episodes.length,
    onNextEpisode: () => { if (state.currentEpisode < state.episodes.length) switchEpisode(state.currentEpisode + 1); },
    onPrevEpisode: () => { if (state.currentEpisode > 1) switchEpisode(state.currentEpisode - 1); },
    onOpenAdmin: () => openAdminPrefilled(state.currentAnime?.mal_id, state.currentSeason, state.currentEpisode),
    onProgress: (sec, dur) => savePlaybackProgress(sec, dur),
    onResume: (sec) => showToast(`${t('toastResumed')} ${fmtMinSec(sec)}`),
    onSourceChange: (src) => {
      document.getElementById('watchActivePill').textContent =
        `S${state.currentSeason}E${state.currentEpisode} • ${src.stream_type.toUpperCase()} • ${src.max_quality}`;
      highlightActiveServerCard(src.id);
    },
    onSourceError: (src, reason, hasFallback) => {
      if (hasFallback) showToast(`${src?.name || 'Server'} فشل — جاري التبديل تلقائياً...`);
    }
  });
}

async function openWatchRoom(malId, seasonNum = 1, epNum = 1) {
  switchView('watch');
  ensurePlayerMounted();
  state.currentSeason = Number(seasonNum) || 1;
  state.currentEpisode = Number(epNum) || 1;

  try {
    const [{ item, seasons, episodes }, playback] = await Promise.all([
      fetchAnimeAndEpisodes(malId, state.currentSeason),
      fetchEpisodePlayback(malId, state.currentSeason, state.currentEpisode)
    ]);
    state.currentAnime = item;
    state.seasons = seasons;
    state.episodes = episodes;
    state.playbackData = playback;

    renderSeasonSelect();
    renderWatchDetails();
    renderEpisodesList();
    renderSourcesAndLoadPlayer(false);
  } catch (err) {
    console.error(err);
    showToast(`Error: ${err.message}`);
  }
}

async function switchEpisode(epNum) {
  if (!state.currentAnime) return;
  state.currentEpisode = Number(epNum);
  try {
    state.playbackData = await fetchEpisodePlayback(state.currentAnime.mal_id, state.currentSeason, state.currentEpisode);
    renderWatchDetails();
    renderEpisodesList();
    renderSourcesAndLoadPlayer(true);
  } catch (err) {
    console.error(err);
  }
}

function renderSeasonSelect() {
  const sel = document.getElementById('seasonSelect');
  sel.innerHTML = '';
  const list = state.seasons.length > 0 ? state.seasons : [{ season_number: 1, title: `${t('seasonWord')} 1` }];
  list.forEach((s) => {
    const opt = document.createElement('option');
    opt.value = String(s.season_number);
    opt.textContent = s.title || `${t('seasonWord')} ${s.season_number}`;
    sel.appendChild(opt);
  });
  sel.value = String(state.currentSeason);
}

function getFilteredSources() {
  const all = state.playbackData?.sources || [];
  return all.filter((s) => {
    if (state.watchMode !== 'all' && s.mode !== state.watchMode) return false;
    if (state.watchLang !== 'all' && s.language !== state.watchLang) return false;
    return true;
  });
}

function highlightActiveServerCard(sourceId) {
  document.querySelectorAll('#serversGrid .server-card-btn').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.sourceId) === Number(sourceId));
  });
}

function renderSourcesAndLoadPlayer(autoPlay = false) {
  document.querySelectorAll('.watch-mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.watchmode === state.watchMode));
  document.querySelectorAll('.watch-lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.watchlang === state.watchLang));

  const sources = getFilteredSources();
  document.getElementById('serverCountInfo').textContent = `${sources.length} SOURCES`;

  const grid = document.getElementById('serversGrid');
  grid.innerHTML = '';

  if (sources.length === 0) {
    const p = document.createElement('p');
    p.className = 'muted-text text-xs';
    p.style.margin = '0';
    p.textContent = t('noSourcesNote');
    grid.appendChild(p);
    document.getElementById('watchActivePill').textContent = `S${state.currentSeason}E${state.currentEpisode}`;
  } else {
    sources.forEach((src, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `server-card-btn ${idx === 0 ? 'active' : ''}`;
      btn.dataset.sourceId = String(src.id);
      const langLbl = src.language === 'ar' ? 'العربية' : src.language === 'en' ? 'EN' : 'JP';
      const modeLbl = src.mode === 'dub' ? t('dub') : t('sub');
      const statusBadge = src.last_status === 'online'
        ? `<span class="status-badge online">● ${src.last_latency_ms ? `${src.last_latency_ms}ms` : 'OK'}</span>`
        : src.last_status === 'offline'
          ? '<span class="status-badge offline">● Offline</span>'
          : '';
      btn.innerHTML = `
        <div style="min-width:0">
          <div class="server-card-name">${src.is_default ? '★ ' : ''}${escapeHtml(src.name)}</div>
          <div class="server-card-meta">${escapeHtml(src.provider_name)} • ${langLbl} (${modeLbl})${src.signed ? ' • Signed' : ''}</div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
          <span class="meta-pill mono">${escapeHtml(src.stream_type.toUpperCase())} ${escapeHtml(src.max_quality)}</span>
          ${statusBadge}
        </div>
      `;
      btn.addEventListener('click', () => {
        player.playSourceByIndex(idx, { autoPlay: true, preserveTime: true });
      });
      grid.appendChild(btn);
    });
  }

  player.loadEpisode({
    episode: state.playbackData?.episode,
    sources,
    subtitles: state.playbackData?.subtitles || [],
    progressSec: state.playbackData?.progress?.progress_sec || 0,
    autoPlay
  });
}

function renderWatchDetails() {
  const anime = state.currentAnime;
  if (!anime) return;
  const epObj = state.episodes.find((e) => e.number === state.currentEpisode);
  document.getElementById('watchMetaRow').textContent = [
    (anime.studios || []).join(', '), anime.year, anime.score ? `★ ${Number(anime.score).toFixed(2)}` : '', `MAL #${anime.mal_id}`
  ].filter(Boolean).join(' • ');
  document.getElementById('watchTitle').textContent = getDisplayTitle(anime);
  document.getElementById('watchEpTitle').textContent =
    state.uiLang === 'jp'
      ? `S${state.currentSeason} 第${state.currentEpisode}話 — ${epObj?.title_japanese || epObj?.title || ''}`
      : `${t('seasonWord')} ${state.currentSeason} • ${t('epWord')} ${state.currentEpisode}${epObj?.title ? ` — ${epObj.title}` : ''}`;
  document.getElementById('watchSynopsis').textContent = getDisplaySynopsis(anime);
  document.getElementById('watchSaveBtn').textContent = isSaved(anime.mal_id) ? t('saved') : t('save');
  document.getElementById('prevEpBtn').disabled = state.currentEpisode <= 1;
  document.getElementById('nextEpBtn').disabled = state.currentEpisode >= state.episodes.length;
  document.getElementById('watchGenres').innerHTML = (anime.genres || []).map((g) => `<span class="meta-pill">${escapeHtml(g)}</span>`).join('');
}

function renderEpisodesList() {
  const list = document.getElementById('episodesList');
  list.innerHTML = '';
  for (const ep of state.episodes) {
    const pct = ep.duration_sec > 0 ? Math.min(100, Math.round((ep.progress_sec / ep.duration_sec) * 100)) : 0;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ep-btn ${ep.number === state.currentEpisode ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="ep-num mono">${String(ep.number).padStart(2, '0')}</span>
      <div style="min-width:0;flex:1">
        <div class="ep-title-text">${escapeHtml(state.uiLang === 'jp' && ep.title_japanese ? ep.title_japanese : ep.title)}</div>
        ${pct > 0 ? `<div class="ep-prog-bar"><div class="ep-prog-fill" style="width:${pct}%"></div></div>` : ''}
      </div>
      ${ep.sources_count > 0 ? `<span class="meta-pill mono">${ep.sources_count}</span>` : ''}
    `;
    btn.addEventListener('click', () => switchEpisode(ep.number));
    list.appendChild(btn);
  }
}

// ==================== ADMIN STREAMING MANAGEMENT DASHBOARD ====================
function switchAdminTab(tab) {
  state.adminTab = tab;
  document.querySelectorAll('.admin-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.admintab === tab));
  document.getElementById('adminSourcesTab').classList.toggle('hidden', tab !== 'sources');
  document.getElementById('adminProvidersTab').classList.toggle('hidden', tab !== 'providers');
  document.getElementById('adminSubtitlesTab').classList.toggle('hidden', tab !== 'subtitles');
  if (tab === 'sources') loadAdminSources();
  if (tab === 'providers') loadAdminProviders();
  if (tab === 'subtitles') loadAdminSubtitles();
}

function openAdminPrefilled(malId, seasonNum = 1, epNum = 1) {
  switchView('admin');
  if (malId) {
    document.getElementById('srcMalId').value = malId;
    document.getElementById('subMalId').value = malId;
    document.getElementById('filterSrcMal').value = malId;
  }
  document.getElementById('srcSeason').value = seasonNum;
  document.getElementById('srcEpisode').value = epNum;
  document.getElementById('subSeason').value = seasonNum;
  document.getElementById('subEpisode').value = epNum;
  loadAdminProviders().then(() => switchAdminTab('sources'));
}

function syncSourceFormHeader() {
  const editing = Boolean(document.getElementById('srcEditId')?.value);
  const titleEl = document.getElementById('sourceFormTitle');
  const saveEl = document.getElementById('saveSourceBtn');
  if (titleEl) titleEl.textContent = editing ? t('editSourceTitle') : t('addSourceTitle');
  if (saveEl) saveEl.textContent = editing ? t('updateSourceBtn') : t('saveSourceBtn');
  document.getElementById('cancelEditSourceBtn')?.classList.toggle('hidden', !editing);
}

function populateProviderDropdowns() {
  const sel = document.getElementById('srcProvider');
  const filterSel = document.getElementById('filterSrcProvider');
  if (!sel || !filterSel) return;
  const curFilter = filterSel.value;
  sel.innerHTML = '';
  filterSel.innerHTML = '<option value="">كل المزودين</option>';
  state.providers.forEach((p) => {
    const o1 = document.createElement('option');
    o1.value = String(p.id);
    o1.textContent = `${p.name} (${p.provider_type.toUpperCase()})`;
    sel.appendChild(o1);
    const o2 = o1.cloneNode(true);
    filterSel.appendChild(o2);
  });
  filterSel.value = curFilter;
}

async function loadAdminProviders() {
  try {
    state.providers = state.backendAvailable
      ? (await apiJson('./api/admin/providers')).providers || []
      : lsGet('ob_v3_providers', DEFAULT_STATIC_PROVIDERS);
    populateProviderDropdowns();
    document.getElementById('providersCount').textContent = `${state.providers.length}`;
    const list = document.getElementById('adminProvidersList');
    list.innerHTML = '';
    for (const p of state.providers) {
      const row = document.createElement('div');
      row.className = 'admin-srv-row';
      row.innerHTML = `
        <div style="min-width:0">
          <div class="server-card-name">${escapeHtml(p.name)}</div>
          <div class="server-card-meta mono">${escapeHtml(p.provider_type.toUpperCase())} • P${p.priority} ${p.requires_signed_url ? '• Signed' : ''} ${p.base_domain ? `• ${escapeHtml(p.base_domain)}` : ''}</div>
        </div>
        <div class="admin-srv-actions">
          <button type="button" class="btn btn-outline btn-sm toggle-prov-btn">${p.is_enabled ? 'مفعّل ✓' : 'معطّل'}</button>
          <button type="button" class="btn btn-outline btn-sm del-prov-btn">حذف</button>
        </div>
      `;
      row.querySelector('.toggle-prov-btn').addEventListener('click', async () => {
        if (state.backendAvailable) {
          await apiJson(`./api/admin/providers/${p.id}`, { method: 'PATCH', headers: getAdminHeaders(), body: JSON.stringify({ is_enabled: !p.is_enabled }) });
        } else {
          p.is_enabled = p.is_enabled ? 0 : 1;
          lsSet('ob_v3_providers', state.providers);
        }
        loadAdminProviders();
      });
      row.querySelector('.del-prov-btn').addEventListener('click', async () => {
        if (state.backendAvailable) {
          await apiJson(`./api/admin/providers/${p.id}`, { method: 'DELETE', headers: getAdminHeaders() });
        } else {
          lsSet('ob_v3_providers', state.providers.filter((x) => x.id !== p.id));
        }
        loadAdminProviders();
      });
      list.appendChild(row);
    }
  } catch (err) {
    console.error(err);
  }
}

async function loadAdminSources() {
  try {
    const malFilter = document.getElementById('filterSrcMal').value.trim();
    const typeFilter = document.getElementById('filterSrcType').value;
    const provFilter = document.getElementById('filterSrcProvider').value;
    let sources = [];
    if (state.backendAvailable) {
      const qs = new URLSearchParams();
      if (malFilter) qs.set('mal_id', malFilter);
      if (typeFilter) qs.set('stream_type', typeFilter);
      if (provFilter) qs.set('provider_id', provFilter);
      sources = (await apiJson(`./api/admin/sources?${qs.toString()}`)).sources || [];
    } else {
      sources = lsGet('ob_v3_sources', []).filter((s) => {
        if (malFilter && Number(s.anime_mal_id) !== Number(malFilter)) return false;
        if (typeFilter && s.stream_type !== typeFilter) return false;
        if (provFilter && Number(s.provider_id) !== Number(provFilter)) return false;
        return true;
      });
    }

    document.getElementById('sourcesTotalCount').textContent = `${sources.length}`;
    const list = document.getElementById('adminSourcesList');
    list.innerHTML = '';

    for (const s of sources) {
      const statusCls = s.last_status || 'unknown';
      const statusTxt = statusCls === 'online' ? `Online${s.last_latency_ms ? ` (${s.last_latency_ms}ms)` : ''}` : statusCls === 'offline' ? 'Offline' : 'Untested';
      const row = document.createElement('div');
      row.className = 'admin-srv-row';
      row.style.flexDirection = 'column';
      row.style.alignItems = 'stretch';
      row.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap">
          <div style="min-width:0">
            <div class="server-card-name">${s.is_default ? '★ ' : ''}${escapeHtml(s.name)} ${!s.is_enabled ? '<span class="status-badge offline">معطّل</span>' : ''}</div>
            <div class="server-card-meta mono">
              MAL #${s.anime_mal_id} • S${s.season_number}E${s.episode_number} • ${s.stream_type.toUpperCase()} • ${s.language.toUpperCase()}/${s.mode.toUpperCase()} • ${escapeHtml(s.max_quality)} • P${s.priority}
            </div>
            <div class="server-card-meta mono" style="word-break:break-all;opacity:0.78">${escapeHtml(s.stream_url)}</div>
          </div>
          <span class="status-badge ${statusCls}">${statusTxt}</span>
        </div>
        <div class="admin-srv-actions" style="flex-wrap:wrap;margin-top:8px">
          <button type="button" class="btn btn-primary btn-sm act-watch">مشاهدة</button>
          <button type="button" class="btn btn-outline btn-sm act-test">اختبار</button>
          <button type="button" class="btn btn-outline btn-sm act-edit">تعديل</button>
          <button type="button" class="btn btn-outline btn-sm act-default">${s.is_default ? 'افتراضي ★' : 'تعيين كافتراضي'}</button>
          <button type="button" class="btn btn-outline btn-sm act-toggle">${s.is_enabled ? 'تعطيل' : 'تفعيل'}</button>
          <button type="button" class="btn btn-outline btn-sm act-del">حذف</button>
        </div>
      `;

      row.querySelector('.act-watch').addEventListener('click', () => {
        state.watchLang = 'all';
        state.watchMode = 'all';
        openWatchRoom(s.anime_mal_id, s.season_number, s.episode_number);
      });

      row.querySelector('.act-test').addEventListener('click', async (e) => {
        const btn = e.target;
        btn.disabled = true;
        btn.textContent = '...';
        try {
          if (state.backendAvailable) {
            const res = await apiJson(`./api/admin/sources/${s.id}/test`, { method: 'POST', headers: getAdminHeaders() });
            showToast(`${s.name}: ${res.report.status.toUpperCase()} (${res.report.latency_ms}ms) — ${res.report.detail}`);
            loadAdminSources();
          } else {
            showToast('اختبار السيرفر يتطلب الخادم الخلفي Node.js');
          }
        } catch (err) {
          showToast(err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = 'اختبار';
        }
      });

      row.querySelector('.act-edit').addEventListener('click', () => {
        document.getElementById('srcEditId').value = String(s.id);
        document.getElementById('srcMalId').value = s.anime_mal_id;
        document.getElementById('srcSeason').value = s.season_number;
        document.getElementById('srcEpisode').value = s.episode_number;
        if (s.provider_id) document.getElementById('srcProvider').value = String(s.provider_id);
        document.getElementById('srcType').value = s.stream_type;
        document.getElementById('srcLang').value = s.language;
        document.getElementById('srcMode').value = s.mode;
        document.getElementById('srcQuality').value = s.max_quality;
        document.getElementById('srcName').value = s.name;
        document.getElementById('srcPriority').value = s.priority;
        document.getElementById('srcUrl').value = s.stream_url;
        document.getElementById('srcIsDefault').checked = Boolean(s.is_default);
        document.getElementById('srcIsEnabled').checked = Boolean(s.is_enabled);
        document.getElementById('srcRequiresToken').checked = Boolean(s.requires_token);
        syncSourceFormHeader();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      row.querySelector('.act-default').addEventListener('click', async () => {
        if (state.backendAvailable) {
          await apiJson(`./api/admin/sources/${s.id}/default`, { method: 'PATCH', headers: getAdminHeaders() });
        } else {
          const all = lsGet('ob_v3_sources', []).map((x) =>
            x.anime_mal_id === s.anime_mal_id && x.season_number === s.season_number && x.episode_number === s.episode_number
              ? { ...x, is_default: x.id === s.id }
              : x
          );
          lsSet('ob_v3_sources', all);
        }
        loadAdminSources();
      });

      row.querySelector('.act-toggle').addEventListener('click', async () => {
        if (state.backendAvailable) {
          await apiJson(`./api/admin/sources/${s.id}/toggle`, { method: 'PATCH', headers: getAdminHeaders(), body: JSON.stringify({ is_enabled: !s.is_enabled }) });
        } else {
          const all = lsGet('ob_v3_sources', []).map((x) => (x.id === s.id ? { ...x, is_enabled: !x.is_enabled } : x));
          lsSet('ob_v3_sources', all);
        }
        loadAdminSources();
      });

      row.querySelector('.act-del').addEventListener('click', async () => {
        if (state.backendAvailable) {
          await apiJson(`./api/admin/sources/${s.id}`, { method: 'DELETE', headers: getAdminHeaders() });
        } else {
          lsSet('ob_v3_sources', lsGet('ob_v3_sources', []).filter((x) => x.id !== s.id));
        }
        loadAdminSources();
      });

      list.appendChild(row);
    }
  } catch (err) {
    console.error(err);
  }
}

async function loadAdminSubtitles() {
  try {
    const subs = state.backendAvailable
      ? (await apiJson('./api/admin/subtitles')).subtitles || []
      : lsGet('ob_v3_subtitles', []);
    document.getElementById('subtitlesCount').textContent = `${subs.length}`;
    const list = document.getElementById('adminSubtitlesList');
    list.innerHTML = '';
    for (const s of subs) {
      const row = document.createElement('div');
      row.className = 'admin-srv-row';
      row.innerHTML = `
        <div style="min-width:0">
          <div class="server-card-name">${s.is_default ? '★ ' : ''}${escapeHtml(s.label)} (${escapeHtml(s.language)})</div>
          <div class="server-card-meta mono">MAL #${s.anime_mal_id} • S${s.season_number}E${s.episode_number} • ${escapeHtml(s.format.toUpperCase())} ${s.has_inline_content ? '• Inline' : ''}</div>
        </div>
        <div class="admin-srv-actions">
          ${state.backendAvailable ? `<a class="btn btn-outline btn-sm" href="./api/subtitles/${s.id}.vtt" target="_blank">VTT ↗</a>` : ''}
          <button type="button" class="btn btn-outline btn-sm del-sub-btn">حذف</button>
        </div>
      `;
      row.querySelector('.del-sub-btn').addEventListener('click', async () => {
        if (state.backendAvailable) {
          await apiJson(`./api/admin/subtitles/${s.id}`, { method: 'DELETE', headers: getAdminHeaders() });
        } else {
          lsSet('ob_v3_subtitles', lsGet('ob_v3_subtitles', []).filter((x) => x.id !== s.id));
        }
        loadAdminSubtitles();
      });
      list.appendChild(row);
    }
  } catch (err) {
    console.error(err);
  }
}

// ==================== EVENT WIRING ====================
document.getElementById('brandBtn').addEventListener('click', () => {
  state.catalogTab = 'seasonal'; state.selectedGenre = 'All'; state.page = 1; state.searchQuery = '';
  document.getElementById('searchInput').value = '';
  loadCatalog();
});

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nav = btn.dataset.nav;
    if (nav === 'admin') { switchView('admin'); loadAdminProviders().then(() => switchAdminTab(state.adminTab)); return; }
    state.catalogTab = nav; state.selectedGenre = 'All'; state.page = 1;
    loadCatalog();
  });
});

document.querySelectorAll('[data-uilang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.uiLang = btn.dataset.uilang;
    applyUiChrome();
    if (state.view === 'catalog') renderCatalog();
    if (state.view === 'watch') { renderWatchDetails(); renderEpisodesList(); renderSourcesAndLoadPlayer(false); }
  });
});

document.getElementById('themeToggleBtn').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyUiChrome();
});

document.getElementById('heroCard').addEventListener('mouseenter', stopHeroAutoRotate);
document.getElementById('heroCard').addEventListener('mouseleave', startHeroAutoRotate);

document.getElementById('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('searchInput').value.trim();
  if (!q) return;
  state.catalogTab = 'search'; state.selectedGenre = 'All'; state.searchQuery = q; state.page = 1;
  loadCatalog();
});

document.getElementById('prevPageBtn').addEventListener('click', () => { if (state.page > 1) { state.page--; loadCatalog(); } });
document.getElementById('nextPageBtn').addEventListener('click', () => { state.page++; loadCatalog(); });
document.getElementById('backBtn').addEventListener('click', () => { switchView('catalog'); renderCatalog(); });

document.getElementById('theaterBtn').addEventListener('click', () => {
  state.theater = !state.theater;
  document.getElementById('watchGrid').classList.toggle('theater-mode', state.theater);
  document.getElementById('theaterBtn').textContent = state.theater ? t('normalView') : t('theater');
});

document.getElementById('addServerForEpBtn').addEventListener('click', () => {
  if (state.currentAnime) openAdminPrefilled(state.currentAnime.mal_id, state.currentSeason, state.currentEpisode);
});

document.getElementById('seasonSelect').addEventListener('change', (e) => {
  if (state.currentAnime) openWatchRoom(state.currentAnime.mal_id, Number(e.target.value), 1);
});

document.querySelectorAll('.watch-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => { state.watchMode = btn.dataset.watchmode; renderSourcesAndLoadPlayer(false); });
});

document.querySelectorAll('.watch-lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => { state.watchLang = btn.dataset.watchlang; renderSourcesAndLoadPlayer(false); });
});

document.getElementById('prevEpBtn').addEventListener('click', () => { if (state.currentEpisode > 1) switchEpisode(state.currentEpisode - 1); });
document.getElementById('nextEpBtn').addEventListener('click', () => { if (state.currentEpisode < state.episodes.length) switchEpisode(state.currentEpisode + 1); });
document.getElementById('watchSaveBtn').addEventListener('click', () => { if (state.currentAnime) toggleWatchlist(state.currentAnime); });

// Admin Tabs & Forms
document.querySelectorAll('.admin-tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchAdminTab(btn.dataset.admintab));
});

document.getElementById('cancelEditSourceBtn').addEventListener('click', () => {
  document.getElementById('srcEditId').value = '';
  document.getElementById('sourceForm').reset();
  syncSourceFormHeader();
});

document.getElementById('sourceForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fb = document.getElementById('sourceFormFeedback');
  fb.textContent = '';
  const editId = document.getElementById('srcEditId').value.trim();
  const payload = {
    anime_mal_id: Number(document.getElementById('srcMalId').value),
    season_number: Number(document.getElementById('srcSeason').value),
    episode_number: Number(document.getElementById('srcEpisode').value),
    provider_id: Number(document.getElementById('srcProvider').value) || null,
    stream_type: document.getElementById('srcType').value,
    language: document.getElementById('srcLang').value,
    mode: document.getElementById('srcMode').value,
    max_quality: document.getElementById('srcQuality').value,
    name: document.getElementById('srcName').value.trim(),
    priority: Number(document.getElementById('srcPriority').value) || 10,
    stream_url: document.getElementById('srcUrl').value.trim(),
    is_default: document.getElementById('srcIsDefault').checked,
    is_enabled: document.getElementById('srcIsEnabled').checked,
    requires_token: document.getElementById('srcRequiresToken').checked
  };

  try {
    if (state.backendAvailable) {
      if (editId) {
        await apiJson(`./api/admin/sources/${editId}`, { method: 'PUT', headers: getAdminHeaders(), body: JSON.stringify(payload) });
      } else {
        await apiJson('./api/admin/sources', { method: 'POST', headers: getAdminHeaders(), body: JSON.stringify(payload) });
      }
    } else {
      if (/(youtube\.com|youtu\.be)/i.test(payload.stream_url)) throw new Error('YouTube URLs are not allowed');
      const all = lsGet('ob_v3_sources', []);
      if (editId) {
        const idx = all.findIndex((x) => Number(x.id) === Number(editId));
        if (idx >= 0) all[idx] = { ...all[idx], ...payload };
      } else {
        const nextId = all.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
        all.unshift({ ...payload, id: nextId, provider_name: payload.stream_type.toUpperCase() });
      }
      lsSet('ob_v3_sources', all);
    }
    document.getElementById('srcEditId').value = '';
    document.getElementById('srcName').value = '';
    document.getElementById('srcUrl').value = '';
    syncSourceFormHeader();
    fb.style.color = 'var(--success)';
    fb.textContent = 'تم حفظ مصدر البث بنجاح ✓';
    showToast('تم حفظ مصدر البث بنجاح ✓');
    loadAdminSources();
  } catch (err) {
    fb.style.color = 'var(--danger)';
    fb.textContent = err.message;
  }
});

document.getElementById('epTimingForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fb = document.getElementById('epTimingFeedback');
  const malId = Number(document.getElementById('srcMalId').value);
  const season = Number(document.getElementById('srcSeason').value || 1);
  const ep = Number(document.getElementById('srcEpisode').value || 1);
  if (!malId) { fb.textContent = 'أدخل Anime MAL ID أولاً'; return; }
  try {
    await apiJson(`./api/admin/episodes/${malId}/${season}/${ep}`, {
      method: 'PUT',
      headers: getAdminHeaders(),
      body: JSON.stringify({
        intro_start_sec: Number(document.getElementById('epIntroStart').value),
        intro_end_sec: Number(document.getElementById('epIntroEnd').value),
        outro_start_sec: Number(document.getElementById('epOutroStart').value),
        outro_end_sec: Number(document.getElementById('epOutroEnd').value)
      })
    });
    fb.style.color = 'var(--success)';
    fb.textContent = 'تم حفظ التوقيت ✓';
  } catch (err) {
    fb.style.color = 'var(--danger)';
    fb.textContent = err.message;
  }
});

['filterSrcMal', 'filterSrcType', 'filterSrcProvider'].forEach((id) => {
  document.getElementById(id).addEventListener('input', loadAdminSources);
  document.getElementById(id).addEventListener('change', loadAdminSources);
});

document.getElementById('providerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fb = document.getElementById('providerFeedback');
  const payload = {
    name: document.getElementById('provName').value.trim(),
    provider_type: document.getElementById('provType').value,
    base_domain: document.getElementById('provDomain').value.trim(),
    priority: Number(document.getElementById('provPriority').value || 5),
    requires_signed_url: document.getElementById('provSigned').checked
  };
  try {
    if (state.backendAvailable) {
      await apiJson('./api/admin/providers', { method: 'POST', headers: getAdminHeaders(), body: JSON.stringify(payload) });
    } else {
      const nextId = state.providers.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
      state.providers.push({ ...payload, id: nextId, is_enabled: 1 });
      lsSet('ob_v3_providers', state.providers);
    }
    document.getElementById('provName').value = '';
    document.getElementById('provDomain').value = '';
    fb.style.color = 'var(--success)';
    fb.textContent = 'تمت إضافة المزوّد ✓';
    loadAdminProviders();
  } catch (err) {
    fb.style.color = 'var(--danger)';
    fb.textContent = err.message;
  }
});

document.getElementById('subtitleForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fb = document.getElementById('subtitleFeedback');
  const payload = {
    anime_mal_id: Number(document.getElementById('subMalId').value),
    season_number: Number(document.getElementById('subSeason').value || 1),
    episode_number: Number(document.getElementById('subEpisode').value || 1),
    language: document.getElementById('subLang').value,
    label: document.getElementById('subLabel').value.trim(),
    format: document.getElementById('subFormat').value,
    source_url: document.getElementById('subUrl').value.trim(),
    content: document.getElementById('subContent').value.trim(),
    is_default: document.getElementById('subDefault').checked
  };
  try {
    if (state.backendAvailable) {
      await apiJson('./api/admin/subtitles', { method: 'POST', headers: getAdminHeaders(), body: JSON.stringify(payload) });
    } else {
      const all = lsGet('ob_v3_subtitles', []);
      const nextId = all.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;
      all.unshift({ ...payload, id: nextId, has_inline_content: Boolean(payload.content) });
      lsSet('ob_v3_subtitles', all);
    }
    document.getElementById('subUrl').value = '';
    document.getElementById('subContent').value = '';
    fb.style.color = 'var(--success)';
    fb.textContent = 'تم حفظ الترجمة ✓';
    showToast('تم حفظ ملف الترجمة ✓');
    loadAdminSubtitles();
  } catch (err) {
    fb.style.color = 'var(--danger)';
    fb.textContent = err.message;
  }
});

const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => { scrollTopBtn.classList.toggle('hidden', window.scrollY < 320); }, { passive: true });
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ==================== BOOTSTRAP ====================
(async function init() {
  applyUiChrome();
  const isStaticHost = /\.github\.io$/i.test(window.location.hostname);
  if (!isStaticHost) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 1400);
      const res = await fetch('./api/health', { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const health = await res.json();
        if (health && health.status === 'ok') {
          state.backendAvailable = true;
          state.adminKeyRequired = Boolean(health.adminKeyRequired);
          document.getElementById('adminGlobalKey').classList.toggle('hidden', !state.adminKeyRequired);
        }
      }
    } catch {
      state.backendAvailable = false;
    }
  }
  await loadUserCollections();
  await loadCatalog();
})();

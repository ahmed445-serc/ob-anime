/* OB ANIME — Real Dual-Mode Client Application (Full-Stack Node+SQLite & Direct Live GitHub Pages) */

const I18N = {
  ar: {
    dir: 'rtl',
    navSeasonal: 'الموسم الحالي',
    navTop: 'الأعلى تقييماً',
    navWatchlist: 'قائمتي',
    navAdmin: 'إدارة السيرفرات',
    searchPlaceholder: 'ابحث في 25,000+ أنمي حقيقي...',
    liveJikan: 'متصل مباشرة بـ MyAnimeList (تحديث تلقائي مستمر)',
    liveAnilist: 'متصل مباشرة بـ AniList (تحديث تلقائي مستمر)',
    liveCache: 'مكتبة حقيقية محدّثة (تخزين مؤقت سريع)',
    liveOffline: 'مكتبة الأنمي المحلية (عند الاتصال بالإنترنت تتحدث تلقائياً)',
    watchNow: 'مشاهدة الآن',
    save: 'إضافة للقائمة',
    saved: 'في قائمتي ✓',
    continueWatching: 'متابعة المشاهدة',
    seasonalTitle: 'أنميات الموسم الحالي',
    seasonalSub: 'تُجلب تلقائياً من قاعدة بيانات الأنمي العالمية بشكل مستمر',
    topTitle: 'أفضل الأنميات على الإطلاق',
    topSub: 'الأعمال الأعلى تقييماً وشهرة عالمياً',
    searchTitle: 'نتائج البحث',
    watchlistTitle: 'قائمة المشاهدة الخاصة بك',
    watchlistSub: 'محفوظة ومرتبطة بمتصفحك أو قاعدة البيانات',
    prevPage: 'السابق',
    nextPage: 'التالي',
    backToCatalog: 'العودة للمكتبة',
    addServerForEp: '+ إضافة سيرفر لهذه الحلقة',
    modeLabel: 'نوع العرض:',
    langLabel: 'لغة السيرفر:',
    sub: 'مترجم',
    dub: 'مدبلج',
    serversHeading: 'السيرفرات المضافة لهذه الحلقة',
    noServersForFilter: 'لا يوجد سيرفر مضاف حالياً لهذه اللغة والوضع. يمكنك اختيار سيرفر آخر أو إضافته من لوحة الإدارة.',
    noStreamTitle: 'لم يتم ربط سيرفر بث مباشر لهذه الحلقة بعد',
    noStreamDesc: 'يمكنك تشغيل العرض الرسمي، أو المشاهدة عبر المنصات الرسمية المرخصة أدناه، أو إضافة رابط بث مرخص (.m3u8 / .mp4 / YouTube) من لوحة إدارة السيرفرات.',
    playOfficialTrailer: 'تشغيل العرض الرسمي (YouTube)',
    legalHeading: 'المشاهدة القانونية على المنصات الرسمية',
    legalHint: 'روابط مرخصة مباشرة',
    episodesHeading: 'قائمة الحلقات الحقيقية',
    prevEp: 'الحلقة السابقة',
    nextEp: 'الحلقة التالية',
    hlsQuality: 'جودة البث الحقيقية (HLS):',
    auto: 'تلقائي',
    adminTitle: 'لوحة إدارة السيرفرات الحقيقية',
    adminSub: 'أضف روابط البث المرخصة الخاصة بك (HLS .m3u8 أو MP4 أو YouTube رسمي) مع ملفات الترجمة .vtt وستظهر فوراً في صفحة المشاهدة.',
    adminFormHeading: 'إضافة سيرفر جديد لحلقة',
    adminSubmit: 'حفظ السيرفر',
    adminListHeading: 'السيرفرات المحفوظة',
    adminSavedOk: 'تم حفظ السيرفر بنجاح ✓',
    adminOpenEp: 'فتح',
    adminDelete: 'حذف',
    emptySearchTitle: 'لا توجد نتائج مطابقة',
    emptySearchSub: 'جرّب البحث بالاسم الإنجليزي أو الياباني أو العربي.',
    emptyWatchlistTitle: 'قائمتك فارغة حالياً',
    emptyWatchlistSub: 'احفظ أي أنمي لتجده هنا بسهولة.',
    epWord: 'الحلقة',
    footerNote: 'منصة أنمي حقيقية بتصميم رايق وبسيط'
  },
  en: {
    dir: 'ltr',
    navSeasonal: 'Seasonal',
    navTop: 'Top Anime',
    navWatchlist: 'My List',
    navAdmin: 'Servers Admin',
    searchPlaceholder: 'Search 25,000+ real anime...',
    liveJikan: 'Live connected to MyAnimeList (continuous updates)',
    liveAnilist: 'Live connected to AniList (continuous updates)',
    liveCache: 'Live real catalog (fast cached)',
    liveOffline: 'Local real anime fallback',
    watchNow: 'Watch Now',
    save: 'Add to List',
    saved: 'Saved ✓',
    continueWatching: 'Continue Watching',
    seasonalTitle: 'Currently Airing Seasonal Anime',
    seasonalSub: 'Continuously updated from global anime databases',
    topTitle: 'Top Rated Anime',
    topSub: 'Highest rated and most popular series worldwide',
    searchTitle: 'Search Results',
    watchlistTitle: 'Your Watchlist',
    watchlistSub: 'Saved and ready whenever you return',
    prevPage: 'Previous',
    nextPage: 'Next',
    backToCatalog: 'Back to Library',
    addServerForEp: '+ Add Server for Episode',
    modeLabel: 'Format:',
    langLabel: 'Server Lang:',
    sub: 'Sub',
    dub: 'Dub',
    serversHeading: 'Configured Servers for this Episode',
    noServersForFilter: 'No server configured for this language & mode yet. Switch tabs or add one in Servers Admin.',
    noStreamTitle: 'No direct stream server linked to this episode yet',
    noStreamDesc: 'Play the official trailer, watch on official licensed platforms below, or add your licensed stream (.m3u8 / .mp4 / YouTube) in Servers Admin.',
    playOfficialTrailer: 'Play Official Trailer (YouTube)',
    legalHeading: 'Watch Officially on Licensed Platforms',
    legalHint: 'Official links',
    episodesHeading: 'Episodes',
    prevEp: 'Previous',
    nextEp: 'Next Episode',
    hlsQuality: 'Live HLS Stream Quality:',
    auto: 'Auto',
    adminTitle: 'Streaming Server Manager',
    adminSub: 'Add licensed HLS (.m3u8), direct MP4, or official YouTube stream URLs with optional .vtt subtitles for AR / EN / JP Dub & Sub.',
    adminFormHeading: 'Add Server for an Episode',
    adminSubmit: 'Save Server',
    adminListHeading: 'Saved Servers',
    adminSavedOk: 'Server saved successfully ✓',
    adminOpenEp: 'Watch',
    adminDelete: 'Delete',
    emptySearchTitle: 'No matching anime found',
    emptySearchSub: 'Try searching with English, Romaji, or Japanese title.',
    emptyWatchlistTitle: 'Your watchlist is empty',
    emptyWatchlistSub: 'Save any anime to find it here anytime.',
    epWord: 'Episode',
    footerNote: 'Real extensible anime platform with a calm minimal design'
  },
  jp: {
    dir: 'ltr',
    navSeasonal: '今期アニメ',
    navTop: '人気ランキング',
    navWatchlist: 'マイリスト',
    navAdmin: 'サーバー管理',
    searchPlaceholder: 'アニメを検索...',
    liveJikan: 'MyAnimeListとリアルタイム連携中',
    liveAnilist: 'AniListとリアルタイム連携中',
    liveCache: 'リアルタイムカタログ（キャッシュ済み）',
    liveOffline: 'オフライン用カタログ',
    watchNow: '視聴する',
    save: 'リストに追加',
    saved: '保存済み ✓',
    continueWatching: '視聴を続ける',
    seasonalTitle: '今期放送中のアニメ',
    seasonalSub: 'グローバルDBから自動的に最新作を取得',
    topTitle: '高評価アニメ一覧',
    topSub: '世界中で人気の名作・話題作',
    searchTitle: '検索結果',
    watchlistTitle: 'マイリスト',
    watchlistSub: '保存した作品一覧',
    prevPage: '前へ',
    nextPage: '次へ',
    backToCatalog: '一覧へ戻る',
    addServerForEp: '+ この話にサーバー追加',
    modeLabel: '形式:',
    langLabel: 'サーバー言語:',
    sub: '字幕',
    dub: '吹替',
    serversHeading: 'このエピソードの登録サーバー',
    noServersForFilter: 'この言語・形式のサーバーはまだ登録されていません。',
    noStreamTitle: 'この話の配信サーバーはまだ登録されていません',
    noStreamDesc: '公式トレーラーの再生、公式配信サイトでの視聴、またはサーバー管理画面から正規URL (.m3u8 / .mp4 / YouTube) を登録できます。',
    playOfficialTrailer: '公式トレーラーを再生',
    legalHeading: '公式配信プラットフォーム',
    legalHint: '正規リンク',
    episodesHeading: 'エピソード一覧',
    prevEp: '前の話',
    nextEp: '次の話',
    hlsQuality: 'HLS画質選択:',
    auto: '自動',
    adminTitle: '配信サーバー管理',
    adminSub: '正規のHLS (.m3u8)、MP4、公式YouTube URLおよび字幕ファイル(.vtt)を言語別・字幕/吹替別に登録できます。',
    adminFormHeading: '新しいサーバーを登録',
    adminSubmit: 'サーバーを保存',
    adminListHeading: '登録済みサーバー一覧',
    adminSavedOk: 'サーバーを保存しました ✓',
    adminOpenEp: '再生',
    adminDelete: '削除',
    emptySearchTitle: '該当する作品が見つかりません',
    emptySearchSub: '別のキーワードでお試しください。',
    emptyWatchlistTitle: 'マイリストは空です',
    emptyWatchlistSub: '気になる作品を保存してください。',
    epWord: '第',
    footerNote: 'シンプルで静かな実運用対応アニメプラットフォーム'
  }
};

// Arabic title enrichment + search query mapping for direct static AniList mode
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
  1735: 'ناروتو شيبودن',
  269: 'بليتش',
  235: 'المحقق كونان',
  31964: 'أكاديمية بطلي',
  30276: 'ون بانش مان',
  44511: 'رجل المنشار'
};

const ARABIC_SEARCH_MAP = {
  'ون بيس': 'One Piece',
  'هجوم العمالقة': 'Attack on Titan',
  'قاتل الشياطين': 'Demon Slayer',
  'جوجوتسو': 'Jujutsu Kaisen',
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
  'دراغون بول': 'Dragon Ball',
  'أكاديمية بطلي': 'My Hero Academia',
  'ون بانش مان': 'One Punch Man',
  'الخيميائي': 'Fullmetal Alchemist'
};

const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
const ANILIST_FIELDS = `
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

const DEFAULT_STATIC_SERVERS = [
  { id: 1, mal_id: 52991, episode_number: 1, language: 'jp', mode: 'sub', name: 'العرض الرسمي (YouTube Official)', stream_type: 'youtube', stream_url: 'Iwr1aLEDpe4', subtitle_url: '', max_quality: '1080p', region: 'YouTube Official' },
  { id: 2, mal_id: 16498, episode_number: 1, language: 'jp', mode: 'sub', name: 'العرض الرسمي (YouTube Official)', stream_type: 'youtube', stream_url: 'LHtdKWJdif4', subtitle_url: '', max_quality: '1080p', region: 'YouTube Official' },
  { id: 3, mal_id: 21, episode_number: 1, language: 'jp', mode: 'sub', name: 'العرض الرسمي (YouTube Official)', stream_type: 'youtube', stream_url: 'MCb13lbVGE0', subtitle_url: '', max_quality: '1080p', region: 'YouTube Official' },
  { id: 4, mal_id: 38000, episode_number: 1, language: 'jp', mode: 'sub', name: 'العرض الرسمي (YouTube Official)', stream_type: 'youtube', stream_url: 'VQGCKyvzIM4', subtitle_url: '', max_quality: '1080p', region: 'YouTube Official' },
  { id: 5, mal_id: 40748, episode_number: 1, language: 'jp', mode: 'sub', name: 'العرض الرسمي (YouTube Official)', stream_type: 'youtube', stream_url: '4A_X-Dvl0ws', subtitle_url: '', max_quality: '1080p', region: 'YouTube Official' }
];

const state = {
  backendAvailable: false,
  uiLang: 'ar',
  theme: 'dark',
  view: 'catalog',
  catalogTab: 'seasonal',
  page: 1,
  searchQuery: '',
  source: 'anilist',
  live: true,
  items: [],
  watchlist: [],
  history: [],
  adminKeyRequired: false,
  currentAnime: null,
  currentEpisode: 1,
  episodes: [],
  episodeServers: [],
  watchLang: 'ar',
  watchMode: 'sub',
  activeServer: null,
  hlsInstance: null,
  lastHistorySaveAt: 0,
  detailCache: {}
};

function t(key) {
  return I18N[state.uiLang][key] || I18N.ar[key] || key;
}

function getDisplayTitle(anime) {
  if (!anime) return '';
  if (state.uiLang === 'ar') return anime.title_ar || anime.title_english || anime.title;
  if (state.uiLang === 'jp') return anime.title_japanese || anime.title;
  return anime.title_english || anime.title;
}

function getDisplaySynopsis(anime) {
  if (!anime) return '';
  if (state.uiLang === 'ar') return anime.synopsis || anime.synopsis_en || '';
  return anime.synopsis_en || anime.synopsis || '';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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
    // Ignore
  }
  return null;
}

function lsGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

function normalizeAniListItem(m) {
  const malId = Number(m.idMal || m.id);
  const cleanDesc = (m.description || '').replace(/<[^>]+>/g, '').trim();
  return {
    mal_id: malId,
    title: m.title?.romaji || m.title?.english || 'Untitled',
    title_english: m.title?.english || m.title?.romaji || '',
    title_japanese: m.title?.native || '',
    title_ar: ARABIC_TITLES[malId] || m.title?.english || m.title?.romaji || '',
    synopsis: cleanDesc,
    synopsis_en: cleanDesc,
    year: m.seasonYear || m.startDate?.year || null,
    score: m.averageScore ? Number((m.averageScore / 10).toFixed(2)) : null,
    episodes: m.episodes || (m.nextAiringEpisode ? m.nextAiringEpisode.episode - 1 : null),
    status: m.status || 'Unknown',
    studios: (m.studios?.nodes || []).map((s) => s.name),
    genres: m.genres || [],
    poster_url: m.coverImage?.extraLarge || m.coverImage?.large || './assets/anime_silent_rain.jpg',
    banner_url: m.bannerImage || '',
    fallback_poster: './assets/anime_silent_rain.jpg',
    trailer_youtube_id: m.trailer?.site === 'youtube' ? m.trailer.id : '',
    streaming: (m.externalLinks || [])
      .filter((l) => l.type === 'STREAMING' && l.url)
      .map((l) => ({ name: l.site, url: l.url })),
    streaming_episodes: Array.isArray(m.streamingEpisodes) ? m.streamingEpisodes : []
  };
}

async function queryAniListDirect(query, variables) {
  const res = await fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({ query, variables })
  });
  if (!res.ok) throw new Error(`AniList HTTP ${res.status}`);
  return await res.json();
}

function translateArabicQuery(raw) {
  const trimmed = String(raw || '').trim();
  for (const [ar, en] of Object.entries(ARABIC_SEARCH_MAP)) {
    if (trimmed.includes(ar)) return en;
  }
  return trimmed;
}

// ==================== UNIFIED DATA ADAPTER (BACKEND OR DIRECT GITHUB PAGES) ====================
async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

async function fetchCatalogData(tab, page, query) {
  if (state.backendAvailable) {
    if (tab === 'seasonal') return apiJson(`./api/anime/seasonal?page=${page}`);
    if (tab === 'top') return apiJson(`./api/anime/top?page=${page}`);
    return apiJson(`./api/anime/search?q=${encodeURIComponent(query)}&page=${page}`);
  }

  // Direct Live AniList Mode (GitHub Pages)
  const sort = tab === 'seasonal'
    ? ['TRENDING_DESC', 'POPULARITY_DESC']
    : tab === 'search'
      ? ['SEARCH_MATCH', 'POPULARITY_DESC']
      : ['SCORE_DESC', 'POPULARITY_DESC'];
  const statusFilter = tab === 'seasonal' ? ', status: RELEASING' : '';
  const translated = tab === 'search' ? translateArabicQuery(query) : '';
  const searchFilter = translated ? ', search: $search' : '';

  const gql = `
    query ($page: Int, $perPage: Int${translated ? ', $search: String' : ''}) {
      Page(page: $page, perPage: $perPage) {
        media(type: ANIME, sort: [${sort.join(', ')}]${statusFilter}${searchFilter}, isAdult: false) {
          ${ANILIST_FIELDS}
        }
      }
    }
  `;
  const json = await queryAniListDirect(gql, { page, perPage: 20, ...(translated ? { search: translated } : {}) });
  const items = (json?.data?.Page?.media || []).filter((m) => m.idMal).map(normalizeAniListItem);
  for (const it of items) state.detailCache[it.mal_id] = it;
  return { source: 'anilist', live: true, items };
}

async function fetchAnimeDetailAndEpisodes(malId) {
  if (state.backendAvailable) {
    const [d, e] = await Promise.all([
      apiJson(`./api/anime/${malId}`),
      apiJson(`./api/anime/${malId}/episodes`)
    ]);
    return { item: d.item, episodes: e.items || [] };
  }

  let item = state.detailCache[malId];
  if (!item) {
    const gql = `query ($idMal: Int) { Media(idMal: $idMal, type: ANIME) { ${ANILIST_FIELDS} } }`;
    const json = await queryAniListDirect(gql, { idMal: Number(malId) });
    if (json?.data?.Media) {
      item = normalizeAniListItem(json.data.Media);
      state.detailCache[malId] = item;
    }
  }
  if (!item) throw new Error('Anime not found');

  let episodes = [];
  if (item.streaming_episodes && item.streaming_episodes.length > 0) {
    episodes = item.streaming_episodes.map((ep, idx) => ({
      number: idx + 1,
      title: ep.title || `Episode ${idx + 1}`,
      title_japanese: `第${idx + 1}話`,
      aired: ''
    }));
  } else {
    const count = Math.min(Math.max(Number(item.episodes) || 12, 1), 100);
    for (let i = 1; i <= count; i++) {
      episodes.push({ number: i, title: `Episode ${i}`, title_japanese: `第${i}話`, aired: '' });
    }
  }
  return { item, episodes };
}

async function fetchServersForEpisode(malId, epNum) {
  if (state.backendAvailable) {
    const res = await apiJson(`./api/servers/${malId}/${epNum}`);
    return res.servers || [];
  }
  const all = lsGet('ob_anime_servers', DEFAULT_STATIC_SERVERS);
  return all.filter((s) => Number(s.mal_id) === Number(malId) && Number(s.episode_number) === Number(epNum));
}

async function fetchAllServers() {
  if (state.backendAvailable) {
    const res = await apiJson('./api/admin/servers');
    return res.servers || [];
  }
  return lsGet('ob_anime_servers', DEFAULT_STATIC_SERVERS);
}

async function createServerRecord(payload, adminKey) {
  if (state.backendAvailable) {
    const headers = adminKey ? { 'X-Admin-Key': adminKey } : {};
    return apiJson('./api/admin/servers', { method: 'POST', headers, body: JSON.stringify(payload) });
  }
  const all = lsGet('ob_anime_servers', DEFAULT_STATIC_SERVERS);
  let streamUrl = payload.stream_url;
  if (payload.stream_type === 'youtube') {
    const ytId = normalizeYouTubeId(streamUrl);
    if (!ytId) throw new Error('رابط YouTube غير صالح');
    streamUrl = ytId;
  }
  const nextId = all.reduce((m, s) => Math.max(m, Number(s.id) || 0), 0) + 1;
  const created = { ...payload, id: nextId, stream_url: streamUrl };
  all.unshift(created);
  lsSet('ob_anime_servers', all);
  return { server: created };
}

async function deleteServerRecord(id, adminKey) {
  if (state.backendAvailable) {
    const headers = adminKey ? { 'X-Admin-Key': adminKey } : {};
    return apiJson(`./api/admin/servers/${id}`, { method: 'DELETE', headers });
  }
  const all = lsGet('ob_anime_servers', DEFAULT_STATIC_SERVERS).filter((s) => Number(s.id) !== Number(id));
  lsSet('ob_anime_servers', all);
  return { deleted: true };
}

async function loadUserCollections() {
  if (state.backendAvailable) {
    const [wl, hist] = await Promise.all([apiJson('./api/watchlist'), apiJson('./api/history')]);
    state.watchlist = wl.items || [];
    state.history = hist.items || [];
  } else {
    state.watchlist = lsGet('ob_anime_watchlist_v2', []);
    state.history = lsGet('ob_anime_history_v2', []);
  }
  updateWatchlistBadge();
}

async function toggleWatchlist(anime) {
  if (state.backendAvailable) {
    if (isSaved(anime.mal_id)) {
      const res = await apiJson(`./api/watchlist/${anime.mal_id}`, { method: 'DELETE' });
      state.watchlist = res.items || [];
    } else {
      const res = await apiJson('./api/watchlist', {
        method: 'POST',
        body: JSON.stringify({
          mal_id: anime.mal_id,
          title: anime.title_english || anime.title,
          title_ar: anime.title_ar || '',
          poster_url: anime.poster_url || '',
          score: anime.score || 0,
          year: anime.year || 0,
          episodes: anime.episodes || 0
        })
      });
      state.watchlist = res.items || [];
    }
  } else {
    if (isSaved(anime.mal_id)) {
      state.watchlist = state.watchlist.filter((w) => Number(w.mal_id) !== Number(anime.mal_id));
    } else {
      state.watchlist.unshift({
        mal_id: anime.mal_id,
        title: anime.title_english || anime.title,
        title_ar: anime.title_ar || '',
        poster_url: anime.poster_url || '',
        score: anime.score || 0,
        year: anime.year || 0,
        episodes: anime.episodes || 0
      });
    }
    lsSet('ob_anime_watchlist_v2', state.watchlist);
  }
  updateWatchlistBadge();
  if (state.view === 'catalog') {
    if (state.catalogTab === 'watchlist') loadCatalog();
    else renderCatalog();
  } else if (state.view === 'watch') {
    renderWatchDetails();
  }
}

async function saveWatchProgress(progressSec, durationSec) {
  if (!state.currentAnime) return;
  const now = Date.now();
  if (now - state.lastHistorySaveAt < 4000) return;
  state.lastHistorySaveAt = now;

  const entry = {
    mal_id: state.currentAnime.mal_id,
    episode_number: state.currentEpisode,
    title: getDisplayTitle(state.currentAnime),
    poster_url: state.currentAnime.poster_url || '',
    progress_sec: Math.floor(progressSec || 0),
    duration_sec: Math.floor(durationSec || 0)
  };

  if (state.backendAvailable) {
    try {
      const res = await apiJson('./api/history', { method: 'POST', body: JSON.stringify(entry) });
      state.history = res.items || [];
    } catch { /* ignore */ }
  } else {
    state.history = [entry, ...state.history.filter((h) => Number(h.mal_id) !== Number(entry.mal_id))].slice(0, 20);
    lsSet('ob_anime_history_v2', state.history);
  }
}

// ==================== LOCALIZATION & THEME ====================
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
    if (nav === 'watchlist') {
      btn.querySelector('.nav-watchlist-text').textContent = t('navWatchlist');
    }
    const isActive =
      (state.view === 'admin' && nav === 'admin') ||
      (state.view === 'catalog' && state.catalogTab === nav);
    btn.classList.toggle('active', isActive);
  });

  document.querySelectorAll('[data-uilang]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.uilang === state.uiLang);
  });

  document.getElementById('searchInput').placeholder = t('searchPlaceholder');
  document.getElementById('prevPageBtn').textContent = t('prevPage');
  document.getElementById('nextPageBtn').textContent = t('nextPage');
  document.getElementById('backBtn').textContent = t('backToCatalog');
  document.getElementById('addServerForEpBtn').textContent = t('addServerForEp');
  document.getElementById('modeLabel').textContent = t('modeLabel');
  document.getElementById('langLabel').textContent = t('langLabel');
  document.querySelector('[data-watchmode="sub"]').textContent = t('sub');
  document.querySelector('[data-watchmode="dub"]').textContent = t('dub');
  document.getElementById('serversHeading').textContent = t('serversHeading');
  document.getElementById('legalHeading').textContent = t('legalHeading');
  document.getElementById('legalHint').textContent = t('legalHint');
  document.getElementById('episodesHeading').textContent = t('episodesHeading');
  document.getElementById('prevEpBtn').textContent = t('prevEp');
  document.getElementById('nextEpBtn').textContent = t('nextEp');
  document.getElementById('hlsQualityLabel').textContent = t('hlsQuality');
  document.getElementById('historyHeading').textContent = t('continueWatching');
  document.getElementById('adminTitle').textContent = t('adminTitle');
  document.getElementById('adminSub').textContent = t('adminSub');
  document.getElementById('adminFormHeading').textContent = t('adminFormHeading');
  document.getElementById('adminSubmitBtn').textContent = t('adminSubmit');
  document.getElementById('adminListHeading').textContent = t('adminListHeading');
  document.getElementById('footerNote').textContent = t('footerNote');

  updateWatchlistBadge();
}

function updateWatchlistBadge() {
  const badge = document.getElementById('watchlistBadge');
  badge.textContent = state.watchlist.length;
  badge.classList.toggle('hidden', state.watchlist.length === 0);
}

function isSaved(malId) {
  return state.watchlist.some((w) => Number(w.mal_id) === Number(malId));
}

function switchView(viewName) {
  if (state.view === 'watch' && viewName !== 'watch') stopPlayer();
  state.view = viewName;
  document.getElementById('catalogView').classList.toggle('hidden', viewName !== 'catalog');
  document.getElementById('watchView').classList.toggle('hidden', viewName !== 'watch');
  document.getElementById('adminView').classList.toggle('hidden', viewName !== 'admin');
  applyUiChrome();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== CATALOG RENDERING ====================
function showCatalogSkeleton() {
  const loader = document.getElementById('catalogLoader');
  loader.innerHTML = Array.from({ length: 8 }, () => '<div class="skeleton-card"></div>').join('');
  loader.classList.remove('hidden');
  document.getElementById('animeGrid').classList.add('hidden');
  document.getElementById('catalogEmpty').classList.add('hidden');
}

async function loadCatalog() {
  switchView('catalog');
  if (state.catalogTab === 'watchlist') {
    state.items = state.watchlist.map((w) => ({
      mal_id: w.mal_id,
      title: w.title,
      title_english: w.title,
      title_ar: w.title_ar || w.title,
      poster_url: w.poster_url,
      fallback_poster: './assets/anime_silent_rain.jpg',
      score: w.score,
      year: w.year,
      episodes: w.episodes
    }));
    renderCatalog();
    return;
  }

  showCatalogSkeleton();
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
    document.getElementById('catalogLoader').classList.add('hidden');
    renderCatalog();
  }
}

function renderCatalog() {
  const dot = document.getElementById('liveDot');
  dot.classList.toggle('offline', !state.live);
  const statusEl = document.getElementById('liveStatusText');
  if (state.source === 'jikan') statusEl.textContent = t('liveJikan');
  else if (state.source === 'anilist') statusEl.textContent = t('liveAnilist');
  else if (state.source === 'cache') statusEl.textContent = t('liveCache');
  else statusEl.textContent = t('liveOffline');

  document.getElementById('catalogStats').textContent = `${state.items.length} anime`;

  const titleEl = document.getElementById('catalogTitle');
  const subEl = document.getElementById('catalogSub');
  if (state.catalogTab === 'seasonal') {
    titleEl.textContent = t('seasonalTitle');
    subEl.textContent = t('seasonalSub');
  } else if (state.catalogTab === 'top') {
    titleEl.textContent = t('topTitle');
    subEl.textContent = t('topSub');
  } else if (state.catalogTab === 'search') {
    titleEl.textContent = `${t('searchTitle')}: "${state.searchQuery}"`;
    subEl.textContent = '';
  } else {
    titleEl.textContent = t('watchlistTitle');
    subEl.textContent = t('watchlistSub');
  }

  const pag = document.getElementById('paginationWrap');
  pag.classList.toggle('hidden', state.catalogTab === 'watchlist');
  document.getElementById('pageIndicator').textContent = `${state.page}`;
  document.getElementById('prevPageBtn').disabled = state.page <= 1;
  document.getElementById('nextPageBtn').disabled = !state.live || state.items.length < 15;

  const heroCard = document.getElementById('heroCard');
  const showHero = (state.catalogTab === 'seasonal' || state.catalogTab === 'top') && state.page === 1 && state.items.length > 0;
  heroCard.classList.toggle('hidden', !showHero);
  if (showHero) {
    const hero = state.items[0];
    const heroImg = document.getElementById('heroBg');
    const fallbackSrc = (hero.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
    heroImg.src = hero.banner_url || hero.poster_url || fallbackSrc;
    heroImg.onerror = () => { heroImg.src = fallbackSrc; };
    document.getElementById('heroScore').textContent = hero.score ? `★ ${Number(hero.score).toFixed(2)}` : 'HD';
    document.getElementById('heroYear').textContent = hero.year || '';
    document.getElementById('heroEps').textContent = hero.episodes ? `${hero.episodes} EP` : '';
    document.getElementById('heroStudio').textContent = (hero.studios || []).slice(0, 1).join('');
    document.getElementById('heroTitle').textContent = getDisplayTitle(hero);
    document.getElementById('heroSubTitle').textContent = hero.title_japanese || hero.title;
    document.getElementById('heroSynopsis').textContent = getDisplaySynopsis(hero);
    document.getElementById('heroWatchBtn').textContent = t('watchNow');
    document.getElementById('heroSaveBtn').textContent = isSaved(hero.mal_id) ? t('saved') : t('save');
    document.getElementById('heroWatchBtn').onclick = () => openWatchRoom(hero.mal_id, 1);
    document.getElementById('heroSaveBtn').onclick = () => toggleWatchlist(hero);
  }

  renderHistoryStrip();

  const grid = document.getElementById('animeGrid');
  const empty = document.getElementById('catalogEmpty');
  grid.innerHTML = '';

  if (state.items.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    document.getElementById('emptyTitle').textContent = state.catalogTab === 'watchlist' ? t('emptyWatchlistTitle') : t('emptySearchTitle');
    document.getElementById('emptySub').textContent = state.catalogTab === 'watchlist' ? t('emptyWatchlistSub') : t('emptySearchSub');
    return;
  }

  empty.classList.add('hidden');
  grid.classList.remove('hidden');

  for (const anime of state.items) {
    const saved = isSaved(anime.mal_id);
    const card = document.createElement('article');
    card.className = 'anime-card';
    const fallbackSrc = (anime.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
    const posterSrc = anime.poster_url || fallbackSrc;

    card.innerHTML = `
      <div class="poster-box">
        <img src="${escapeHtml(posterSrc)}" alt="${escapeHtml(getDisplayTitle(anime))}" loading="lazy" />
        ${anime.score ? `<span class="poster-score">★ ${Number(anime.score).toFixed(1)}</span>` : ''}
        <button type="button" class="poster-save-btn" aria-label="${escapeHtml(t('save'))}">
          <svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"></path>
          </svg>
        </button>
      </div>
      <h3 class="card-title">${escapeHtml(getDisplayTitle(anime))}</h3>
      <p class="card-meta">
        <span>${anime.year || '—'}</span>
        <span>${anime.episodes ? `${anime.episodes} EP` : 'Ongoing'}</span>
      </p>
    `;

    const imgEl = card.querySelector('img');
    imgEl.addEventListener('error', () => {
      if (imgEl.dataset.fallbackApplied) return;
      imgEl.dataset.fallbackApplied = '1';
      imgEl.src = fallbackSrc;
    });

    card.addEventListener('click', (e) => {
      if (e.target.closest('.poster-save-btn')) return;
      openWatchRoom(anime.mal_id, 1);
    });

    card.querySelector('.poster-save-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleWatchlist(anime);
    });

    grid.appendChild(card);
  }
}

function renderHistoryStrip() {
  const sec = document.getElementById('historySection');
  const row = document.getElementById('historyRow');
  const show = state.catalogTab === 'seasonal' && state.page === 1 && state.history.length > 0;
  sec.classList.toggle('hidden', !show);
  if (!show) return;

  row.innerHTML = '';
  for (const h of state.history.slice(0, 4)) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item';
    btn.innerHTML = `
      <img class="history-thumb" src="${escapeHtml(h.poster_url || './assets/anime_silent_rain.jpg')}" alt="" />
      <div style="min-width:0">
        <div class="card-title">${escapeHtml(h.title)}</div>
        <div class="muted-text text-xs">${escapeHtml(t('epWord'))} ${h.episode_number}</div>
      </div>
    `;
    const img = btn.querySelector('img');
    img.addEventListener('error', () => { img.src = './assets/anime_silent_rain.jpg'; });
    btn.addEventListener('click', () => openWatchRoom(h.mal_id, h.episode_number));
    row.appendChild(btn);
  }
}

// ==================== WATCH ROOM & REAL MULTI-ENGINE PLAYER ====================
async function openWatchRoom(malId, epNum = 1) {
  switchView('watch');
  state.currentEpisode = Number(epNum) || 1;
  state.activeServer = null;
  stopPlayer();

  try {
    const [{ item, episodes }, servers] = await Promise.all([
      fetchAnimeDetailAndEpisodes(malId),
      fetchServersForEpisode(malId, state.currentEpisode)
    ]);

    state.currentAnime = item;
    state.episodes = episodes;
    state.episodeServers = servers;

    if (state.episodeServers.length > 0) {
      const exact = state.episodeServers.find(
        (s) => s.language === state.watchLang && s.mode === state.watchMode
      );
      if (!exact) {
        state.watchLang = state.episodeServers[0].language;
        state.watchMode = state.episodeServers[0].mode;
      }
    }

    renderWatchDetails();
    renderEpisodesList();
    renderServerControlsAndPlay();
    saveWatchProgress(0, 0);
  } catch (err) {
    console.error(err);
  }
}

async function switchEpisode(epNum) {
  if (!state.currentAnime) return;
  state.currentEpisode = Number(epNum);
  stopPlayer();
  try {
    state.episodeServers = await fetchServersForEpisode(state.currentAnime.mal_id, state.currentEpisode);
    renderWatchDetails();
    renderEpisodesList();
    renderServerControlsAndPlay();
    saveWatchProgress(0, 0);
  } catch (err) {
    console.error(err);
  }
}

function stopPlayer() {
  if (state.hlsInstance) {
    state.hlsInstance.destroy();
    state.hlsInstance = null;
  }
  const video = document.getElementById('nativeVideo');
  video.pause();
  video.removeAttribute('src');
  video.innerHTML = '';
  video.load();
  video.classList.add('hidden');

  const yt = document.getElementById('ytFrame');
  yt.src = 'about:blank';
  yt.classList.add('hidden');

  document.getElementById('hlsBar').classList.add('hidden');
  document.getElementById('noStreamOverlay').classList.add('hidden');
}

function playServer(server) {
  stopPlayer();
  state.activeServer = server;
  const langLabel = server.language === 'ar' ? 'العربية' : server.language === 'en' ? 'English' : '日本語';
  const modeLabel = server.mode === 'dub' ? t('dub') : t('sub');
  document.getElementById('watchActivePill').textContent = `${langLabel} • ${modeLabel} • ${server.max_quality}`;

  if (server.stream_type === 'youtube') {
    const yt = document.getElementById('ytFrame');
    yt.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(server.stream_url)}?rel=0&modestbranding=1`;
    yt.classList.remove('hidden');
    return;
  }

  const video = document.getElementById('nativeVideo');
  video.classList.remove('hidden');

  if (server.subtitle_url) {
    const track = document.createElement('track');
    track.kind = 'subtitles';
    track.label = langLabel;
    track.srclang = server.language;
    track.src = server.subtitle_url;
    track.default = true;
    video.appendChild(track);
  }

  if (server.stream_type === 'hls') {
    if (window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls({ enableWorker: true });
      state.hlsInstance = hls;
      hls.loadSource(server.stream_url);
      hls.attachMedia(video);
      hls.on(window.Hls.Events.MANIFEST_PARSED, (_, data) => {
        renderHlsLevels(hls, data.levels || []);
        video.play().catch(() => {});
      });
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = server.stream_url;
      video.play().catch(() => {});
    } else {
      video.src = server.stream_url;
    }
  } else {
    video.src = server.stream_url;
    video.play().catch(() => {});
  }
}

function renderHlsLevels(hls, levels) {
  const bar = document.getElementById('hlsBar');
  const wrap = document.getElementById('hlsLevelsWrap');
  if (!levels || levels.length <= 1) {
    bar.classList.add('hidden');
    return;
  }
  bar.classList.remove('hidden');
  wrap.innerHTML = '';

  const makeBtn = (label, levelIndex) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn btn-sm ${hls.currentLevel === levelIndex ? 'btn-primary' : 'btn-outline'}`;
    btn.textContent = label;
    btn.addEventListener('click', () => {
      hls.currentLevel = levelIndex;
      renderHlsLevels(hls, levels);
    });
    return btn;
  };

  wrap.appendChild(makeBtn(t('auto'), -1));
  levels.forEach((lvl, idx) => {
    wrap.appendChild(makeBtn(lvl.height ? `${lvl.height}p` : `L${idx + 1}`, idx));
  });
}

function showNoStreamState() {
  stopPlayer();
  const anime = state.currentAnime;
  document.getElementById('watchActivePill').textContent = `${t('epWord')} ${state.currentEpisode}`;
  document.getElementById('noStreamTitle').textContent = t('noStreamTitle');
  document.getElementById('noStreamDesc').textContent = t('noStreamDesc');

  const actions = document.getElementById('noStreamActions');
  actions.innerHTML = '';

  if (anime && anime.trailer_youtube_id) {
    const trailerBtn = document.createElement('button');
    trailerBtn.type = 'button';
    trailerBtn.className = 'btn btn-primary btn-sm';
    trailerBtn.textContent = t('playOfficialTrailer');
    trailerBtn.addEventListener('click', () => {
      playServer({
        name: 'Official Trailer',
        language: 'jp',
        mode: 'sub',
        stream_type: 'youtube',
        stream_url: anime.trailer_youtube_id,
        max_quality: '1080p'
      });
    });
    actions.appendChild(trailerBtn);
  }

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'btn btn-ghost-light btn-sm';
  addBtn.textContent = t('addServerForEp');
  addBtn.addEventListener('click', () => openAdminPrefilled(anime.mal_id, state.currentEpisode));
  actions.appendChild(addBtn);

  document.getElementById('noStreamOverlay').classList.remove('hidden');
}

function renderServerControlsAndPlay() {
  document.querySelectorAll('.watch-mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.watchmode === state.watchMode);
  });
  document.querySelectorAll('.watch-lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.watchlang === state.watchLang);
  });

  const matching = state.episodeServers.filter(
    (s) => s.language === state.watchLang && s.mode === state.watchMode
  );

  document.getElementById('serverCountInfo').textContent = `${matching.length} / ${state.episodeServers.length}`;
  const grid = document.getElementById('serversGrid');
  grid.innerHTML = '';

  if (matching.length === 0) {
    const note = document.createElement('p');
    note.className = 'muted-text text-xs';
    note.style.margin = '0';
    note.textContent = t('noServersForFilter');
    grid.appendChild(note);
    showNoStreamState();
    return;
  }

  const chosen = matching.find((s) => state.activeServer && s.id === state.activeServer.id) || matching[0];
  playServer(chosen);

  for (const srv of matching) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `server-card-btn ${chosen.id === srv.id ? 'active' : ''}`;
    btn.innerHTML = `
      <div>
        <div class="server-card-name">${escapeHtml(srv.name)}</div>
        <div class="server-card-meta">${escapeHtml(srv.stream_type.toUpperCase())} • ${escapeHtml(srv.region || 'CDN')}</div>
      </div>
      <span class="meta-pill mono">${escapeHtml(srv.max_quality)}</span>
    `;
    btn.addEventListener('click', () => {
      playServer(srv);
      grid.querySelectorAll('.server-card-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
    });
    grid.appendChild(btn);
  }
}

function renderWatchDetails() {
  const anime = state.currentAnime;
  if (!anime) return;

  const epObj = state.episodes.find((e) => e.number === state.currentEpisode);
  document.getElementById('watchMetaRow').textContent = [
    (anime.studios || []).join(', '),
    anime.year,
    anime.score ? `★ ${Number(anime.score).toFixed(2)}` : '',
    `MAL #${anime.mal_id}`
  ].filter(Boolean).join(' • ');

  document.getElementById('watchTitle').textContent = getDisplayTitle(anime);
  document.getElementById('watchEpTitle').textContent =
    state.uiLang === 'jp'
      ? `第${state.currentEpisode}話 — ${epObj?.title_japanese || epObj?.title || ''}`
      : `${t('epWord')} ${state.currentEpisode}${epObj?.title ? ` — ${epObj.title}` : ''}`;

  document.getElementById('watchSynopsis').textContent = getDisplaySynopsis(anime);
  document.getElementById('watchSaveBtn').textContent = isSaved(anime.mal_id) ? t('saved') : t('save');
  document.getElementById('prevEpBtn').disabled = state.currentEpisode <= 1;
  document.getElementById('nextEpBtn').disabled = state.currentEpisode >= Math.max(state.episodes.length, anime.episodes || 1);

  document.getElementById('watchGenres').innerHTML = (anime.genres || [])
    .map((g) => `<span class="meta-pill">${escapeHtml(g)}</span>`)
    .join('');

  const legalCard = document.getElementById('legalPlatformsCard');
  const legalRow = document.getElementById('legalLinksRow');
  const platforms = anime.streaming || [];
  legalCard.classList.toggle('hidden', platforms.length === 0);
  legalRow.innerHTML = platforms
    .map((p) => `<a class="link-pill" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.name)} ↗</a>`)
    .join('');
}

function renderEpisodesList() {
  const listEl = document.getElementById('episodesList');
  listEl.innerHTML = '';
  document.getElementById('episodesCount').textContent = `${state.episodes.length}`;

  for (const ep of state.episodes) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ep-btn ${ep.number === state.currentEpisode ? 'active' : ''}`;
    btn.innerHTML = `
      <span class="ep-num mono">${String(ep.number).padStart(2, '0')}</span>
      <span class="ep-title-text">${escapeHtml(state.uiLang === 'jp' && ep.title_japanese ? ep.title_japanese : ep.title)}</span>
      <span class="text-xs mono muted-text">${escapeHtml(ep.aired || '')}</span>
    `;
    btn.addEventListener('click', () => switchEpisode(ep.number));
    listEl.appendChild(btn);
  }
}

// ==================== ADMIN SERVER MANAGER ====================
function openAdminPrefilled(malId, epNum) {
  switchView('admin');
  if (malId) document.getElementById('fMalId').value = malId;
  if (epNum) document.getElementById('fEp').value = epNum;
  loadAdminServers();
}

async function loadAdminServers() {
  try {
    const servers = await fetchAllServers();
    document.getElementById('adminServerCount').textContent = `${servers.length}`;
    const wrap = document.getElementById('adminServersList');
    wrap.innerHTML = '';

    for (const s of servers) {
      const row = document.createElement('div');
      row.className = 'admin-srv-row';
      row.innerHTML = `
        <div style="min-width:0">
          <div class="server-card-name">${escapeHtml(s.name)}</div>
          <div class="server-card-meta mono">
            MAL #${s.mal_id} • EP ${s.episode_number} • ${s.language.toUpperCase()} / ${s.mode.toUpperCase()} • ${s.stream_type.toUpperCase()} • ${escapeHtml(s.max_quality)}
          </div>
        </div>
        <div class="admin-srv-actions">
          <button type="button" class="btn btn-outline btn-sm open-srv-btn">${escapeHtml(t('adminOpenEp'))}</button>
          <button type="button" class="btn btn-outline btn-sm del-srv-btn">${escapeHtml(t('adminDelete'))}</button>
        </div>
      `;
      row.querySelector('.open-srv-btn').addEventListener('click', () => {
        state.watchLang = s.language;
        state.watchMode = s.mode;
        openWatchRoom(s.mal_id, s.episode_number);
      });
      row.querySelector('.del-srv-btn').addEventListener('click', async () => {
        try {
          const key = document.getElementById('fAdminKey').value.trim();
          await deleteServerRecord(s.id, key);
          loadAdminServers();
        } catch (err) {
          document.getElementById('adminFeedback').textContent = err.message;
        }
      });
      wrap.appendChild(row);
    }
  } catch (err) {
    console.error(err);
  }
}

// ==================== EVENT WIRING ====================
document.getElementById('brandBtn').addEventListener('click', () => {
  state.catalogTab = 'seasonal';
  state.page = 1;
  state.searchQuery = '';
  document.getElementById('searchInput').value = '';
  loadCatalog();
});

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nav = btn.dataset.nav;
    if (nav === 'admin') {
      switchView('admin');
      loadAdminServers();
      return;
    }
    state.catalogTab = nav;
    state.page = 1;
    loadCatalog();
  });
});

document.querySelectorAll('[data-uilang]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.uiLang = btn.dataset.uilang;
    applyUiChrome();
    if (state.view === 'catalog') renderCatalog();
    if (state.view === 'watch') {
      renderWatchDetails();
      renderEpisodesList();
      renderServerControlsAndPlay();
    }
    if (state.view === 'admin') loadAdminServers();
  });
});

document.getElementById('themeToggleBtn').addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  applyUiChrome();
});

document.getElementById('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = document.getElementById('searchInput').value.trim();
  if (!q) return;
  state.catalogTab = 'search';
  state.searchQuery = q;
  state.page = 1;
  loadCatalog();
});

document.getElementById('prevPageBtn').addEventListener('click', () => {
  if (state.page > 1) {
    state.page--;
    loadCatalog();
  }
});

document.getElementById('nextPageBtn').addEventListener('click', () => {
  state.page++;
  loadCatalog();
});

document.getElementById('backBtn').addEventListener('click', () => {
  switchView('catalog');
  renderCatalog();
});

document.getElementById('addServerForEpBtn').addEventListener('click', () => {
  if (state.currentAnime) {
    openAdminPrefilled(state.currentAnime.mal_id, state.currentEpisode);
  }
});

document.querySelectorAll('.watch-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.watchMode = btn.dataset.watchmode;
    renderServerControlsAndPlay();
  });
});

document.querySelectorAll('.watch-lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.watchLang = btn.dataset.watchlang;
    renderServerControlsAndPlay();
  });
});

document.getElementById('prevEpBtn').addEventListener('click', () => {
  if (state.currentEpisode > 1) switchEpisode(state.currentEpisode - 1);
});

document.getElementById('nextEpBtn').addEventListener('click', () => {
  switchEpisode(state.currentEpisode + 1);
});

document.getElementById('watchSaveBtn').addEventListener('click', () => {
  if (state.currentAnime) toggleWatchlist(state.currentAnime);
});

document.getElementById('nativeVideo').addEventListener('timeupdate', (e) => {
  const v = e.target;
  if (v.currentTime > 2) saveWatchProgress(v.currentTime, v.duration || 0);
});

document.getElementById('adminServerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const fb = document.getElementById('adminFeedback');
  fb.textContent = '';

  const payload = {
    mal_id: Number(document.getElementById('fMalId').value),
    episode_number: Number(document.getElementById('fEp').value),
    language: document.getElementById('fLang').value,
    mode: document.getElementById('fMode').value,
    stream_type: document.getElementById('fType').value,
    max_quality: document.getElementById('fQuality').value,
    name: document.getElementById('fName').value.trim(),
    stream_url: document.getElementById('fUrl').value.trim(),
    subtitle_url: document.getElementById('fSubUrl').value.trim(),
    region: document.getElementById('fRegion').value.trim()
  };

  try {
    const key = document.getElementById('fAdminKey').value.trim();
    await createServerRecord(payload, key);
    fb.style.color = 'var(--success)';
    fb.textContent = t('adminSavedOk');
    document.getElementById('fName').value = '';
    document.getElementById('fUrl').value = '';
    document.getElementById('fSubUrl').value = '';
    loadAdminServers();
  } catch (err) {
    fb.style.color = 'var(--danger)';
    fb.textContent = err.message;
  }
});

// ==================== BOOTSTRAP ====================
(async function init() {
  applyUiChrome();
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
        document.getElementById('fAdminKeyWrap').classList.toggle('hidden', !state.adminKeyRequired);
      }
    }
  } catch {
    state.backendAvailable = false;
  }
  await loadUserCollections();
  await loadCatalog();
})();

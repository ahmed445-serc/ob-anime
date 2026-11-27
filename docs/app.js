/* OB ANIME — Animated Blue Gradient Dual-Mode Client Application */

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
    liveOffline: 'مكتبة الأنمي المحلية',
    watchNow: 'مشاهدة الآن',
    save: 'إضافة للقائمة',
    saved: 'في قائمتي ✓',
    continueWatching: 'متابعة المشاهدة',
    seasonalTitle: 'أنميات الموسم الحالي',
    seasonalSub: 'مكتبة حقيقية متجددة تلقائياً — متوفرة بالمترجم والمدبلج',
    topTitle: 'أفضل الأنميات على الإطلاق',
    topSub: 'الأعمال الأعلى تقييماً وشهرة عالمياً',
    searchTitle: 'نتائج البحث',
    watchlistTitle: 'قائمة المشاهدة الخاصة بك',
    watchlistSub: 'محفوظة ومرتبطة بمتصفحك أو قاعدة البيانات',
    prevPage: 'السابق',
    nextPage: 'التالي',
    backToCatalog: 'العودة للمكتبة',
    addServerForEp: '+ إضافة سيرفر مخصص',
    modeLabel: 'نوع العرض:',
    langLabel: 'لغة السيرفر:',
    sub: 'مترجم',
    dub: 'مدبلج',
    serversHeading: 'السيرفرات الأساسية المشهورة والمجانية (4 سيرفرات أساسية)',
    primaryBadge: 'سيرفر أساسي مجاني',
    customBadge: 'سيرفر مخصص',
    connectingTo: 'جاري الاتصال بـ',
    openFreeWatch: 'فتح المشاهدة المجانية الآن ↗',
    playOfficialTrailer: 'تشغيل العرض الرسمي داخل المشغل',
    legalHeading: 'المنصات الرسمية الإضافية لهذا الأنمي',
    legalHint: 'روابط مرخصة مباشرة',
    episodesHeading: 'قائمة الحلقات الحقيقية',
    prevEp: 'الحلقة السابقة',
    nextEp: 'الحلقة التالية',
    hlsQuality: 'جودة البث الحقيقية (HLS):',
    auto: 'تلقائي',
    adminTitle: 'لوحة إدارة السيرفرات المخصصة',
    adminSub: 'بجانب السيرفرات الأساسية الأربعة، يمكنك إضافة روابط بث مباشرة (.m3u8 / .mp4 / YouTube) مع ملف ترجمة .vtt لأي حلقة.',
    adminFormHeading: 'إضافة سيرفر إضافي لحلقة',
    adminSubmit: 'حفظ السيرفر',
    adminListHeading: 'السيرفرات المخصصة المحفوظة',
    adminSavedOk: 'تم حفظ السيرفر بنجاح ✓',
    adminOpenEp: 'فتح',
    adminDelete: 'حذف',
    emptySearchTitle: 'لا توجد نتائج مطابقة',
    emptySearchSub: 'جرّب تغيير التصنيف أو البحث بالاسم الإنجليزي أو العربي.',
    emptyWatchlistTitle: 'قائمتك فارغة حالياً',
    emptyWatchlistSub: 'احفظ أي أنمي لتجده هنا بسهولة.',
    epWord: 'الحلقة',
    toastSaved: 'تمت الإضافة إلى قائمتي ✓',
    toastRemoved: 'تمت الإزالة من قائمتي',
    toastServerSwitched: 'تم التبديل إلى',
    subTag: 'مترجم',
    footerNote: 'تجربة مشاهدة أنمي تفاعلية بتدرجات الأزرق و4 سيرفرات أساسية مجانية',
    genres: {
      All: 'الكل',
      Action: 'أكشن',
      Fantasy: 'خيال',
      Adventure: 'مغامرة',
      Drama: 'دراما',
      Comedy: 'كوميديا',
      'Sci-Fi': 'خيال علمي',
      Romance: 'رومانسي'
    }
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
    seasonalSub: 'Continuously updated live library — Subtitled & Dubbed',
    topTitle: 'Top Rated Anime',
    topSub: 'Highest rated and most popular series worldwide',
    searchTitle: 'Search Results',
    watchlistTitle: 'Your Watchlist',
    watchlistSub: 'Saved and ready whenever you return',
    prevPage: 'Previous',
    nextPage: 'Next',
    backToCatalog: 'Back to Library',
    addServerForEp: '+ Add Custom Server',
    modeLabel: 'Format:',
    langLabel: 'Server Lang:',
    sub: 'Sub',
    dub: 'Dub',
    serversHeading: '4 Primary Famous Free Official Servers',
    primaryBadge: 'Primary Free Server',
    customBadge: 'Custom Server',
    connectingTo: 'Connecting to',
    openFreeWatch: 'Watch Free on Official Server ↗',
    playOfficialTrailer: 'Play Official Video in Player',
    legalHeading: 'More Official Platforms for This Anime',
    legalHint: 'Licensed links',
    episodesHeading: 'Episodes',
    prevEp: 'Previous',
    nextEp: 'Next Episode',
    hlsQuality: 'Live HLS Stream Quality:',
    auto: 'Auto',
    adminTitle: 'Custom Streaming Server Manager',
    adminSub: 'Alongside the 4 primary free servers, add custom licensed HLS (.m3u8), MP4, or official YouTube streams with .vtt subtitles.',
    adminFormHeading: 'Add Custom Server for Episode',
    adminSubmit: 'Save Server',
    adminListHeading: 'Saved Custom Servers',
    adminSavedOk: 'Server saved successfully ✓',
    adminOpenEp: 'Watch',
    adminDelete: 'Delete',
    emptySearchTitle: 'No matching anime found',
    emptySearchSub: 'Try another genre chip or search keyword.',
    emptyWatchlistTitle: 'Your watchlist is empty',
    emptyWatchlistSub: 'Save any anime to find it here anytime.',
    epWord: 'Episode',
    toastSaved: 'Added to Watchlist ✓',
    toastRemoved: 'Removed from Watchlist',
    toastServerSwitched: 'Switched to',
    subTag: 'Sub',
    footerNote: 'Interactive ocean-blue anime platform with 4 primary free official servers',
    genres: {
      All: 'All',
      Action: 'Action',
      Fantasy: 'Fantasy',
      Adventure: 'Adventure',
      Drama: 'Drama',
      Comedy: 'Comedy',
      'Sci-Fi': 'Sci-Fi',
      Romance: 'Romance'
    }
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
    seasonalSub: '最新作を自動更新・字幕/吹替対応',
    topTitle: '高評価アニメ一覧',
    topSub: '世界中で人気の名作・話題作',
    searchTitle: '検索結果',
    watchlistTitle: 'マイリスト',
    watchlistSub: '保存した作品一覧',
    prevPage: '前へ',
    nextPage: '次へ',
    backToCatalog: '一覧へ戻る',
    addServerForEp: '+ カスタムサーバー追加',
    modeLabel: '形式:',
    langLabel: 'サーバー言語:',
    sub: '字幕',
    dub: '吹替',
    serversHeading: '4つの主要無料公式サーバー',
    primaryBadge: '主要無料サーバー',
    customBadge: 'カスタム',
    connectingTo: '接続中:',
    openFreeWatch: '公式無料配信を開く ↗',
    playOfficialTrailer: '公式動画をプレーヤーで再生',
    legalHeading: 'その他の公式配信プラットフォーム',
    legalHint: '正規リンク',
    episodesHeading: 'エピソード一覧',
    prevEp: '前の話',
    nextEp: '次の話',
    hlsQuality: 'HLS画質選択:',
    auto: '自動',
    adminTitle: 'カスタムサーバー管理',
    adminSub: '4つの主要サーバーに加え、正規のHLS (.m3u8)、MP4、公式YouTube URLを登録できます。',
    adminFormHeading: '新しいサーバーを登録',
    adminSubmit: 'サーバーを保存',
    adminListHeading: '登録済みカスタムサーバー',
    adminSavedOk: 'サーバーを保存しました ✓',
    adminOpenEp: '再生',
    adminDelete: '削除',
    emptySearchTitle: '該当する作品が見つかりません',
    emptySearchSub: '別のジャンルやキーワードをお試しください。',
    emptyWatchlistTitle: 'マイリストは空です',
    emptyWatchlistSub: '気になる作品を保存してください。',
    epWord: '第',
    toastSaved: 'マイリストに追加しました ✓',
    toastRemoved: 'マイリストから削除しました',
    toastServerSwitched: 'サーバー切替:',
    subTag: '字幕',
    footerNote: '鮮やかなブルーグラデーションと4つの主要無料公式サーバー',
    genres: {
      All: 'すべて',
      Action: 'アクション',
      Fantasy: 'ファンタジー',
      Adventure: '冒険',
      Drama: 'ドラマ',
      Comedy: 'コメディ',
      'Sci-Fi': 'SF',
      Romance: 'ロマンス'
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

const GENRE_KEYS = ['All', 'Action', 'Fantasy', 'Adventure', 'Drama', 'Comedy', 'Sci-Fi', 'Romance'];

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

const state = {
  backendAvailable: false,
  uiLang: 'ar',
  theme: 'dark',
  view: 'catalog',
  catalogTab: 'seasonal',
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
  adminKeyRequired: false,
  currentAnime: null,
  currentEpisode: 1,
  episodes: [],
  customEpisodeServers: [],
  watchLang: 'ar',
  watchMode: 'sub',
  activeServerKey: null,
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

function showToast(message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2400);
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
  } catch { /* ignore */ }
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
  } catch { /* ignore */ }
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

// ==================== 4 PRIMARY FAMOUS FREE OFFICIAL SERVERS ====================
/**
 * Builds the 4 primary famous free & official anime streaming servers for any anime & episode,
 * tailored to the chosen mode (Subtitled / Dubbed) and language (AR / EN / JP).
 */
function buildPrimaryFreeServers(anime, epNum, lang, mode) {
  const titleQuery = encodeURIComponent(`${anime.title_english || anime.title} episode ${epNum}`);
  const titleOnly = encodeURIComponent(anime.title_english || anime.title);
  const arTitleQuery = encodeURIComponent(`${anime.title_ar || anime.title_english || anime.title} الحلقة ${epNum}`);

  const directCrunchy = (anime.streaming || []).find((s) => /crunchyroll/i.test(s.name))?.url;
  const directMuse = (anime.streaming || []).find((s) => /muse/i.test(s.name))?.url;
  const directAniOne = (anime.streaming || []).find((s) => /ani-one|medialink/i.test(s.name))?.url;
  const directTubi = (anime.streaming || []).find((s) => /tubi|pluto|youtube/i.test(s.name))?.url;

  const isSub = mode === 'sub';
  const modeTagAr = isSub ? 'مترجم' : 'مدبلج';
  const langTag = lang === 'ar' ? 'العربية' : lang === 'en' ? 'English' : '日本語';

  // Server 1: YouTube Official Embedded Player (plays directly inside OB ANIME with subtitles enabled in Sub mode)
  const server1 = {
    key: `primary-yt-${lang}-${mode}`,
    isPrimary: true,
    name: isSub ? '1. YouTube Official (المشغل المباشر • مترجم)' : '1. YouTube Official (المشغل المباشر • مدبلج)',
    provider: 'YouTube Official',
    stream_type: anime.trailer_youtube_id ? 'youtube' : 'official_link',
    stream_url: anime.trailer_youtube_id || `https://www.youtube.com/results?search_query=${lang === 'ar' ? arTitleQuery : titleQuery}+official`,
    language: lang,
    mode,
    max_quality: '1080p',
    region: `مجاني رسمي • ${modeTagAr}`,
    description: isSub
      ? `مشاهدة مجانية رسمية عبر يوتيوب مع دعم الترجمة (${langTag}) بجودة عالية 1080p.`
      : `مشاهدة المقاطع والحلقات الرسمية عبر يوتيوب (${langTag} — ${modeTagAr}).`
  };

  // Server 2: Muse Asia Official (Famous 100% Free Licensed Anime Channel on YouTube — Subtitled)
  const server2 = {
    key: `primary-muse-${lang}-${mode}`,
    isPrimary: true,
    name: '2. Muse Asia Official (مجاني • مترجم)',
    provider: 'Muse Asia Official',
    stream_type: 'official_link',
    stream_url: directMuse || `https://www.youtube.com/@MuseAsia/search?query=${titleOnly}`,
    language: lang,
    mode,
    max_quality: '1080p',
    region: `قناة رسمية مجانية • ${modeTagAr}`,
    description: 'أشهر قناة أنمي رسمية ومجانية بالكامل على يوتيوب بدقة 1080p Full HD مع ترجمة متعددة اللغات.'
  };

  // Server 3: Ani-One Asia Official (Famous 100% Free Licensed Anime Channel on YouTube — Subtitled)
  const server3 = {
    key: `primary-anione-${lang}-${mode}`,
    isPrimary: true,
    name: '3. Ani-One Official (مجاني • مترجم)',
    provider: 'Ani-One Official',
    stream_type: 'official_link',
    stream_url: directAniOne || `https://www.youtube.com/@AniOneAsia/search?query=${titleOnly}`,
    language: lang,
    mode,
    max_quality: '1080p',
    region: `بث رسمي مجاني • ${modeTagAr}`,
    description: 'منصة Ani-One الرسمية المجانية لبث حلقات الأنمي المرخصة بجودة عالية وترجمة احترافية.'
  };

  // Server 4: Crunchyroll Official (Subtitled AR/EN) or Spacetoon Go / Tubi (Arabic Dubbed / Free Official)
  const isArabicDub = lang === 'ar' && !isSub;
  const server4 = {
    key: `primary-cr-${lang}-${mode}`,
    isPrimary: true,
    name: isArabicDub
      ? '4. Spacetoon Official (عربي مدبلج رسمي)'
      : '4. Crunchyroll Official (مترجم عربي / عالمي)',
    provider: isArabicDub ? 'Spacetoon Official' : 'Crunchyroll Official',
    stream_type: 'official_link',
    stream_url: isArabicDub
      ? `https://www.youtube.com/@Spacetoon/search?query=${encodeURIComponent(anime.title_ar || anime.title)}`
      : (directCrunchy || directTubi || `https://www.crunchyroll.com/search?q=${titleOnly}`),
    language: lang,
    mode,
    max_quality: '4K / 1080p',
    region: isArabicDub ? 'دبلجة عربية رسمية' : `ترجمة رسمية • ${langTag}`,
    description: isArabicDub
      ? 'الوصول السريع إلى مكتبة سبيستون الرسمية للأعمال المدبلجة باللغة العربية.'
      : 'أكبر منصة أنمي رسمية عالمياً مع ترجمة عربية وإنجليزية رسمية وجودة عالية.'
  };

  return [server1, server2, server3, server4];
}

// ==================== UNIFIED DATA ADAPTER ====================
async function apiJson(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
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

async function fetchCustomServersForEpisode(malId, epNum) {
  if (state.backendAvailable) {
    const res = await apiJson(`./api/servers/${malId}/${epNum}`);
    return (res.servers || []).map((s) => ({ ...s, key: `custom-${s.id}`, isPrimary: false }));
  }
  const all = lsGet('ob_anime_custom_servers_v3', []);
  return all
    .filter((s) => Number(s.mal_id) === Number(malId) && Number(s.episode_number) === Number(epNum))
    .map((s) => ({ ...s, key: `custom-${s.id}`, isPrimary: false }));
}

async function fetchAllCustomServers() {
  if (state.backendAvailable) {
    const res = await apiJson('./api/admin/servers');
    return res.servers || [];
  }
  return lsGet('ob_anime_custom_servers_v3', []);
}

async function createServerRecord(payload, adminKey) {
  if (state.backendAvailable) {
    const headers = adminKey ? { 'X-Admin-Key': adminKey } : {};
    return apiJson('./api/admin/servers', { method: 'POST', headers, body: JSON.stringify(payload) });
  }
  const all = lsGet('ob_anime_custom_servers_v3', []);
  let streamUrl = payload.stream_url;
  if (payload.stream_type === 'youtube') {
    const ytId = normalizeYouTubeId(streamUrl);
    if (!ytId) throw new Error('رابط YouTube غير صالح');
    streamUrl = ytId;
  }
  const nextId = all.reduce((m, s) => Math.max(m, Number(s.id) || 0), 0) + 1;
  const created = { ...payload, id: nextId, stream_url: streamUrl };
  all.unshift(created);
  lsSet('ob_anime_custom_servers_v3', all);
  return { server: created };
}

async function deleteServerRecord(id, adminKey) {
  if (state.backendAvailable) {
    const headers = adminKey ? { 'X-Admin-Key': adminKey } : {};
    return apiJson(`./api/admin/servers/${id}`, { method: 'DELETE', headers });
  }
  const all = lsGet('ob_anime_custom_servers_v3', []).filter((s) => Number(s.id) !== Number(id));
  lsSet('ob_anime_custom_servers_v3', all);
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
  const alreadySaved = isSaved(anime.mal_id);
  if (state.backendAvailable) {
    if (alreadySaved) {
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
    if (alreadySaved) {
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
  showToast(alreadySaved ? t('toastRemoved') : t('toastSaved'));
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

// ==================== UI CHROME & HERO CAROUSEL ====================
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

function stopHeroAutoRotate() {
  if (state.heroTimer) {
    clearInterval(state.heroTimer);
    state.heroTimer = null;
  }
}

function startHeroAutoRotate() {
  stopHeroAutoRotate();
  const slidesCount = Math.min(5, state.items.length);
  if (slidesCount <= 1) return;
  state.heroTimer = setInterval(() => {
    if (state.view !== 'catalog') return;
    state.heroIndex = (state.heroIndex + 1) % slidesCount;
    renderHeroSlide();
  }, 5500);
}

function renderHeroSlide() {
  const slides = state.items.slice(0, 5);
  const heroCard = document.getElementById('heroCard');
  const showHero = (state.catalogTab === 'seasonal' || state.catalogTab === 'top') && state.page === 1 && slides.length > 0;
  heroCard.classList.toggle('hidden', !showHero);
  if (!showHero) {
    stopHeroAutoRotate();
    return;
  }

  const idx = state.heroIndex % slides.length;
  const hero = slides[idx];
  const heroImg = document.getElementById('heroBg');
  const fallbackSrc = (hero.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
  heroImg.style.opacity = '0.35';
  heroImg.src = hero.banner_url || hero.poster_url || fallbackSrc;
  heroImg.onload = () => { heroImg.style.opacity = '1'; };
  heroImg.onerror = () => { heroImg.src = fallbackSrc; heroImg.style.opacity = '1'; };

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

  const dotsWrap = document.getElementById('heroDots');
  dotsWrap.innerHTML = '';
  slides.forEach((s, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = `hero-dot ${i === idx ? 'active' : ''}`;
    dot.setAttribute('aria-label', getDisplayTitle(s));
    dot.addEventListener('click', () => {
      state.heroIndex = i;
      renderHeroSlide();
      startHeroAutoRotate();
    });
    dotsWrap.appendChild(dot);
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
    btn.addEventListener('click', () => {
      state.selectedGenre = gk;
      renderGenreChips();
      renderAnimeGridOnly();
    });
    strip.appendChild(btn);
  });
}

function switchView(viewName) {
  if (state.view === 'watch' && viewName !== 'watch') stopPlayer();
  if (viewName !== 'catalog') stopHeroAutoRotate();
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
  state.heroIndex = 0;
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
      episodes: w.episodes,
      genres: []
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

  renderHeroSlide();
  startHeroAutoRotate();
  renderHistoryStrip();
  renderGenreChips();
  renderAnimeGridOnly();
}

function renderAnimeGridOnly() {
  const visibleItems = state.selectedGenre === 'All' || state.catalogTab === 'watchlist'
    ? state.items
    : state.items.filter((a) => (a.genres || []).some((g) => g.toLowerCase() === state.selectedGenre.toLowerCase()));

  document.getElementById('catalogStats').textContent = `${visibleItems.length} ANIME • 4 SERVERS`;

  const grid = document.getElementById('animeGrid');
  const empty = document.getElementById('catalogEmpty');
  grid.innerHTML = '';

  if (visibleItems.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    document.getElementById('emptyTitle').textContent = state.catalogTab === 'watchlist' ? t('emptyWatchlistTitle') : t('emptySearchTitle');
    document.getElementById('emptySub').textContent = state.catalogTab === 'watchlist' ? t('emptyWatchlistSub') : t('emptySearchSub');
    return;
  }

  empty.classList.add('hidden');
  grid.classList.remove('hidden');

  visibleItems.forEach((anime, index) => {
    const saved = isSaved(anime.mal_id);
    const card = document.createElement('article');
    card.className = 'anime-card';
    card.style.animationDelay = `${Math.min(index * 42, 420)}ms`;
    const fallbackSrc = (anime.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
    const posterSrc = anime.poster_url || fallbackSrc;

    card.innerHTML = `
      <div class="poster-box">
        <img src="${escapeHtml(posterSrc)}" alt="${escapeHtml(getDisplayTitle(anime))}" loading="lazy" />
        ${anime.score ? `<span class="poster-score">★ ${Number(anime.score).toFixed(1)}</span>` : ''}
        <span class="poster-sub-tag">${escapeHtml(t('subTag'))} • HD</span>
        <button type="button" class="poster-save-btn" aria-label="${escapeHtml(t('save'))}">
          <svg viewBox="0 0 24 24" fill="${saved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"></path>
          </svg>
        </button>
        <div class="poster-play-overlay">
          <span class="poster-play-circle">
            <svg viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z"/></svg>
          </span>
        </div>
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

// ==================== WATCH ROOM & 4 PRIMARY FREE SERVERS ====================
async function openWatchRoom(malId, epNum = 1) {
  switchView('watch');
  state.currentEpisode = Number(epNum) || 1;
  state.activeServerKey = null;
  stopPlayer();

  try {
    const [{ item, episodes }, customServers] = await Promise.all([
      fetchAnimeDetailAndEpisodes(malId),
      fetchCustomServersForEpisode(malId, state.currentEpisode)
    ]);

    state.currentAnime = item;
    state.episodes = episodes;
    state.customEpisodeServers = customServers;

    renderWatchDetails();
    renderEpisodesList();
    renderServerControlsAndPlay(false);
    saveWatchProgress(0, 0);
  } catch (err) {
    console.error(err);
  }
}

async function switchEpisode(epNum) {
  if (!state.currentAnime) return;
  state.currentEpisode = Number(epNum);
  state.activeServerKey = null;
  stopPlayer();
  try {
    state.customEpisodeServers = await fetchCustomServersForEpisode(state.currentAnime.mal_id, state.currentEpisode);
    renderWatchDetails();
    renderEpisodesList();
    renderServerControlsAndPlay(true);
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
  document.getElementById('externalServerStage').classList.add('hidden');
}

function showConnectingPulse(serverName) {
  const loader = document.getElementById('playerConnecting');
  document.getElementById('playerConnectingText').textContent = `${t('connectingTo')} ${serverName}...`;
  loader.classList.remove('hidden');
  clearTimeout(window.__obConnectTimer);
  window.__obConnectTimer = setTimeout(() => {
    loader.classList.add('hidden');
  }, 280);
}

function activateServer(server, announce = false) {
  stopPlayer();
  state.activeServerKey = server.key;
  showConnectingPulse(server.name);

  const langLabel = server.language === 'ar' ? 'العربية' : server.language === 'en' ? 'English' : '日本語';
  const modeLabel = server.mode === 'dub' ? t('dub') : t('sub');
  document.getElementById('watchActivePill').textContent = `${langLabel} • ${modeLabel} • ${server.max_quality}`;

  if (announce) {
    showToast(`${t('toastServerSwitched')} ${server.provider || server.name}`);
  }

  // Case 1: Official YouTube embedded player (with subtitles parameter enabled for Sub mode)
  if (server.stream_type === 'youtube') {
    const yt = document.getElementById('ytFrame');
    const subParams = server.mode === 'sub' ? `&cc_load_policy=1&hl=${encodeURIComponent(server.language === 'jp' ? 'ja' : server.language)}` : '';
    yt.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(server.stream_url)}?rel=0&modestbranding=1${subParams}`;
    yt.classList.remove('hidden');
    return;
  }

  // Case 2: Famous Free Official External Server (Muse Asia / Ani-One / Crunchyroll / Spacetoon)
  if (server.stream_type === 'official_link') {
    const anime = state.currentAnime;
    const stage = document.getElementById('externalServerStage');
    const bg = document.getElementById('externalStageBg');
    const fallbackSrc = (anime?.fallback_poster || './assets/anime_silent_rain.jpg').replace(/^\//, './');
    bg.src = anime?.banner_url || anime?.poster_url || fallbackSrc;
    bg.onerror = () => { bg.src = fallbackSrc; };

    document.getElementById('externalStageBadge').textContent = `${server.provider} • ${modeLabel} (${langLabel}) • ${server.max_quality}`;
    document.getElementById('noStreamTitle').textContent = `${getDisplayTitle(anime)} — ${t('epWord')} ${state.currentEpisode}`;
    document.getElementById('noStreamDesc').textContent = server.description || '';

    const actions = document.getElementById('noStreamActions');
    actions.innerHTML = '';

    const watchLink = document.createElement('a');
    watchLink.className = 'btn btn-primary';
    watchLink.href = server.stream_url;
    watchLink.target = '_blank';
    watchLink.rel = 'noopener noreferrer';
    watchLink.textContent = `${t('openFreeWatch')} (${server.provider})`;
    actions.appendChild(watchLink);

    if (anime && anime.trailer_youtube_id) {
      const trailerBtn = document.createElement('button');
      trailerBtn.type = 'button';
      trailerBtn.className = 'btn btn-ghost-light btn-sm';
      trailerBtn.textContent = t('playOfficialTrailer');
      trailerBtn.addEventListener('click', () => {
        activateServer({
          ...server,
          stream_type: 'youtube',
          stream_url: anime.trailer_youtube_id
        }, false);
      });
      actions.appendChild(trailerBtn);
    }

    stage.classList.remove('hidden');
    return;
  }

  // Case 3: Direct HLS (.m3u8) or MP4 inside real HTML5 Video Player with WebVTT subtitles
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

function renderServerControlsAndPlay(announce = false) {
  if (!state.currentAnime) return;

  document.querySelectorAll('.watch-mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.watchmode === state.watchMode);
  });
  document.querySelectorAll('.watch-lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.watchlang === state.watchLang);
  });

  // Combine custom admin servers for this language/mode + 4 famous primary free official servers
  const customMatching = state.customEpisodeServers.filter(
    (s) => s.language === state.watchLang && s.mode === state.watchMode
  );
  const primaryServers = buildPrimaryFreeServers(
    state.currentAnime,
    state.currentEpisode,
    state.watchLang,
    state.watchMode
  );
  const allServers = [...customMatching, ...primaryServers];

  document.getElementById('serverCountInfo').textContent = `${allServers.length} SERVERS`;

  const chosen = allServers.find((s) => s.key === state.activeServerKey) || allServers[0];
  activateServer(chosen, announce);

  const grid = document.getElementById('serversGrid');
  grid.innerHTML = '';

  for (const srv of allServers) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `server-card-btn ${chosen.key === srv.key ? 'active' : ''}`;
    btn.innerHTML = `
      <div style="min-width:0">
        <div class="server-card-name">${escapeHtml(srv.name)}</div>
        <div class="server-card-meta">${escapeHtml(srv.region || srv.stream_type.toUpperCase())}</div>
      </div>
      <span class="meta-pill mono">${escapeHtml(srv.max_quality)}</span>
    `;
    btn.addEventListener('click', () => {
      activateServer(srv, true);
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
    const servers = await fetchAllCustomServers();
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
  state.selectedGenre = 'All';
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
    state.selectedGenre = 'All';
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
      renderServerControlsAndPlay(false);
    }
    if (state.view === 'admin') loadAdminServers();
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
  state.catalogTab = 'search';
  state.selectedGenre = 'All';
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
  if (state.currentAnime) openAdminPrefilled(state.currentAnime.mal_id, state.currentEpisode);
});

document.querySelectorAll('.watch-mode-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.watchMode = btn.dataset.watchmode;
    state.activeServerKey = null;
    renderServerControlsAndPlay(true);
  });
});

document.querySelectorAll('.watch-lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.watchLang = btn.dataset.watchlang;
    state.activeServerKey = null;
    renderServerControlsAndPlay(true);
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
    showToast(t('adminSavedOk'));
    document.getElementById('fName').value = '';
    document.getElementById('fUrl').value = '';
    document.getElementById('fSubUrl').value = '';
    loadAdminServers();
  } catch (err) {
    fb.style.color = 'var(--danger)';
    fb.textContent = err.message;
  }
});

// Floating Scroll-to-Top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
  scrollTopBtn.classList.toggle('hidden', window.scrollY < 320);
}, { passive: true });
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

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
          document.getElementById('fAdminKeyWrap').classList.toggle('hidden', !state.adminKeyRequired);
        }
      }
    } catch {
      state.backendAvailable = false;
    }
  }
  await loadUserCollections();
  await loadCatalog();
})();

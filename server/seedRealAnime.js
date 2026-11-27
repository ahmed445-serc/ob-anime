/**
 * Real anime metadata catalog (MyAnimeList IDs, Arabic/English/Japanese titles,
 * official legal platforms, and official YouTube trailer IDs).
 *
 * Used for:
 * 1. Enriching live MyAnimeList / AniList API results with Arabic titles.
 * 2. Graceful fallback when running in an offline/restricted network environment.
 */

const ARABIC_TITLES_BY_MAL_ID = {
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
  44511: 'رجل المنشار',
  51009: 'جوجوتسو كايسن — الموسم الثاني',
  58567: 'سولو ليفلينغ — الموسم الثاني'
};

const FALLBACK_REAL_ANIME = [
  {
    mal_id: 52991,
    title: 'Sousou no Frieren',
    title_english: 'Frieren: Beyond Journey\'s End',
    title_japanese: '葬送のフリーレン',
    title_ar: 'فريرين: ما وراء نهاية الرحلة',
    synopsis: 'بعد هزيمة ملك الشياطين وعودة فرقة الأبطال إلى الوطن، تبدأ الساحرة «فريرين» رحلة هادئة جديدة لفهم مشاعر البشر ومعنى الزمن والذكريات.',
    synopsis_en: 'After a ten-year quest to defeat the Demon King, elven mage Frieren begins a quiet new journey to understand humanity and the passing of time.',
    year: 2023,
    score: 9.31,
    episodes: 28,
    status: 'Finished Airing',
    studios: ['Madhouse'],
    genres: ['Adventure', 'Drama', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1015/138006l.jpg',
    fallback_poster: '/assets/anime_azure_dawn.jpg',
    trailer_youtube_id: 'Iwr1aLEDpe4',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GG5H5XQX4/frieren-beyond-journeys-end' },
      { name: 'Netflix', url: 'https://www.netflix.com/' },
      { name: 'Muse Asia (YouTube)', url: 'https://www.youtube.com/@MuseAsia' }
    ]
  },
  {
    mal_id: 16498,
    title: 'Shingeki no Kyojin',
    title_english: 'Attack on Titan',
    title_japanese: '進撃の巨人',
    title_ar: 'هجوم العمالقة',
    synopsis: 'تعيش البشرية خلف ثلاثة أسوار شاهقة هرباً من العمالقة، إلى أن يظهر عملاق هائل يغيّر مصير «إيرين ييغر» وأصدقائه إلى الأبد.',
    synopsis_en: 'Humanity lives inside towering walls for protection against Titans until a colossal breach sets Eren Yeager on an unforgettable fight for freedom.',
    year: 2013,
    score: 8.55,
    episodes: 25,
    status: 'Finished Airing',
    studios: ['Wit Studio'],
    genres: ['Action', 'Drama', 'Suspense'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
    fallback_poster: '/assets/anime_tokyo_2099.jpg',
    trailer_youtube_id: 'LHtdKWJdif4',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GR751KNZY/attack-on-titan' },
      { name: 'Netflix', url: 'https://www.netflix.com/' }
    ]
  },
  {
    mal_id: 21,
    title: 'One Piece',
    title_english: 'One Piece',
    title_japanese: 'ONE PIECE',
    title_ar: 'ون بيس',
    synopsis: 'ينطلق «مونكي دي لوفي» وطاقمه في مغامرة بحرية أسطورية عبر الخط العظيم بحثاً عن الكنز الأسطوري «ون بيس» ليصبح ملك القراصنة.',
    synopsis_en: 'Monkey D. Luffy sets sail across the Grand Line with his loyal Straw Hat crew in search of the legendary treasure One Piece.',
    year: 1999,
    score: 8.73,
    episodes: 1122,
    status: 'Currently Airing',
    studios: ['Toei Animation'],
    genres: ['Action', 'Adventure', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1244/138851l.jpg',
    fallback_poster: '/assets/anime_silver_wind.jpg',
    trailer_youtube_id: 'MCb13lbVGE0',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GRMG8ZQZR/one-piece' },
      { name: 'Netflix', url: 'https://www.netflix.com/' },
      { name: 'Spacetoon Go', url: 'https://spacetoongo.com/' }
    ]
  },
  {
    mal_id: 38000,
    title: 'Kimetsu no Yaiba',
    title_english: 'Demon Slayer: Kimetsu no Yaiba',
    title_japanese: '鬼滅の刃',
    title_ar: 'قاتل الشياطين',
    synopsis: 'بعد مأساة عائلته، يشرع «تانجيرو كامادو» في رحلة شاقة ليصبح صياد شياطين ويعيد أخته «نيزوكو» إلى هيئتها البشرية.',
    synopsis_en: 'After tragedy strikes his family, Tanjiro Kamado becomes a Demon Slayer to avenge them and find a cure for his sister Nezuko.',
    year: 2019,
    score: 8.45,
    episodes: 26,
    status: 'Finished Airing',
    studios: ['ufotable'],
    genres: ['Action', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
    fallback_poster: '/assets/anime_silent_rain.jpg',
    trailer_youtube_id: 'VQGCKyvzIM4',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GY5P48XEY/demon-slayer-kimetsu-no-yaiba' },
      { name: 'Netflix', url: 'https://www.netflix.com/' }
    ]
  },
  {
    mal_id: 40748,
    title: 'Jujutsu Kaisen',
    title_english: 'Jujutsu Kaisen',
    title_japanese: '呪術廻戦',
    title_ar: 'جوجوتسو كايسن',
    synopsis: 'يدخل الطالب «يوجي إيتادوري» عالم السحر واللعنات بعد ابتلاعه تعويذة ملعونة لحماية أصدقائه، وينضم إلى ثانوية الجوجوتسو في طوكيو.',
    synopsis_en: 'High schooler Yuji Itadori enters the hidden world of Jujutsu Sorcerers after swallowing a powerful cursed talisman to save his friends.',
    year: 2020,
    score: 8.58,
    episodes: 24,
    status: 'Finished Airing',
    studios: ['MAPPA'],
    genres: ['Action', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg',
    fallback_poster: '/assets/anime_tokyo_2099.jpg',
    trailer_youtube_id: '4A_X-Dvl0ws',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GRDV0019R/jujutsu-kaisen' },
      { name: 'Netflix', url: 'https://www.netflix.com/' }
    ]
  },
  {
    mal_id: 11061,
    title: 'Hunter x Hunter (2011)',
    title_english: 'Hunter x Hunter',
    title_japanese: 'HUNTER×HUNTER',
    title_ar: 'القناص (هنتر × هنتر)',
    synopsis: 'يخوض الفتى «غون فريكس» اختبار الصيادين الصعب برفقة «كيلوا» و«كورابيكا» و«ليوريو» في رحلة للعثور على والده الصياد الأسطوري.',
    synopsis_en: 'Young Gon Freecss embarks on an extraordinary journey to become a Hunter and find his legendary father alongside Killua, Kurapika, and Leorio.',
    year: 2011,
    score: 9.03,
    episodes: 148,
    status: 'Finished Airing',
    studios: ['Madhouse'],
    genres: ['Action', 'Adventure', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1337/99013l.jpg',
    fallback_poster: '/assets/anime_silver_wind.jpg',
    trailer_youtube_id: 'd6kBeJjTGnY',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GY3VKX1MR/hunter-x-hunter' },
      { name: 'Netflix', url: 'https://www.netflix.com/' },
      { name: 'Spacetoon Go', url: 'https://spacetoongo.com/' }
    ]
  },
  {
    mal_id: 5114,
    title: 'Fullmetal Alchemist: Brotherhood',
    title_english: 'Fullmetal Alchemist: Brotherhood',
    title_japanese: '鋼の錬金術師 FULLMETAL ALCHEMIST',
    title_ar: 'الخيميائي المعدني: الأخوّة',
    synopsis: 'يبحث الأخوان «إدوارد» و«ألفونس إلريك» عن حجر الفلاسفة لاستعادة ما فقداه جراء تجربة خيميائية محرّمة، ليكتشفا مؤامرة تهدد البلاد.',
    synopsis_en: 'Brothers Edward and Alphonse Elric search for the Philosopher\'s Stone to restore their bodies after a forbidden alchemy ritual goes wrong.',
    year: 2009,
    score: 9.10,
    episodes: 64,
    status: 'Finished Airing',
    studios: ['Bones'],
    genres: ['Action', 'Adventure', 'Drama', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1208/94745l.jpg',
    fallback_poster: '/assets/anime_azure_dawn.jpg',
    trailer_youtube_id: '--IcmZkvL0Q',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GRGGPG93R/fullmetal-alchemist-brotherhood' },
      { name: 'Netflix', url: 'https://www.netflix.com/' }
    ]
  },
  {
    mal_id: 37521,
    title: 'Vinland Saga',
    title_english: 'Vinland Saga',
    title_japanese: 'ヴィンランド・サガ',
    title_ar: 'فينلاند ساغا',
    synopsis: 'ملحمة تاريخية عميقة تتبع رحلة «ثورفين» من ساحات القتال نحو البحث عن معنى السلام الحقيقي وأرض فينلاند الهادئة.',
    synopsis_en: 'A sweeping historical epic following Thorfinn\'s transformation from a vengeful warrior to a seeker of peace and the promised land of Vinland.',
    year: 2019,
    score: 8.76,
    episodes: 24,
    status: 'Finished Airing',
    studios: ['Wit Studio'],
    genres: ['Action', 'Adventure', 'Drama'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1500/103005l.jpg',
    fallback_poster: '/assets/anime_autumn_nocturne.jpg',
    trailer_youtube_id: 'f8JrZ7Q_p-8',
    streaming: [
      { name: 'Netflix', url: 'https://www.netflix.com/' },
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GEXH3WKK0/vinland-saga' }
    ]
  },
  {
    mal_id: 50265,
    title: 'Spy x Family',
    title_english: 'SPY x FAMILY',
    title_japanese: 'SPY×FAMILY',
    title_ar: 'سباي × فاميلي',
    synopsis: 'في مهمة سرية لحفظ السلام، يكوّن الجاسوس «توايلايت» عائلة مزيفة مع قاتلة محترفة وطفلة تقرأ الأفكار في مواقف كوميدية ودافئة.',
    synopsis_en: 'Master spy Twilight builds a fake family for a secret mission—unaware his new wife is an assassin and his adopted daughter is a telepath.',
    year: 2022,
    score: 8.48,
    episodes: 12,
    status: 'Finished Airing',
    studios: ['Wit Studio', 'CloverWorks'],
    genres: ['Action', 'Comedy', 'Slice of Life'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1441/122795l.jpg',
    fallback_poster: '/assets/anime_autumn_nocturne.jpg',
    trailer_youtube_id: 'ofXigq9aIpo',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/G4PH0WXVJ/spy-x-family' },
      { name: 'Muse Asia (YouTube)', url: 'https://www.youtube.com/@MuseAsia' },
      { name: 'Shahid', url: 'https://shahid.mbc.net/' }
    ]
  },
  {
    mal_id: 52299,
    title: 'Ore dake Level Up na Ken',
    title_english: 'Solo Leveling',
    title_japanese: '俺だけレベルアップな件',
    title_ar: 'سولو ليفلينغ',
    synopsis: 'بعد نجاته من زنزانة مزدوجة خطيرة، يحصل الصياد الأضعف «سونغ جين وو» على نظام غامض يتيح له رفع مستواه بلا حدود.',
    synopsis_en: 'After surviving a deadly double dungeon, the weakest hunter Sung Jinwoo awakens a mysterious system that lets him level up without limits.',
    year: 2024,
    score: 8.31,
    episodes: 12,
    status: 'Finished Airing',
    studios: ['A-1 Pictures'],
    genres: ['Action', 'Adventure', 'Fantasy'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1926/140799l.jpg',
    fallback_poster: '/assets/anime_distant_stars.jpg',
    trailer_youtube_id: 'bssSj4cKsrI',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GDKHZEJ0K/solo-leveling' }
    ]
  },
  {
    mal_id: 1535,
    title: 'Death Note',
    title_english: 'Death Note',
    title_japanese: 'デスノート',
    title_ar: 'مذكرة الموت',
    synopsis: 'يجد الطالب العبقري «لايت ياغامي» مذكرة غامضة تمنحه قدرة خارقة، لتبدأ مطاردة ذهنية مشوقة بينه وبين المحقق الأسطوري «إل».',
    synopsis_en: 'Brilliant student Light Yagami discovers a supernatural notebook, sparking an iconic battle of wits against the enigmatic detective L.',
    year: 2006,
    score: 8.62,
    episodes: 37,
    status: 'Finished Airing',
    studios: ['Madhouse'],
    genres: ['Mystery', 'Suspense'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1079/138100l.jpg',
    fallback_poster: '/assets/anime_silent_rain.jpg',
    trailer_youtube_id: 'NlJZ-YgAt-c',
    streaming: [
      { name: 'Netflix', url: 'https://www.netflix.com/' },
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/' }
    ]
  },
  {
    mal_id: 9253,
    title: 'Steins;Gate',
    title_english: 'Steins;Gate',
    title_japanese: 'STEINS;GATE',
    title_ar: 'شتاينز جيت',
    synopsis: 'يكتشف العالم غريب الأطوار «أوكابي رينتارو» ورفاقه طريقة لإرسال رسائل نصية إلى الماضي، لتتصاعد تداعيات اللعب بالزمن بشكل مذهل.',
    synopsis_en: 'Eccentric scientist Okabe Rintarou and his lab friends accidentally invent a device that sends messages to the past, altering timelines.',
    year: 2011,
    score: 9.07,
    episodes: 24,
    status: 'Finished Airing',
    studios: ['White Fox'],
    genres: ['Drama', 'Sci-Fi', 'Suspense'],
    poster_url: 'https://cdn.myanimelist.net/images/anime/1935/127974l.jpg',
    fallback_poster: '/assets/anime_distant_stars.jpg',
    trailer_youtube_id: '27OZc-ku6is',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/series/GYWE7W5GY/steinsgate' }
    ]
  }
];

module.exports = {
  ARABIC_TITLES_BY_MAL_ID,
  FALLBACK_REAL_ANIME
};

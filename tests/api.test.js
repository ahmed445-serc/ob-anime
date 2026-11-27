const test = require('node:test');
const assert = require('node:assert/strict');

process.env.DB_PATH = ':memory:';
process.env.UPSTREAM_TIMEOUT_MS = '300';

const { createAppServer } = require('../server/index');
const { closeDb } = require('../server/db');

let server;
let baseUrl;

test.before(async () => {
  server = createAppServer();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
  closeDb();
});

test('GET /api/health returns ok', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, 'ok');
  assert.equal(body.app, 'OB ANIME');
});

test('GET /api/anime/seasonal & /api/anime/top return real anime list', async () => {
  const seasonal = await (await fetch(`${baseUrl}/api/anime/seasonal`)).json();
  assert.ok(Array.isArray(seasonal.items));
  assert.ok(seasonal.items.length >= 10);
  assert.ok(seasonal.items[0].mal_id > 0);
  assert.ok(typeof seasonal.items[0].title === 'string' && seasonal.items[0].title.length > 0);

  const top = await (await fetch(`${baseUrl}/api/anime/top`)).json();
  assert.ok(Array.isArray(top.items));
  assert.ok(top.items.length >= 10);
  assert.ok(top.items[0].mal_id > 0);
});

test('GET /api/anime/search finds real anime by Arabic and English titles', async () => {
  const arRes = await (await fetch(`${baseUrl}/api/anime/search?q=${encodeURIComponent('ون بيس')}`)).json();
  assert.ok(arRes.items.some((a) => a.mal_id === 21));

  const enRes = await (await fetch(`${baseUrl}/api/anime/search?q=Frieren`)).json();
  assert.ok(enRes.items.some((a) => a.mal_id === 52991));
});

test('GET /api/anime/:malId and /episodes return details and episode list', async () => {
  const detail = await (await fetch(`${baseUrl}/api/anime/52991`)).json();
  assert.equal(detail.item.mal_id, 52991);
  assert.ok(Array.isArray(detail.item.streaming));

  const eps = await (await fetch(`${baseUrl}/api/anime/52991/episodes`)).json();
  assert.ok(Array.isArray(eps.items));
  assert.ok(eps.items.length >= 12);
});

test('Admin Server CRUD persists multi-language Dub/Sub servers in SQLite', async () => {
  // Add an Arabic Dub HLS server
  const createRes = await fetch(`${baseUrl}/api/admin/servers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mal_id: 52991,
      episode_number: 2,
      language: 'ar',
      mode: 'dub',
      name: 'سيرفر الدبلجة العربية 4K',
      stream_type: 'hls',
      stream_url: 'https://cdn.example.com/frieren/ep2/ar-dub.m3u8',
      subtitle_url: 'https://cdn.example.com/frieren/ep2/ar.vtt',
      max_quality: '4K',
      region: 'Riyadh CDN'
    })
  });
  assert.equal(createRes.status, 201);
  const { server: created } = await createRes.json();
  assert.equal(created.language, 'ar');
  assert.equal(created.mode, 'dub');

  // Verify episode server lookup
  const lookup = await (await fetch(`${baseUrl}/api/servers/52991/2`)).json();
  assert.ok(lookup.servers.some((s) => s.id === created.id));

  // Verify YouTube URL ID extraction
  const ytRes = await fetch(`${baseUrl}/api/admin/servers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      mal_id: 21,
      episode_number: 1,
      language: 'en',
      mode: 'sub',
      name: 'Official YouTube Episode',
      stream_type: 'youtube',
      stream_url: 'https://www.youtube.com/watch?v=MCb13lbVGE0',
      max_quality: '1080p'
    })
  });
  assert.equal(ytRes.status, 201);
  const { server: ytCreated } = await ytRes.json();
  assert.equal(ytCreated.stream_url, 'MCb13lbVGE0');

  // Delete created server
  const delRes = await fetch(`${baseUrl}/api/admin/servers/${created.id}`, { method: 'DELETE' });
  assert.equal(delRes.status, 200);
});

test('Watchlist and Watch History persist cleanly in SQLite', async () => {
  const addWl = await fetch(`${baseUrl}/api/watchlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mal_id: 16498, title: 'Attack on Titan', title_ar: 'هجوم العمالقة', score: 8.55, year: 2013, episodes: 25 })
  });
  assert.equal(addWl.status, 200);
  const wlData = await addWl.json();
  assert.ok(wlData.items.some((w) => w.mal_id === 16498));

  const saveHist = await fetch(`${baseUrl}/api/history`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mal_id: 16498, episode_number: 3, title: 'هجوم العمالقة', progress_sec: 420, duration_sec: 1440 })
  });
  assert.equal(saveHist.status, 200);
  const histData = await saveHist.json();
  assert.equal(histData.items[0].episode_number, 3);

  const delWl = await fetch(`${baseUrl}/api/watchlist/16498`, { method: 'DELETE' });
  assert.equal(delWl.status, 200);
});

test('Serves static frontend index.html and styles.css', async () => {
  const htmlRes = await fetch(`${baseUrl}/`);
  assert.equal(htmlRes.status, 200);
  const html = await htmlRes.text();
  assert.ok(html.includes('OB ANIME'));

  const cssRes = await fetch(`${baseUrl}/styles.css`);
  assert.equal(cssRes.status, 200);
});

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const tmpMediaDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ob-anime-media-unit-'));
fs.writeFileSync(path.join(tmpMediaDir, 'sample.mp4'), Buffer.from('000000206674797069736f6d0000020069736f6d69736f32', 'hex'));
fs.writeFileSync(path.join(tmpMediaDir, 'master.m3u8'), '#EXTM3U\n#EXT-X-VERSION:3\n');
fs.writeFileSync(path.join(tmpMediaDir, 'manifest.mpd'), '<?xml version="1.0"?><MPD xmlns="urn:mpeg:dash:schema:mpd:2011"></MPD>');

process.env.DB_PATH = ':memory:';
process.env.MEDIA_DIR = tmpMediaDir;
process.env.UPSTREAM_TIMEOUT_MS = '300';

const { createAppServer } = require('../server/index');
const { closeDb } = require('../server/db');
const { srtToVtt } = require('../server/subtitles');
const { signStreamUrl, verifyStreamToken, isAllowedStreamUrl } = require('../server/streamingService');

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
  fs.rmSync(tmpMediaDir, { recursive: true, force: true });
});

test('GET /api/health reports multi-protocol engine with zero YouTube dependency', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.status, 'ok');
  assert.equal(body.youtubeDependency, false);
});

test('SRT to WebVTT conversion handles BOM, Arabic text, and timestamps', () => {
  const srt = '\uFEFF1\r\n00:00:01,250 --> 00:00:04,500\r\nمرحباً بكم في OB ANIME\r\n\r\n2\r\n00:00:05,000 --> 00:00:08,100\r\nالسطر الثاني\r\n';
  const vtt = srtToVtt(srt);
  assert.ok(vtt.startsWith('WEBVTT'));
  assert.ok(vtt.includes('00:00:01.250 --> 00:00:04.500'));
  assert.ok(vtt.includes('مرحباً بكم في OB ANIME'));
});

test('Signed stream URLs verify valid tokens and reject YouTube URLs', () => {
  assert.equal(isAllowedStreamUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ'), false);
  assert.equal(isAllowedStreamUrl('https://youtu.be/dQw4w9WgXcQ'), false);
  assert.equal(isAllowedStreamUrl('https://cdn.example.com/anime/ep1/master.m3u8'), true);
  assert.equal(isAllowedStreamUrl('/media/sample.mp4'), true);

  const signed = signStreamUrl('/media/sample.mp4', 300);
  const u = new URL(signed, 'http://localhost');
  assert.equal(verifyStreamToken(u.pathname, u.searchParams.get('ob_token'), u.searchParams.get('ob_exp')), true);
  assert.equal(verifyStreamToken(u.pathname, 'bad-token', u.searchParams.get('ob_exp')), false);
});

test('Self-hosted /media/* supports HTTP 206 Partial Content Range requests and signed tokens', async () => {
  const signed = signStreamUrl('/media/sample.mp4', 300);
  const res = await fetch(`${baseUrl}${signed}`, { headers: { Range: 'bytes=0-7' } });
  assert.equal(res.status, 206);
  assert.equal(res.headers.get('accept-ranges'), 'bytes');
  assert.ok((res.headers.get('content-range') || '').startsWith('bytes 0-7/'));
  const buf = await res.arrayBuffer();
  assert.equal(buf.byteLength, 8);

  const badRes = await fetch(`${baseUrl}/media/sample.mp4?ob_token=invalid&ob_exp=9999999999`);
  assert.equal(badRes.status, 403);
});

test('Admin Providers, Sources CRUD, Availability Test, Subtitles, and Playback API work end-to-end', async () => {
  // 1. Default seeded providers exist (no YouTube)
  const provRes = await (await fetch(`${baseUrl}/api/admin/providers`)).json();
  assert.ok(provRes.providers.length >= 4);
  assert.ok(!provRes.providers.some((p) => /youtube/i.test(p.name)));

  // 2. Reject YouTube URL when creating source
  const ytReject = await fetch(`${baseUrl}/api/admin/sources`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      anime_mal_id: 52991, season_number: 1, episode_number: 1,
      name: 'Invalid YT', stream_type: 'hls', stream_url: 'https://youtube.com/watch?v=12345678901'
    })
  });
  assert.equal(ytReject.status, 400);

  // 3. Create HLS, MP4, and DASH sources
  const createHls = await (await fetch(`${baseUrl}/api/admin/sources`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      anime_mal_id: 52991, season_number: 1, episode_number: 1,
      name: 'Server 1 — HLS', stream_type: 'hls', stream_url: '/media/master.m3u8',
      language: 'ar', mode: 'sub', max_quality: '1080p', priority: 1, is_default: true, requires_token: true
    })
  })).json();
  assert.equal(createHls.source.stream_type, 'hls');
  assert.equal(createHls.source.is_default, 1);

  const createMp4 = await (await fetch(`${baseUrl}/api/admin/sources`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      anime_mal_id: 52991, season_number: 1, episode_number: 1,
      name: 'Server 2 — MP4', stream_type: 'mp4', stream_url: '/media/sample.mp4',
      language: 'ar', mode: 'sub', max_quality: '720p', priority: 2
    })
  })).json();

  const createDash = await (await fetch(`${baseUrl}/api/admin/sources`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      anime_mal_id: 52991, season_number: 1, episode_number: 1,
      name: 'Server 3 — DASH', stream_type: 'dash', stream_url: '/media/manifest.mpd',
      language: 'en', mode: 'dub', max_quality: '1080p', priority: 3
    })
  })).json();

  // 4. Test real availability checker on HLS, MP4, DASH
  const hlsHealth = await (await fetch(`${baseUrl}/api/admin/sources/${createHls.source.id}/test`, { method: 'POST' })).json();
  assert.equal(hlsHealth.report.ok, true);
  assert.equal(hlsHealth.report.status, 'online');

  const dashHealth = await (await fetch(`${baseUrl}/api/admin/sources/${createDash.source.id}/test`, { method: 'POST' })).json();
  assert.equal(dashHealth.report.ok, true);

  // 5. Edit & Toggle source
  const edited = await (await fetch(`${baseUrl}/api/admin/sources/${createMp4.source.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ max_quality: '1080p', name: 'Server 2 — MP4 Upgraded' })
  })).json();
  assert.equal(edited.source.name, 'Server 2 — MP4 Upgraded');

  await fetch(`${baseUrl}/api/admin/sources/${createDash.source.id}/toggle`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ is_enabled: false })
  });

  // 6. Add SRT Arabic subtitle and verify automatic WebVTT serving
  const subCreate = await (await fetch(`${baseUrl}/api/admin/subtitles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      anime_mal_id: 52991, season_number: 1, episode_number: 1,
      language: 'ar', label: 'العربية', format: 'srt', is_default: true,
      content: '1\n00:00:00,500 --> 00:00:03,000\nترجمة عربية تلقائية\n'
    })
  })).json();
  const vttText = await (await fetch(`${baseUrl}/api/subtitles/${subCreate.subtitle.id}.vtt`)).text();
  assert.ok(vttText.startsWith('WEBVTT'));
  assert.ok(vttText.includes('00:00:00.500 --> 00:00:03.000'));

  // 7. Save watch progress and verify secure playback endpoint
  await fetch(`${baseUrl}/api/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ anime_mal_id: 52991, season_number: 1, episode_number: 1, title: 'Frieren', progress_sec: 125, duration_sec: 1440 })
  });

  const playback = await (await fetch(`${baseUrl}/api/episodes/52991/1/1/playback`)).json();
  assert.equal(playback.sources.length, 2); // DASH was disabled
  assert.equal(playback.sources[0].id, createHls.source.id);
  assert.ok(playback.sources[0].playback_url.includes('ob_token='));
  assert.equal(playback.subtitles.length, 1);
  assert.equal(playback.progress.progress_sec, 125);
});

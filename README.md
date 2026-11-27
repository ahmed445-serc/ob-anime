# OB ANIME — Multi-Protocol Anime Streaming Platform (Zero YouTube Dependency)

A full-stack anime streaming platform built on **Node.js 22 + SQLite** with a modular, provider-based multi-protocol streaming engine and an animated Ocean-Blue UI (`RTL / LTR` — Arabic / English / Japanese).

## Key Capabilities

1. **Multi-Protocol Streaming Engine (Zero YouTube Dependency):**
   - **HLS (`.m3u8`)** via `HLS.js` (with native Safari HLS fallback), Adaptive Bitrate (ABR) auto quality, and manual resolution switching.
   - **MPEG-DASH (`.mpd`)** via `dash.js` with ABR auto quality and manual bitrate/resolution selection.
   - **Direct MP4 & WebM** via native HTML5 `<video>` with **HTTP `206 Partial Content` Range Requests** for instant seeking and buffering.
   - **Signed URLs & Expiring Access Tokens** (HMAC-SHA256 `ob_token` + `ob_exp`) for authorized CDN and self-hosted delivery.
   - **Self-Hosted Nginx Streaming Config** included in `nginx/streaming.conf`.
2. **Custom Anime Video Player (`public/player.js`):**
   - Play/Pause, Seek & Buffered bar, `-10s / +10s`, Volume/Mute, Playback Speed (`0.5x–2x`), Quality selector, Subtitle selector (`CC`), **Skip Intro**, **Skip Outro**, Previous/Next Episode, **Auto-Play Next Episode** countdown, **Resume Playback**, Fullscreen, Picture-in-Picture, Theater Mode, Keyboard Shortcuts (`?`), and **Automatic Server Failover** on playback errors.
3. **Subtitles Engine (`server/subtitles.js`):**
   - Supports **SRT** and **WebVTT (`.vtt`)** in Arabic, English, Japanese, and more.
   - Automatically converts `.srt` files (remote or inline) to browser-ready **WebVTT** on `/api/subtitles/:id.vtt`.
4. **Admin Streaming Management Dashboard:**
   - Manage **Streaming Providers**, **Independent Episode Sources** (Add, Edit, Delete, Enable/Disable, Set Default, Priority, Live Availability & Latency Test), **Episode Intro/Outro Timestamps**, and **Subtitle Tracks**.
5. **Normalized SQLite Database (`server/db.js`):**
   - Tables: `anime`, `seasons`, `episodes`, `streaming_providers`, `streaming_sources`, `subtitle_tracks`, `watch_progress`, `playback_history`, `watchlist`, `api_cache`.

---

## Quick Start

```bash
npm start
```

Open `http://localhost:3000`.

### Run Automated Tests

```bash
npm test
```

### Self-Hosted Media Delivery

Place authorized transcoded media (`.m3u8`/`.ts`, `.mpd`/`.m4s`, `.mp4`, `.webm`) in `./media` (or behind Nginx using `nginx/streaming.conf`), then register the stream URL in **Streaming Admin → Sources**.

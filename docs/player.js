/**
 * OB ANIME — Modular Multi-Protocol Anime Video Player (Zero YouTube Dependency)
 *
 * Provider-based architecture supporting:
 * - HLS (.m3u8) via HLS.js (with native Safari fallback) + ABR & manual quality switching
 * - MPEG-DASH (.mpd) via dash.js + ABR & manual quality switching
 * - Direct Video (MP4 / WebM) via native HTML5 <video> with HTTP Range seeking
 * - WebVTT / backend-converted SRT multi-language subtitles
 * - Skip Intro / Skip Outro, Auto-Play Next Episode, Resume Playback,
 *   Error Handling & Automatic Server Failover, Keyboard Shortcuts, Fullscreen.
 */

(function (global) {
  'use strict';

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const total = Math.floor(sec);
    const hrs = Math.floor(total / 3600);
    const mins = Math.floor((total % 3600) / 60);
    const secs = total % 60;
    if (hrs > 0) {
      return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  // ==================== PLUGGABLE STREAMING PROTOCOL ADAPTERS ====================
  const AdapterRegistry = {};

  function registerAdapter(type, factory) {
    AdapterRegistry[type] = factory;
  }

  // 1. HLS Adapter (HLS.js + Native Safari HLS)
  registerAdapter('hls', (video, url, callbacks) => {
    let hls = null;
    if (global.Hls && global.Hls.isSupported()) {
      hls = new global.Hls({
        enableWorker: true,
        lowLatencyMode: false,
        backBufferLength: 60,
        maxBufferLength: 30
      });
      hls.loadSource(url);
      hls.attachMedia(video);

      hls.on(global.Hls.Events.MANIFEST_PARSED, (_, data) => {
        const levels = (data.levels || []).map((lvl, idx) => ({
          index: idx,
          label: lvl.height ? `${lvl.height}p` : `${Math.round((lvl.bitrate || 0) / 1000)}kbps`,
          height: lvl.height || 0,
          bitrate: lvl.bitrate || 0
        }));
        callbacks.onQualities(levels, -1);
        callbacks.onReady();
      });

      hls.on(global.Hls.Events.LEVEL_SWITCHED, (_, data) => {
        callbacks.onActiveQualityChange(hls.autoLevelEnabled ? -1 : data.level, data.level);
      });

      hls.on(global.Hls.Events.ERROR, (_, data) => {
        if (!data || !data.fatal) return;
        if (data.type === global.Hls.ErrorTypes.MEDIA_ERROR) {
          hls.recoverMediaError();
          return;
        }
        callbacks.onError(`HLS fatal error: ${data.details || data.type}`);
      });

      return {
        setQuality(levelIndex) {
          hls.currentLevel = levelIndex;
        },
        destroy() {
          hls.destroy();
          hls = null;
        }
      };
    }

    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = url;
      callbacks.onQualities([], -1);
      callbacks.onReady();
      return {
        setQuality() {},
        destroy() {
          video.removeAttribute('src');
          video.load();
        }
      };
    }

    callbacks.onError('HLS playback is not supported in this browser');
    return { setQuality() {}, destroy() {} };
  });

  // 2. MPEG-DASH Adapter (dash.js)
  registerAdapter('dash', (video, url, callbacks) => {
    if (!global.dashjs || typeof global.dashjs.MediaPlayer !== 'function') {
      callbacks.onError('MPEG-DASH engine (dash.js) failed to load');
      return { setQuality() {}, destroy() {} };
    }

    const player = global.dashjs.MediaPlayer().create();
    player.updateSettings({
      debug: { logLevel: 0 },
      streaming: {
        abr: { autoSwitchBitrate: { video: true } },
        buffer: { fastSwitchEnabled: true }
      }
    });

    player.on(global.dashjs.MediaPlayer.events.STREAM_INITIALIZED, () => {
      const bitrates = player.getBitrateInfoListFor('video') || [];
      const levels = bitrates.map((b, idx) => ({
        index: idx,
        label: b.height ? `${b.height}p` : `${Math.round((b.bitrate || 0) / 1000)}kbps`,
        height: b.height || 0,
        bitrate: b.bitrate || 0
      }));
      callbacks.onQualities(levels, -1);
      callbacks.onReady();
    });

    player.on(global.dashjs.MediaPlayer.events.ERROR, (e) => {
      const msg = e?.error?.message || e?.event?.message || 'MPEG-DASH playback failed';
      callbacks.onError(`DASH error: ${msg}`);
    });

    player.initialize(video, url, false);

    return {
      setQuality(levelIndex) {
        if (levelIndex === -1) {
          player.updateSettings({ streaming: { abr: { autoSwitchBitrate: { video: true } } } });
        } else {
          player.updateSettings({ streaming: { abr: { autoSwitchBitrate: { video: false } } } });
          player.setQualityFor('video', levelIndex, true);
        }
      },
      destroy() {
        try {
          player.reset();
        } catch { /* ignore */ }
      }
    };
  });

  // 3. Direct HTML5 Video Adapter (MP4 / WebM with HTTP Range support)
  function directAdapter(video, url, callbacks) {
    video.src = url;
    video.load();
    callbacks.onQualities([], -1);
    callbacks.onReady();
    return {
      setQuality() {},
      destroy() {
        video.pause();
        video.removeAttribute('src');
        video.load();
      }
    };
  }
  registerAdapter('mp4', directAdapter);
  registerAdapter('webm', directAdapter);

  // ==================== MAIN PLAYER CLASS ====================
  class OBAnimePlayer {
    constructor(containerEl, options = {}) {
      this.container = containerEl;
      this.options = options;
      this.adapter = null;
      this.sources = [];
      this.activeIndex = 0;
      this.failedSourceIds = new Set();
      this.subtitles = [];
      this.episodeMeta = null;
      this.resumeSeconds = 0;
      this.hasResumed = false;
      this.qualities = [];
      this.selectedQuality = -1;
      this.autoPlayNext = options.autoPlayNext !== false;
      this.autoNextTimer = null;
      this.failoverTimer = null;
      this.hideControlsTimer = null;
      this.lastProgressEmit = 0;

      this._buildDom();
      this._bindEvents();
    }

    _buildDom() {
      this.container.innerHTML = `
        <div class="obp-shell" tabindex="0">
          <video class="obp-video" playsinline preload="metadata" crossorigin="anonymous"></video>

          <!-- Top HUD -->
          <div class="obp-top-hud">
            <div class="obp-top-info">
              <span class="obp-status-dot"></span>
              <span class="obp-source-label"></span>
            </div>
            <div class="obp-top-badges">
              <span class="obp-proto-badge mono"></span>
              <span class="obp-quality-badge mono"></span>
              <button type="button" class="obp-mini-btn obp-shortcuts-btn" title="اختصارات لوحة المفاتيح (?)">?</button>
            </div>
          </div>

          <!-- Center Loading Spinner -->
          <div class="obp-loader hidden">
            <div class="blue-spinner"></div>
            <span class="obp-loader-text">جاري تحميل البث...</span>
          </div>

          <!-- Center Play Button -->
          <button type="button" class="obp-center-play" aria-label="Play">
            <svg viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z"/></svg>
          </button>

          <!-- Skip Intro / Skip Outro Floating Actions -->
          <button type="button" class="obp-skip-btn obp-skip-intro hidden">تخطي الشارة ⏭</button>
          <button type="button" class="obp-skip-btn obp-skip-outro hidden">الحلقة التالية ⏭</button>

          <!-- Auto-Play Next Episode Countdown Overlay -->
          <div class="obp-autonext hidden">
            <p class="obp-autonext-title">جاري الانتقال للحلقة التالية خلال <span class="obp-autonext-sec mono">5</span> ثوانٍ...</p>
            <div class="obp-autonext-actions">
              <button type="button" class="btn btn-primary btn-sm obp-autonext-now">تشغيل الآن</button>
              <button type="button" class="btn btn-ghost-light btn-sm obp-autonext-cancel">إلغاء</button>
            </div>
          </div>

          <!-- Error / Auto-Failover Overlay -->
          <div class="obp-error hidden">
            <div class="obp-error-box">
              <p class="obp-error-title">تعذّر تشغيل هذا السيرفر</p>
              <p class="obp-error-msg"></p>
              <div class="obp-error-actions">
                <button type="button" class="btn btn-primary btn-sm obp-retry-btn">إعادة المحاولة</button>
                <button type="button" class="btn btn-ghost-light btn-sm obp-next-srv-btn hidden">التبديل للسيرفر التالي</button>
              </div>
            </div>
          </div>

          <!-- Empty (No Sources Configured) Overlay -->
          <div class="obp-empty hidden">
            <div class="obp-error-box">
              <p class="obp-error-title obp-empty-title">لم يتم إضافة مصادر بث لهذه الحلقة بعد</p>
              <p class="obp-error-msg obp-empty-msg">أضف رابط بث مباشر (HLS .m3u8 أو MP4 أو WebM أو MPEG-DASH .mpd) من لوحة إدارة السيرفرات لتشغيل الحلقة مباشرة داخل الموقع.</p>
              <div class="obp-error-actions">
                <button type="button" class="btn btn-primary btn-sm obp-open-admin-btn">+ إضافة مصدر بث لهذه الحلقة</button>
              </div>
            </div>
          </div>

          <!-- Keyboard Shortcuts Popover -->
          <div class="obp-shortcuts-pop hidden">
            <div class="obp-shortcuts-head">
              <strong>اختصارات المشغل</strong>
              <button type="button" class="obp-mini-btn obp-shortcuts-close">✕</button>
            </div>
            <div class="obp-shortcuts-grid mono">
              <span>Space / K</span><span>تشغيل / إيقاف</span>
              <span>← / →</span><span>ترجيع / تقديم 10ث</span>
              <span>↑ / ↓</span><span>رفع / خفض الصوت</span>
              <span>M</span><span>كتم الصوت</span>
              <span>F</span><span>ملء الشاشة</span>
              <span>C</span><span>تشغيل / إيقاف الترجمة</span>
              <span>N / P</span><span>الحلقة التالية / السابقة</span>
            </div>
          </div>

          <!-- Bottom Controls Bar -->
          <div class="obp-controls" dir="ltr">
            <div class="obp-timeline-wrap">
              <div class="obp-buffer-bar"></div>
              <div class="obp-progress-bar"></div>
              <input type="range" class="obp-seek" min="0" max="100" step="0.1" value="0" aria-label="Seek timeline" />
            </div>

            <div class="obp-bar-row">
              <div class="obp-bar-left">
                <button type="button" class="obp-ctrl-btn obp-play-btn" aria-label="Play or Pause">
                  <svg class="obp-ico-play" viewBox="0 0 24 24"><path d="M8 5.14v14l11-7-11-7z"/></svg>
                  <svg class="obp-ico-pause hidden" viewBox="0 0 24 24"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
                </button>
                <button type="button" class="obp-ctrl-btn obp-prev-ep-btn" title="Previous Episode">
                  <svg viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/></svg>
                </button>
                <button type="button" class="obp-ctrl-btn obp-next-ep-btn" title="Next Episode">
                  <svg viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
                </button>
                <button type="button" class="obp-text-btn obp-rew-btn" title="-10s">-10s</button>
                <button type="button" class="obp-text-btn obp-fwd-btn" title="+10s">+10s</button>

                <div class="obp-vol-wrap">
                  <button type="button" class="obp-ctrl-btn obp-mute-btn" aria-label="Mute">
                    <svg class="obp-ico-vol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                      <path d="M15.5 8.5a5 5 0 010 7" stroke-linecap="round"></path>
                    </svg>
                    <svg class="obp-ico-muted hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                      <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                      <path d="M22 9l-6 6M16 9l6 6" stroke-linecap="round"></path>
                    </svg>
                  </button>
                  <input type="range" class="obp-vol-range" min="0" max="1" step="0.05" value="0.9" aria-label="Volume" />
                </div>

                <span class="obp-time mono">
                  <span class="obp-time-cur">00:00</span> / <span class="obp-time-dur">00:00</span>
                </span>
              </div>

              <div class="obp-bar-right">
                <label class="obp-auto-toggle" title="Auto-play next episode">
                  <input type="checkbox" class="obp-autoplay-chk" checked />
                  <span>Auto</span>
                </label>

                <select class="obp-select obp-sub-select" aria-label="Subtitles" title="Subtitles">
                  <option value="-1">CC: Off</option>
                </select>

                <select class="obp-select obp-quality-select" aria-label="Quality" title="Quality">
                  <option value="-1">Auto</option>
                </select>

                <select class="obp-select obp-speed-select" aria-label="Playback Speed" title="Speed">
                  <option value="0.5">0.5x</option>
                  <option value="0.75">0.75x</option>
                  <option value="1" selected>1x</option>
                  <option value="1.25">1.25x</option>
                  <option value="1.5">1.5x</option>
                  <option value="2">2x</option>
                </select>

                <button type="button" class="obp-ctrl-btn obp-pip-btn" title="Picture-in-Picture">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                    <rect x="12" y="11" width="7" height="5" rx="1" fill="currentColor"></rect>
                  </svg>
                </button>

                <button type="button" class="obp-ctrl-btn obp-fs-btn" aria-label="Fullscreen" title="Fullscreen (F)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M8 3H5a2 2 0 00-2 2v3m18 0V5a2 2 0 00-2-2h-3m0 18h3a2 2 0 002-2v-3M3 16v3a2 2 0 002 2h3" stroke-linecap="round"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      const q = (sel) => this.container.querySelector(sel);
      this.el = {
        shell: q('.obp-shell'),
        video: q('.obp-video'),
        sourceLabel: q('.obp-source-label'),
        protoBadge: q('.obp-proto-badge'),
        qualityBadge: q('.obp-quality-badge'),
        loader: q('.obp-loader'),
        loaderText: q('.obp-loader-text'),
        centerPlay: q('.obp-center-play'),
        skipIntro: q('.obp-skip-intro'),
        skipOutro: q('.obp-skip-outro'),
        autoNext: q('.obp-autonext'),
        autoNextSec: q('.obp-autonext-sec'),
        autoNextNow: q('.obp-autonext-now'),
        autoNextCancel: q('.obp-autonext-cancel'),
        errorBox: q('.obp-error'),
        errorMsg: q('.obp-error-msg'),
        retryBtn: q('.obp-retry-btn'),
        nextSrvBtn: q('.obp-next-srv-btn'),
        emptyBox: q('.obp-empty'),
        openAdminBtn: q('.obp-open-admin-btn'),
        shortcutsBtn: q('.obp-shortcuts-btn'),
        shortcutsPop: q('.obp-shortcuts-pop'),
        shortcutsClose: q('.obp-shortcuts-close'),
        seek: q('.obp-seek'),
        bufferBar: q('.obp-buffer-bar'),
        progressBar: q('.obp-progress-bar'),
        playBtn: q('.obp-play-btn'),
        icoPlay: q('.obp-ico-play'),
        icoPause: q('.obp-ico-pause'),
        prevEpBtn: q('.obp-prev-ep-btn'),
        nextEpBtn: q('.obp-next-ep-btn'),
        rewBtn: q('.obp-rew-btn'),
        fwdBtn: q('.obp-fwd-btn'),
        muteBtn: q('.obp-mute-btn'),
        icoVol: q('.obp-ico-vol'),
        icoMuted: q('.obp-ico-muted'),
        volRange: q('.obp-vol-range'),
        timeCur: q('.obp-time-cur'),
        timeDur: q('.obp-time-dur'),
        autoPlayChk: q('.obp-autoplay-chk'),
        subSelect: q('.obp-sub-select'),
        qualitySelect: q('.obp-quality-select'),
        speedSelect: q('.obp-speed-select'),
        pipBtn: q('.obp-pip-btn'),
        fsBtn: q('.obp-fs-btn')
      };
    }

    _bindEvents() {
      const v = this.el.video;

      const togglePlay = () => {
        if (v.paused || v.ended) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      };

      this.el.playBtn.addEventListener('click', togglePlay);
      this.el.centerPlay.addEventListener('click', togglePlay);
      v.addEventListener('click', togglePlay);

      this.el.rewBtn.addEventListener('click', () => { v.currentTime = Math.max(0, v.currentTime - 10); });
      this.el.fwdBtn.addEventListener('click', () => { v.currentTime = Math.min(v.duration || 0, v.currentTime + 10); });
      this.el.prevEpBtn.addEventListener('click', () => this.options.onPrevEpisode?.());
      this.el.nextEpBtn.addEventListener('click', () => this.options.onNextEpisode?.());
      this.el.openAdminBtn.addEventListener('click', () => this.options.onOpenAdmin?.());

      this.el.skipIntro.addEventListener('click', () => {
        if (this.episodeMeta) {
          v.currentTime = Number(this.episodeMeta.intro_end_sec || 90);
          this.el.skipIntro.classList.add('hidden');
        }
      });

      this.el.skipOutro.addEventListener('click', () => {
        this.options.onNextEpisode?.();
      });

      this.el.autoPlayChk.addEventListener('change', (e) => {
        this.autoPlayNext = e.target.checked;
      });
      this.el.autoNextNow.addEventListener('click', () => {
        this._clearAutoNext();
        this.options.onNextEpisode?.();
      });
      this.el.autoNextCancel.addEventListener('click', () => this._clearAutoNext());

      this.el.muteBtn.addEventListener('click', () => {
        v.muted = !v.muted;
        this._syncVolumeUi();
      });
      this.el.volRange.addEventListener('input', (e) => {
        v.volume = Number(e.target.value);
        v.muted = v.volume === 0;
        this._syncVolumeUi();
      });

      this.el.seek.addEventListener('input', (e) => {
        if (Number.isFinite(v.duration) && v.duration > 0) {
          v.currentTime = (Number(e.target.value) / 100) * v.duration;
        }
      });

      this.el.speedSelect.addEventListener('change', (e) => {
        v.playbackRate = Number(e.target.value);
      });

      this.el.qualitySelect.addEventListener('change', (e) => {
        const idx = Number(e.target.value);
        this.selectedQuality = idx;
        this.adapter?.setQuality(idx);
        const match = this.qualities.find((q) => q.index === idx);
        this.el.qualityBadge.textContent = match ? match.label : 'Auto';
      });

      this.el.subSelect.addEventListener('change', (e) => {
        this.selectSubtitleTrack(Number(e.target.value));
      });

      this.el.pipBtn.addEventListener('click', () => {
        if (document.pictureInPictureElement) {
          document.exitPictureInPicture().catch(() => {});
        } else if (v.requestPictureInPicture) {
          v.requestPictureInPicture().catch(() => {});
        }
      });

      this.el.fsBtn.addEventListener('click', () => this.toggleFullscreen());

      this.el.retryBtn.addEventListener('click', () => {
        this._clearFailover();
        this.playSourceByIndex(this.activeIndex, { autoPlay: true });
      });

      this.el.nextSrvBtn.addEventListener('click', () => {
        this._clearFailover();
        this.switchToNextAvailableSource();
      });

      this.el.shortcutsBtn.addEventListener('click', () => {
        this.el.shortcutsPop.classList.toggle('hidden');
      });
      this.el.shortcutsClose.addEventListener('click', () => {
        this.el.shortcutsPop.classList.add('hidden');
      });

      // Video lifecycle events
      const applyResumeIfNeeded = () => {
        if (
          !this.hasResumed &&
          this.resumeSeconds > 2 &&
          Number.isFinite(v.duration) &&
          v.duration > 5 &&
          this.resumeSeconds < v.duration * 0.94
        ) {
          this.hasResumed = true;
          v.currentTime = this.resumeSeconds;
          this.options.onResume?.(this.resumeSeconds);
        }
      };

      v.addEventListener('loadstart', () => this._setLoading(true));
      v.addEventListener('waiting', () => this._setLoading(true));
      v.addEventListener('canplay', () => {
        this._setLoading(false);
        applyResumeIfNeeded();
      });
      v.addEventListener('playing', () => {
        this._setLoading(false);
        this.el.errorBox.classList.add('hidden');
        this.el.shell.classList.add('is-playing');
        this._syncPlayIcons();
      });
      v.addEventListener('pause', () => {
        this.el.shell.classList.remove('is-playing');
        this._syncPlayIcons();
        if (Number.isFinite(v.duration) && v.currentTime > 1) {
          this.options.onProgress?.(v.currentTime, v.duration);
        }
      });

      v.addEventListener('loadedmetadata', () => {
        this.el.timeDur.textContent = formatTime(v.duration);
        applyResumeIfNeeded();
      });

      v.addEventListener('timeupdate', () => {
        if (!Number.isFinite(v.duration) || v.duration <= 0) return;
        const pct = (v.currentTime / v.duration) * 100;
        this.el.seek.value = pct.toFixed(2);
        this.el.progressBar.style.width = `${pct}%`;
        this.el.timeCur.textContent = formatTime(v.currentTime);
        this.el.timeDur.textContent = formatTime(v.duration);

        // Skip intro / Skip outro visibility
        if (this.episodeMeta) {
          const inIntro =
            v.currentTime >= Number(this.episodeMeta.intro_start_sec ?? 5) &&
            v.currentTime < Number(this.episodeMeta.intro_end_sec ?? 90) &&
            Number(this.episodeMeta.intro_end_sec) < v.duration;
          this.el.skipIntro.classList.toggle('hidden', !inIntro);

          const outroStart = Number(this.episodeMeta.outro_start_sec ?? 1320);
          const inOutro =
            this.options.hasNextEpisode?.() &&
            outroStart > 0 &&
            outroStart < v.duration &&
            v.currentTime >= outroStart;
          this.el.skipOutro.classList.toggle('hidden', !inOutro);
        }

        // Throttled progress persistence
        const now = Date.now();
        if (now - this.lastProgressEmit >= 3000 && v.currentTime > 1) {
          this.lastProgressEmit = now;
          this.options.onProgress?.(v.currentTime, v.duration);
        }
      });

      v.addEventListener('progress', () => {
        if (v.buffered.length > 0 && Number.isFinite(v.duration) && v.duration > 0) {
          const end = v.buffered.end(v.buffered.length - 1);
          this.el.bufferBar.style.width = `${Math.min(100, (end / v.duration) * 100)}%`;
        }
      });

      v.addEventListener('ended', () => {
        this.options.onProgress?.(v.duration || 0, v.duration || 0);
        if (this.autoPlayNext && this.options.hasNextEpisode?.()) {
          this._startAutoNextCountdown();
        }
      });

      v.addEventListener('error', () => {
        const mediaErr = v.error;
        if (!this.sources[this.activeIndex]) return;
        const msg = mediaErr ? `Media error code ${mediaErr.code}` : 'Stream failed to load';
        this._handleSourceError(msg);
      });

      // Idle cursor / controls fade
      const wakeControls = () => {
        this.el.shell.classList.add('controls-awake');
        clearTimeout(this.hideControlsTimer);
        this.hideControlsTimer = setTimeout(() => {
          this.el.shell.classList.remove('controls-awake');
        }, 2600);
      };
      this.el.shell.addEventListener('mousemove', wakeControls);
      this.el.shell.addEventListener('touchstart', wakeControls, { passive: true });

      // Keyboard shortcuts
      this._onKeyDown = (e) => {
        if (!this.container.offsetParent) return;
        if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target?.tagName)) return;
        if (e.code === 'Space' || e.key === 'k' || e.key === 'K') { e.preventDefault(); togglePlay(); }
        else if (e.code === 'ArrowRight' || e.key === 'l' || e.key === 'L') { e.preventDefault(); v.currentTime = Math.min(v.duration || 0, v.currentTime + 10); }
        else if (e.code === 'ArrowLeft' || e.key === 'j' || e.key === 'J') { e.preventDefault(); v.currentTime = Math.max(0, v.currentTime - 10); }
        else if (e.code === 'ArrowUp') { e.preventDefault(); v.volume = Math.min(1, v.volume + 0.1); v.muted = false; this.el.volRange.value = v.volume; this._syncVolumeUi(); }
        else if (e.code === 'ArrowDown') { e.preventDefault(); v.volume = Math.max(0, v.volume - 0.1); this.el.volRange.value = v.volume; this._syncVolumeUi(); }
        else if (e.key === 'm' || e.key === 'M') { v.muted = !v.muted; this._syncVolumeUi(); }
        else if (e.key === 'f' || e.key === 'F') { this.toggleFullscreen(); }
        else if (e.key === 'c' || e.key === 'C') { this._cycleSubtitle(); }
        else if (e.key === 'n' || e.key === 'N') { this.options.onNextEpisode?.(); }
        else if (e.key === 'p' || e.key === 'P') { this.options.onPrevEpisode?.(); }
        else if (e.key === '?') { this.el.shortcutsPop.classList.toggle('hidden'); }
      };
      document.addEventListener('keydown', this._onKeyDown);
    }

    _syncPlayIcons() {
      const paused = this.el.video.paused || this.el.video.ended;
      this.el.icoPlay.classList.toggle('hidden', !paused);
      this.el.icoPause.classList.toggle('hidden', paused);
      this.el.centerPlay.classList.toggle('hidden', !paused || !this.el.errorBox.classList.contains('hidden') || !this.el.emptyBox.classList.contains('hidden'));
    }

    _syncVolumeUi() {
      const muted = this.el.video.muted || this.el.video.volume === 0;
      this.el.icoVol.classList.toggle('hidden', muted);
      this.el.icoMuted.classList.toggle('hidden', !muted);
    }

    _setLoading(isLoading, text = 'جاري تحميل البث...') {
      this.el.loaderText.textContent = text;
      this.el.loader.classList.toggle('hidden', !isLoading);
    }

    _clearAutoNext() {
      if (this.autoNextTimer) {
        clearInterval(this.autoNextTimer);
        this.autoNextTimer = null;
      }
      this.el.autoNext.classList.add('hidden');
    }

    _startAutoNextCountdown() {
      this._clearAutoNext();
      let left = 5;
      this.el.autoNextSec.textContent = String(left);
      this.el.autoNext.classList.remove('hidden');
      this.autoNextTimer = setInterval(() => {
        left -= 1;
        if (left <= 0) {
          this._clearAutoNext();
          this.options.onNextEpisode?.();
        } else {
          this.el.autoNextSec.textContent = String(left);
        }
      }, 1000);
    }

    _clearFailover() {
      if (this.failoverTimer) {
        clearTimeout(this.failoverTimer);
        this.failoverTimer = null;
      }
    }

    toggleFullscreen() {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else if (this.el.shell.requestFullscreen) {
        this.el.shell.requestFullscreen().catch(() => {});
      } else if (this.el.video.webkitEnterFullscreen) {
        this.el.video.webkitEnterFullscreen();
      }
    }

    loadEpisode({ episode, sources, subtitles, progressSec = 0, autoPlay = false }) {
      this._destroyAdapter();
      this._clearAutoNext();
      this._clearFailover();

      this.episodeMeta = episode || null;
      this.sources = Array.isArray(sources) ? sources : [];
      this.subtitles = Array.isArray(subtitles) ? subtitles : [];
      this.failedSourceIds.clear();
      this.resumeSeconds = Number(progressSec || 0);
      this.hasResumed = false;
      this.el.skipIntro.classList.add('hidden');
      this.el.skipOutro.classList.add('hidden');
      this.el.errorBox.classList.add('hidden');

      this._mountSubtitleTracks();

      if (this.sources.length === 0) {
        this._setLoading(false);
        this.el.emptyBox.classList.remove('hidden');
        this.el.centerPlay.classList.add('hidden');
        this.el.sourceLabel.textContent = 'No Active Source';
        this.el.protoBadge.textContent = '—';
        this.el.qualityBadge.textContent = '—';
        return;
      }

      this.el.emptyBox.classList.add('hidden');
      this.playSourceByIndex(0, { autoPlay });
    }

    _mountSubtitleTracks() {
      const v = this.el.video;
      Array.from(v.querySelectorAll('track')).forEach((tr) => tr.remove());

      const sel = this.el.subSelect;
      sel.innerHTML = '<option value="-1">CC: Off</option>';

      let defaultIdx = -1;
      this.subtitles.forEach((sub, idx) => {
        const track = document.createElement('track');
        track.kind = 'subtitles';
        track.label = sub.label || sub.language;
        track.srclang = sub.language || 'ar';
        track.src = sub.vtt_url;
        if (sub.is_default && defaultIdx === -1) {
          track.default = true;
          defaultIdx = idx;
        }
        v.appendChild(track);

        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = `CC: ${sub.label || sub.language}`;
        sel.appendChild(opt);
      });

      sel.value = String(defaultIdx);
      setTimeout(() => this.selectSubtitleTrack(defaultIdx), 50);
    }

    selectSubtitleTrack(index) {
      const tracks = this.el.video.textTracks;
      for (let i = 0; i < tracks.length; i++) {
        tracks[i].mode = i === index ? 'showing' : 'disabled';
      }
      this.el.subSelect.value = String(index);
      this.options.onSubtitleChange?.(index >= 0 ? this.subtitles[index] : null);
    }

    _cycleSubtitle() {
      if (this.subtitles.length === 0) return;
      const cur = Number(this.el.subSelect.value);
      const next = cur + 1 >= this.subtitles.length ? -1 : cur + 1;
      this.selectSubtitleTrack(next);
    }

    _renderQualityOptions(levels, activeIdx) {
      this.qualities = levels;
      const sel = this.el.qualitySelect;
      sel.innerHTML = '<option value="-1">Auto</option>';
      levels.forEach((lvl) => {
        const opt = document.createElement('option');
        opt.value = String(lvl.index);
        opt.textContent = lvl.label;
        sel.appendChild(opt);
      });
      sel.value = String(activeIdx);
      const activeSrc = this.sources[this.activeIndex];
      this.el.qualityBadge.textContent = levels.length > 0 ? 'Auto' : (activeSrc?.max_quality || 'HD');
    }

    playSourceByIndex(index, { autoPlay = true, preserveTime = false } = {}) {
      const src = this.sources[index];
      if (!src) return;

      const prevTime = preserveTime ? this.el.video.currentTime : 0;
      this._destroyAdapter();
      this._clearFailover();
      this.activeIndex = index;

      this.el.errorBox.classList.add('hidden');
      this.el.emptyBox.classList.add('hidden');
      this.el.sourceLabel.textContent = `${src.name} (${src.provider_name || src.stream_type.toUpperCase()})`;
      this.el.protoBadge.textContent = src.stream_type.toUpperCase();
      this.el.qualityBadge.textContent = src.max_quality || 'HD';
      this._setLoading(true, `جاري الاتصال بـ ${src.name}...`);

      this.options.onSourceChange?.(src, index);

      const factory = AdapterRegistry[src.stream_type];
      if (!factory) {
        this._handleSourceError(`Unsupported stream protocol: ${src.stream_type}`);
        return;
      }

      this.adapter = factory(this.el.video, src.playback_url, {
        onQualities: (levels, activeIdx) => this._renderQualityOptions(levels, activeIdx),
        onActiveQualityChange: (selIdx, actualIdx) => {
          const actual = this.qualities.find((q) => q.index === actualIdx);
          this.el.qualityBadge.textContent = selIdx === -1 && actual ? `Auto (${actual.label})` : (actual?.label || 'Auto');
        },
        onReady: () => {
          this._setLoading(false);
          if (preserveTime && prevTime > 1) {
            this.el.video.currentTime = prevTime;
          }
          if (autoPlay) {
            this.el.video.play().catch(() => {});
          }
          this._syncPlayIcons();
        },
        onError: (msg) => this._handleSourceError(msg)
      });
    }

    _handleSourceError(reason) {
      const src = this.sources[this.activeIndex];
      if (src) this.failedSourceIds.add(src.id);
      this._setLoading(false);

      const nextIdx = this.sources.findIndex((s) => !this.failedSourceIds.has(s.id));
      const hasFallback = nextIdx !== -1;

      this.el.errorMsg.textContent = hasFallback
        ? `${reason} — جاري التبديل تلقائياً إلى السيرفر التالي (${this.sources[nextIdx].name})...`
        : `${reason} — يرجى تجربة سيرفر آخر أو التحقق من المصدر في لوحة الإدارة.`;

      this.el.nextSrvBtn.classList.toggle('hidden', !hasFallback);
      this.el.errorBox.classList.remove('hidden');
      this.el.centerPlay.classList.add('hidden');
      this.options.onSourceError?.(src, reason, hasFallback);

      if (hasFallback) {
        this._clearFailover();
        this.failoverTimer = setTimeout(() => {
          this.playSourceByIndex(nextIdx, { autoPlay: true, preserveTime: true });
        }, 1400);
      }
    }

    switchToNextAvailableSource() {
      const nextIdx = this.sources.findIndex((s, i) => i !== this.activeIndex && !this.failedSourceIds.has(s.id));
      if (nextIdx !== -1) {
        this.playSourceByIndex(nextIdx, { autoPlay: true, preserveTime: true });
      }
    }

    _destroyAdapter() {
      if (this.adapter) {
        try {
          this.adapter.destroy();
        } catch { /* ignore */ }
        this.adapter = null;
      }
    }

    stop() {
      this._clearAutoNext();
      this._clearFailover();
      this._destroyAdapter();
      this.el.video.pause();
      this.el.video.removeAttribute('src');
      this.el.video.load();
    }

    destroy() {
      this.stop();
      document.removeEventListener('keydown', this._onKeyDown);
    }
  }

  OBAnimePlayer.registerAdapter = registerAdapter;
  global.OBAnimePlayer = OBAnimePlayer;
})(window);

/**
 * Subtitle conversion and delivery module.
 * Supports SRT and WebVTT (.vtt), including Arabic RTL, English, Japanese, etc.
 * Automatically converts SRT tracks into browser-ready WebVTT on the backend.
 */

function stripBom(str) {
  return String(str || '').replace(/^\uFEFF/, '');
}

/**
 * Converts SubRip (.srt) text to spec-compliant WebVTT (.vtt).
 */
function srtToVtt(srtText) {
  const clean = stripBom(srtText).replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!clean) return 'WEBVTT\n\n';
  if (/^WEBVTT\b/i.test(clean)) return `${clean}\n`;

  const blocks = clean.split(/\n{2,}/);
  const vttBlocks = ['WEBVTT'];

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trimEnd()).filter((l) => l.length > 0);
    if (lines.length === 0) continue;

    // Skip numeric cue index line if present before timestamp line
    let startIdx = 0;
    if (/^\d+$/.test(lines[0].trim()) && lines.length > 1 && lines[1].includes('-->')) {
      startIdx = 1;
    }

    const timingLine = lines[startIdx];
    if (!timingLine || !timingLine.includes('-->')) continue;

    // Convert SRT comma milliseconds (00:00:01,500) to WebVTT dot (00:00:01.500)
    const vttTiming = timingLine.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
    const cueLines = lines.slice(startIdx + 1);
    if (cueLines.length === 0) continue;

    vttBlocks.push(`${vttTiming}\n${cueLines.join('\n')}`);
  }

  return `${vttBlocks.join('\n\n')}\n`;
}

function ensureWebVtt(rawText, format = 'vtt') {
  const text = stripBom(rawText).replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!text) return 'WEBVTT\n\n';
  if (format === 'srt' || (!/^WEBVTT\b/i.test(text) && /\d{2}:\d{2}:\d{2},\d{3}\s*-->/.test(text))) {
    return srtToVtt(text);
  }
  if (!/^WEBVTT\b/i.test(text)) {
    return `WEBVTT\n\n${text}\n`;
  }
  return `${text}\n`;
}

async function resolveTrackToWebVtt(track) {
  if (!track) return null;

  if (track.content && track.content.trim().length > 0) {
    return ensureWebVtt(track.content, track.format);
  }

  if (track.source_url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const res = await fetch(track.source_url, {
        signal: controller.signal,
        headers: { 'User-Agent': 'OB-ANIME-Subtitles/1.0' }
      });
      if (!res.ok) throw new Error(`Subtitle fetch HTTP ${res.status}`);
      const raw = await res.text();
      const inferredFormat = track.format === 'srt' || /\.srt(\?|$)/i.test(track.source_url) ? 'srt' : 'vtt';
      return ensureWebVtt(raw, inferredFormat);
    } finally {
      clearTimeout(timer);
    }
  }

  return 'WEBVTT\n\n';
}

module.exports = {
  srtToVtt,
  ensureWebVtt,
  resolveTrackToWebVtt
};

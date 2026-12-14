/* ==========================================================================
   Audio Editing Player & Canvas 2D Bar Visualizer (05-audio.png)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const allTracks = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.audioTracks) || [];
  const { escapeHtml, buildMetaHtml, formatTime, renderAuthorFilter } = window.SuperNature;

  const filterBar = document.getElementById("audioAuthorFilter");
  const listEl = document.getElementById("audioTrackList");
  const canvas = document.getElementById("audioVisualizerCanvas");
  const ctx = canvas.getContext("2d");

  const audioEl = new Audio();
  audioEl.preload = "metadata";

  let visibleTracks = allTracks;
  let activeTrack = null;
  let audioCtx = null;
  let analyser = null;
  let dataArray = null;
  let sourceNode = null;

  const BAR_COUNT = 38;
  const idleProfile = Array.from({ length: BAR_COUNT }, (_, i) => {
    const wave = Math.abs(Math.sin(i * 0.42)) * 0.58 + Math.abs(Math.cos(i * 0.19)) * 0.28 + 0.12;
    return Math.min(0.95, wave);
  });
  let smoothed = [...idleProfile];

  function renderTracks(list) {
    visibleTracks = list;
    listEl.innerHTML = visibleTracks
      .map(
        (t, idx) => `
        <article class="track-card${activeTrack && activeTrack.id === t.id ? " is-playing" : ""}" data-track-card="${idx}" data-track-id="${escapeHtml(t.id)}">
          <div class="track-row">
            <button
              type="button"
              class="track-play-btn"
              data-play-track="${idx}"
              aria-label="Play ${escapeHtml(t.title)}"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 20 12 7 20 7 4"></polygon>
              </svg>
            </button>
            <div class="track-main">
              <div class="track-top">
                <h3 class="track-title">${escapeHtml(t.title)}</h3>
                <span class="track-meta-right" data-track-time="${escapeHtml(t.id)}">${escapeHtml(t.author)} · ${escapeHtml(t.duration)}</span>
              </div>
              <input
                type="range"
                class="track-progress"
                data-track-seek="${idx}"
                data-track-seek-id="${escapeHtml(t.id)}"
                min="0"
                max="100"
                step="0.1"
                value="0"
                aria-label="Seek ${escapeHtml(t.title)}"
              >
              <button
                type="button"
                class="track-details-toggle"
                data-toggle-details="${idx}"
                aria-expanded="false"
              >
                <span aria-hidden="true">▶</span> Description and credits
              </button>
            </div>
          </div>
          <div class="track-details-panel" id="trackDetails-${idx}">
            ${buildMetaHtml(t)}
          </div>
        </article>
      `
      )
      .join("");
    updateUI();
  }

  function ensureAudioGraph() {
    if (audioCtx) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      dataArray = new Uint8Array(analyser.frequencyBinCount);
      sourceNode = audioCtx.createMediaElementSource(audioEl);
      sourceNode.connect(analyser);
      analyser.connect(audioCtx.destination);
    } catch (_) {
      analyser = null;
    }
  }

  function updateUI() {
    document.querySelectorAll("[data-track-card]").forEach((card) => {
      const idx = Number(card.dataset.trackCard);
      const track = visibleTracks[idx];
      if (!track) return;
      const isCurrent = Boolean(activeTrack && activeTrack.id === track.id);
      const isPlaying = isCurrent && !audioEl.paused;
      card.classList.toggle("is-playing", isCurrent);

      const btn = card.querySelector("[data-play-track]");
      btn.setAttribute("aria-label", `${isPlaying ? "Pause" : "Play"} ${track.title}`);
      btn.innerHTML = isPlaying
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"></polygon></svg>';
    });
  }

  function toggleTrack(idx) {
    const track = visibleTracks[idx];
    if (!track) return;

    if (activeTrack && activeTrack.id === track.id) {
      if (audioEl.paused) {
        if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
      updateUI();
      return;
    }

    activeTrack = track;
    audioEl.src = track.src;
    ensureAudioGraph();
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    audioEl.play().catch(() => {});
    updateUI();
  }

  renderTracks(allTracks);
  renderAuthorFilter(filterBar, allTracks, (filtered) => {
    renderTracks(filtered);
  });

  listEl.addEventListener("click", (e) => {
    const playBtn = e.target.closest("[data-play-track]");
    if (playBtn) {
      toggleTrack(Number(playBtn.dataset.playTrack));
      return;
    }
    const toggleBtn = e.target.closest("[data-toggle-details]");
    if (toggleBtn) {
      const idx = Number(toggleBtn.dataset.toggleDetails);
      const panel = document.getElementById(`trackDetails-${idx}`);
      const open = panel.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.querySelector("span").textContent = open ? "▼" : "▶";
    }
  });

  listEl.addEventListener("input", (e) => {
    const seekEl = e.target.closest("[data-track-seek]");
    if (!seekEl) return;
    const idx = Number(seekEl.dataset.trackSeek);
    const track = visibleTracks[idx];
    if (!track) return;
    if (!activeTrack || activeTrack.id !== track.id) {
      toggleTrack(idx);
    }
    if (audioEl.duration) {
      audioEl.currentTime = (Number(seekEl.value) / 100) * audioEl.duration;
    }
  });

  audioEl.addEventListener("play", updateUI);
  audioEl.addEventListener("pause", updateUI);
  audioEl.addEventListener("ended", updateUI);

  audioEl.addEventListener("timeupdate", () => {
    if (!activeTrack || !audioEl.duration) return;
    const seekEl = document.querySelector(`[data-track-seek-id="${activeTrack.id}"]`);
    const timeEl = document.querySelector(`[data-track-time="${activeTrack.id}"]`);
    if (seekEl) seekEl.value = (audioEl.currentTime / audioEl.duration) * 100;
    if (timeEl) {
      timeEl.textContent = `${activeTrack.author} · ${formatTime(audioEl.currentTime)} / ${formatTime(audioEl.duration)}`;
    }
  });

  function drawVisualizer(ts) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(300, Math.floor(rect.width * dpr));
    const targetH = Math.max(110, Math.floor(rect.height * dpr));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const isPlaying = Boolean(activeTrack && !audioEl.paused);
    const reduced = document.body.classList.contains("reduce-motion") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isPlaying && analyser && dataArray) {
      analyser.getByteFrequencyData(dataArray);
    }

    const gap = Math.max(4 * dpr, w * 0.008);
    const barW = (w - gap * (BAR_COUNT - 1)) / BAR_COUNT;
    const maxBarH = h * 0.86;
    const minBarH = h * 0.14;

    for (let i = 0; i < BAR_COUNT; i++) {
      let target = idleProfile[i];
      if (isPlaying) {
        if (analyser && dataArray && dataArray.some((v) => v > 0)) {
          const bin = Math.min(dataArray.length - 1, Math.floor((i / BAR_COUNT) * (dataArray.length * 0.75)));
          target = 0.15 + (dataArray[bin] / 255) * 0.85;
        } else if (!reduced) {
          const t = ts * 0.004;
          target = 0.25 + 0.65 * Math.abs(Math.sin(t + i * 0.45) * Math.cos(t * 0.6 - i * 0.2));
        }
      }
      const lerp = reduced ? 1 : 0.22;
      smoothed[i] += (target - smoothed[i]) * lerp;

      const bh = minBarH + smoothed[i] * (maxBarH - minBarH);
      const x = i * (barW + gap);
      const y = (h - bh) / 2;
      const r = Math.min(barW / 2, 5 * dpr);

      ctx.fillStyle = isPlaying ? "#6c7cff" : "#5a6bf5";
      ctx.beginPath();
      ctx.roundRect(x, y, barW, bh, r);
      ctx.fill();
    }

    requestAnimationFrame(drawVisualizer);
  }

  requestAnimationFrame(drawVisualizer);
});

/* ==========================================================================
   Video Editing Player & Project Selection
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const videos = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.videos) || [];
  const { escapeHtml, buildMetaHtml, formatTime, initScrollReveals } = window.SuperNature;

  const stage = document.getElementById("videoStage");
  const player = document.getElementById("mainVideoPlayer");
  const playBtn = document.getElementById("vcPlayBtn");
  const playIcon = document.getElementById("vcPlayIcon");
  const seek = document.getElementById("vcSeek");
  const timeEl = document.getElementById("vcTime");
  const muteBtn = document.getElementById("vcMuteBtn");
  const fsBtn = document.getElementById("vcFsBtn");
  const activeTitleEl = document.getElementById("activeVideoTitle");
  const grid = document.getElementById("videoCardsGrid");

  let activeIndex = 0;

  function setPlayIcon(isPlaying) {
    playBtn.setAttribute("aria-label", isPlaying ? "Pause video" : "Play video");
    playIcon.innerHTML = isPlaying
      ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
      : '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
  }

  function renderCards() {
    grid.innerHTML = videos
      .map(
        (v, idx) => `
        <article class="work-card reveal${idx === activeIndex ? " is-selected" : ""}" data-video-index="${idx}">
          <div class="work-thumb-wrap work-thumb-wrap--video">
            <img src="${escapeHtml(v.poster)}" alt="Preview frame of ${escapeHtml(v.title)}" loading="lazy">
            <button type="button" class="card-action-btn" data-select-video="${idx}" aria-label="Load ${escapeHtml(v.title)} in player">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 20 12 7 20 7 4"></polygon>
              </svg>
            </button>
          </div>
          <div class="work-card-body">
            <h2 class="work-title">${escapeHtml(v.title)}</h2>
            ${buildMetaHtml(v)}
          </div>
        </article>
      `
      )
      .join("");
    initScrollReveals();
  }

  function loadVideo(idx, autoPlay) {
    const item = videos[idx];
    if (!item) return;
    activeIndex = idx;
    player.src = item.src;
    player.poster = item.poster;
    activeTitleEl.textContent = item.title;
    seek.value = 0;
    timeEl.textContent = `0:00 / ${item.durationLabel || "0:00"}`;
    setPlayIcon(false);

    document.querySelectorAll("[data-video-index]").forEach((card) => {
      card.classList.toggle("is-selected", Number(card.dataset.videoIndex) === idx);
    });

    if (autoPlay) {
      player.play().catch(() => {});
    }
  }

  playBtn.addEventListener("click", () => {
    if (player.paused) {
      player.play().catch(() => {});
    } else {
      player.pause();
    }
  });

  player.addEventListener("click", () => {
    if (player.paused) player.play().catch(() => {});
    else player.pause();
  });

  player.addEventListener("play", () => setPlayIcon(true));
  player.addEventListener("pause", () => setPlayIcon(false));
  player.addEventListener("ended", () => setPlayIcon(false));

  player.addEventListener("loadedmetadata", () => {
    timeEl.textContent = `${formatTime(player.currentTime)} / ${formatTime(player.duration)}`;
  });

  player.addEventListener("timeupdate", () => {
    if (!player.duration) return;
    seek.value = (player.currentTime / player.duration) * 100;
    timeEl.textContent = `${formatTime(player.currentTime)} / ${formatTime(player.duration)}`;
  });

  seek.addEventListener("input", () => {
    if (!player.duration) return;
    player.currentTime = (Number(seek.value) / 100) * player.duration;
  });

  muteBtn.addEventListener("click", () => {
    player.muted = !player.muted;
    muteBtn.setAttribute("aria-label", player.muted ? "Unmute video" : "Mute video");
    muteBtn.style.opacity = player.muted ? "0.55" : "1";
  });

  fsBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stage.requestFullscreen) {
      stage.requestFullscreen().catch(() => {
        if (player.webkitEnterFullscreen) player.webkitEnterFullscreen();
      });
    }
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-video]");
    const card = e.target.closest("[data-video-index]");
    const idx = btn ? Number(btn.dataset.selectVideo) : card ? Number(card.dataset.videoIndex) : -1;
    if (idx >= 0) {
      loadVideo(idx, true);
      stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  renderCards();
  if (videos.length > 0) loadVideo(0, false);
});

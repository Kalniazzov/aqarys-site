/* ==========================================================================
   Video Editing Player & Full-Screen Cinema Modal
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const allVideos = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.videos) || [];
  const { escapeHtml, buildMetaHtml, formatTime, initScrollReveals, renderAuthorFilter } = window.SuperNature;

  const filterBar = document.getElementById("videoAuthorFilter");
  const stage = document.getElementById("videoStage");
  const player = document.getElementById("mainVideoPlayer");
  const playBtn = document.getElementById("vcPlayBtn");
  const playIcon = document.getElementById("vcPlayIcon");
  const seek = document.getElementById("vcSeek");
  const timeEl = document.getElementById("vcTime");
  const muteBtn = document.getElementById("vcMuteBtn");
  const fsBtn = document.getElementById("vcFsBtn");
  const activeTitleEl = document.getElementById("activeVideoTitle");
  const openActiveFsBtn = document.getElementById("openActiveFullscreenBtn");
  const grid = document.getElementById("videoCardsGrid");

  const lb = document.getElementById("videoLightbox");
  const lbPlayer = document.getElementById("lbVideoPlayer");
  const lbTitle = document.getElementById("lbVideoTitle");
  const lbAuthor = document.getElementById("lbVideoAuthor");
  const lbMeta = document.getElementById("lbVideoMeta");
  const lbDetails = document.getElementById("lbVideoDetails");
  const lbDetailsBtn = document.getElementById("lbDetailsBtn");
  const lbNativeFsBtn = document.getElementById("lbNativeFsBtn");
  const lbCloseBtn = document.getElementById("lbVideoCloseBtn");
  const lbPlayBtn = document.getElementById("lbPlayBtn");
  const lbPlayIcon = document.getElementById("lbPlayIcon");
  const lbSeek = document.getElementById("lbSeek");
  const lbTime = document.getElementById("lbTime");
  const lbMuteBtn = document.getElementById("lbMuteBtn");

  let visibleVideos = allVideos;
  let activeVideo = allVideos[0] || null;
  let lastTriggerEl = null;

  function setIcon(btn, iconEl, isPlaying) {
    btn.setAttribute("aria-label", isPlaying ? "Pause video" : "Play video");
    iconEl.innerHTML = isPlaying
      ? '<rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect>'
      : '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
  }

  function renderCards(list, immediate = false) {
    visibleVideos = list;
    grid.innerHTML = visibleVideos
      .map(
        (v, idx) => `
        <article class="work-card reveal${immediate ? " is-visible" : ""}${activeVideo && v.id === activeVideo.id ? " is-selected" : ""}" data-video-index="${idx}">
          <div class="work-thumb-wrap work-thumb-wrap--video">
            <img src="${escapeHtml(v.poster)}" alt="Preview frame of ${escapeHtml(v.title)}" loading="lazy">
            <span class="card-badge">${escapeHtml(v.durationLabel || "")}</span>
            <button type="button" class="card-action-btn" data-select-video="${idx}" aria-label="Play ${escapeHtml(v.title)} in full screen">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="7 4 20 12 7 20 7 4"></polygon>
              </svg>
            </button>
          </div>
          <div class="work-card-body">
            <div class="card-header-row">
              <h2 class="work-title">${escapeHtml(v.title)}</h2>
              <span class="author-chip">${escapeHtml(v.author)}</span>
            </div>
            ${buildMetaHtml(v)}
          </div>
        </article>
      `
      )
      .join("");
    initScrollReveals();
  }

  function loadStageVideo(item, autoPlay) {
    if (!item) return;
    activeVideo = item;
    player.src = item.src;
    player.poster = item.poster;
    activeTitleEl.textContent = item.title;
    seek.value = 0;
    timeEl.textContent = `0:00 / ${item.durationLabel || "0:00"}`;
    setIcon(playBtn, playIcon, false);

    document.querySelectorAll("[data-video-index]").forEach((card) => {
      const idx = Number(card.dataset.videoIndex);
      card.classList.toggle("is-selected", visibleVideos[idx] && visibleVideos[idx].id === item.id);
    });

    if (autoPlay) {
      player.play().catch(() => {});
    }
  }

  function openFullscreenModal(item, triggerEl, startTime = 0) {
    if (!item) return;
    lastTriggerEl = triggerEl || null;
    loadStageVideo(item, false);
    if (!player.paused) player.pause();

    lbTitle.textContent = item.title;
    lbAuthor.textContent = item.author || "";
    lbMeta.innerHTML = buildMetaHtml(item);
    lbDetails.classList.remove("is-open");
    lbDetailsBtn.setAttribute("aria-expanded", "false");
    lbDetailsBtn.classList.remove("is-active");

    lbPlayer.src = item.src;
    lbPlayer.poster = item.poster;
    lbSeek.value = 0;
    lbTime.textContent = `0:00 / ${item.durationLabel || "0:00"}`;
    lbMuteBtn.style.opacity = lbPlayer.muted ? "0.55" : "1";

    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (startTime > 0) {
      lbPlayer.addEventListener(
        "loadedmetadata",
        () => {
          lbPlayer.currentTime = startTime;
        },
        { once: true }
      );
    }

    lbPlayer.play().catch(() => {});
    lbCloseBtn.focus();
  }

  function closeFullscreenModal() {
    if (document.fullscreenElement === lb) {
      document.exitFullscreen().catch(() => {});
    }
    lbPlayer.pause();
    lbPlayer.removeAttribute("src");
    lbPlayer.load();
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  function bindPlayerControls(vid, pBtn, pIcon, sInput, tEl, mBtn) {
    pBtn.addEventListener("click", () => {
      if (vid.paused) vid.play().catch(() => {});
      else vid.pause();
    });

    vid.addEventListener("click", () => {
      if (vid.paused) vid.play().catch(() => {});
      else vid.pause();
    });

    vid.addEventListener("play", () => setIcon(pBtn, pIcon, true));
    vid.addEventListener("pause", () => setIcon(pBtn, pIcon, false));
    vid.addEventListener("ended", () => setIcon(pBtn, pIcon, false));

    vid.addEventListener("loadedmetadata", () => {
      tEl.textContent = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration)}`;
    });

    vid.addEventListener("timeupdate", () => {
      if (!vid.duration) return;
      sInput.value = (vid.currentTime / vid.duration) * 100;
      tEl.textContent = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration)}`;
    });

    sInput.addEventListener("input", () => {
      if (!vid.duration) return;
      vid.currentTime = (Number(sInput.value) / 100) * vid.duration;
    });

    mBtn.addEventListener("click", () => {
      vid.muted = !vid.muted;
      mBtn.setAttribute("aria-label", vid.muted ? "Unmute video" : "Mute video");
      mBtn.style.opacity = vid.muted ? "0.55" : "1";
    });
  }

  bindPlayerControls(player, playBtn, playIcon, seek, timeEl, muteBtn);
  bindPlayerControls(lbPlayer, lbPlayBtn, lbPlayIcon, lbSeek, lbTime, lbMuteBtn);

  fsBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stage.requestFullscreen) {
      stage.requestFullscreen().catch(() => {
        if (player.webkitEnterFullscreen) player.webkitEnterFullscreen();
      });
    } else {
      openFullscreenModal(activeVideo, fsBtn, player.currentTime || 0);
    }
  });

  if (openActiveFsBtn) {
    openActiveFsBtn.addEventListener("click", () => {
      openFullscreenModal(activeVideo, openActiveFsBtn, player.currentTime || 0);
    });
  }

  lbNativeFsBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (lb.requestFullscreen) {
      lb.requestFullscreen().catch(() => {
        if (lbPlayer.webkitEnterFullscreen) lbPlayer.webkitEnterFullscreen();
      });
    }
  });

  lbDetailsBtn.addEventListener("click", () => {
    const open = lbDetails.classList.toggle("is-open");
    lbDetailsBtn.classList.toggle("is-active", open);
    lbDetailsBtn.setAttribute("aria-expanded", String(open));
  });

  lbCloseBtn.addEventListener("click", closeFullscreenModal);

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") {
      closeFullscreenModal();
    } else if (e.key === " " && document.activeElement !== lbCloseBtn && document.activeElement !== lbPlayBtn) {
      e.preventDefault();
      if (lbPlayer.paused) lbPlayer.play().catch(() => {});
      else lbPlayer.pause();
    }
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-video]");
    const card = e.target.closest("[data-video-index]");
    const idx = btn ? Number(btn.dataset.selectVideo) : card ? Number(card.dataset.videoIndex) : -1;
    if (idx >= 0 && visibleVideos[idx]) {
      openFullscreenModal(visibleVideos[idx], btn || card, 0);
    }
  });

  renderCards(allVideos);
  renderAuthorFilter(filterBar, allVideos, (filtered) => {
    renderCards(filtered, true);
    if (filtered.length > 0 && (!activeVideo || !filtered.some((v) => v.id === activeVideo.id))) {
      loadStageVideo(filtered[0], false);
    }
  });
  if (allVideos.length > 0) loadStageVideo(allVideos[0], false);
});

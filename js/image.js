/* ==========================================================================
   Image Editing Gallery & Full-Window Canvas 2D Raw/Edited Lightbox
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("imageGalleryGrid");
  const filterBar = document.getElementById("imageAuthorFilter");
  const lightbox = document.getElementById("imageLightbox");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const canvas = document.getElementById("lightboxCanvas");
  const statusEl = document.getElementById("lightboxStatus");
  const titleEl = document.getElementById("lightboxTitle");
  const metaEl = document.getElementById("lightboxMeta");
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const allImages = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.images) || [];
  const { escapeHtml, buildMetaHtml, initScrollReveals, renderAuthorFilter } = window.SuperNature;

  let visibleImages = allImages;
  let activeItem = null;
  let activeEditedObj = null;
  let activeRawObj = null;
  let activeFilter = "edited";
  let lastTriggerEl = null;

  function renderGallery(list, immediate = false) {
    visibleImages = list;
    grid.innerHTML = visibleImages
      .map((item, idx) => {
        const hasRaw = Boolean(item.rawSrc);
        return `
        <article class="work-card reveal${immediate ? " is-visible" : ""}">
          <div class="work-thumb-wrap" style="aspect-ratio: ${escapeHtml(item.aspect || "4 / 3")}">
            <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
            <span class="card-badge">${hasRaw ? "Raw + Edited" : "Edited"}</span>
            <button
              type="button"
              class="card-action-btn"
              data-open-index="${idx}"
              data-open-mode="edited"
              aria-label="Open ${escapeHtml(item.title)} in full window"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 3 21 3 21 9"></polyline>
                <polyline points="9 21 3 21 3 15"></polyline>
                <line x1="21" y1="3" x2="14" y2="10"></line>
                <line x1="3" y1="21" x2="10" y2="14"></line>
              </svg>
            </button>
          </div>
          <div class="work-card-body">
            <div class="card-header-row">
              <h2 class="work-title">${escapeHtml(item.title)}</h2>
              <span class="author-chip">${escapeHtml(item.author)}</span>
            </div>
            <div class="card-mode-row">
              <button type="button" class="card-mode-btn" data-open-index="${idx}" data-open-mode="raw">View Raw</button>
              <button type="button" class="card-mode-btn card-mode-btn--primary" data-open-index="${idx}" data-open-mode="edited">View Edited</button>
              <button type="button" class="card-mode-btn" data-open-index="${idx}" data-open-mode="side-by-side">Raw &amp; Edited</button>
            </div>
            ${buildMetaHtml(item)}
          </div>
        </article>
      `;
      })
      .join("");
    initScrollReveals();
  }

  renderGallery(allImages);
  renderAuthorFilter(filterBar, allImages, (filtered) => {
    renderGallery(filtered, true);
  });

  function drawLabelBadge(ctx, text, x, y, bg) {
    ctx.save();
    ctx.font = "700 14px 'Plus Jakarta Sans', sans-serif";
    const padX = 12;
    const textW = ctx.measureText(text).width;
    const boxW = textW + padX * 2;
    const boxH = 28;
    ctx.fillStyle = bg || "rgba(5, 10, 52, 0.82)";
    ctx.beginPath();
    ctx.roundRect(x, y, boxW, boxH, 999);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x + padX, y + boxH / 2);
    ctx.restore();
  }

  function drawMissingRawPlaceholder(ctx, x, y, w, h, refImg) {
    ctx.save();
    ctx.fillStyle = "#080f3e";
    ctx.fillRect(x, y, w, h);

    if (refImg && refImg.complete) {
      ctx.globalAlpha = 0.22;
      ctx.filter = "grayscale(100%)";
      ctx.drawImage(refImg, x, y, w, h);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
    }

    ctx.strokeStyle = "rgba(130, 148, 255, 0.35)";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(x + 16, y + 16, Math.max(10, w - 32), Math.max(10, h - 32));
    ctx.setLineDash([]);

    ctx.fillStyle = "#ffffff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fontSize = Math.max(14, Math.min(22, Math.round(w * 0.03)));
    ctx.font = `700 ${fontSize}px 'Plus Jakarta Sans', sans-serif`;
    ctx.fillText("RAW PHOTO NOT UPLOADED", x + w / 2, y + h / 2 - 14);

    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.font = `500 ${Math.max(12, fontSize - 5)}px 'Plus Jakarta Sans', sans-serif`;
    ctx.fillText("Only the edited export was provided for this work.", x + w / 2, y + h / 2 + 16);
    ctx.restore();
  }

  function updateStatusText() {
    if (!statusEl || !activeItem) return;
    const hasRaw = Boolean(activeItem.rawSrc && activeRawObj && activeRawObj.complete);
    if (activeFilter === "edited") {
      statusEl.textContent = "Showing: Edited Photo";
    } else if (activeFilter === "raw") {
      statusEl.textContent = hasRaw
        ? "Showing: Raw Photo (Unedited Original)"
        : "Raw Photo: original unedited file was not uploaded for this work.";
    } else if (activeFilter === "side-by-side") {
      statusEl.textContent = hasRaw
        ? "Comparing: Raw Photo (left) vs Edited Photo (right)"
        : "Side-by-Side: Raw source not uploaded (left) · Edited Photo (right)";
    } else if (activeFilter === "split") {
      statusEl.textContent = hasRaw
        ? "Split Compare (50/50): Raw Photo (left) vs Edited Photo (right)"
        : "Split Compare (50/50): Edited baseline (left) vs Contrast inspect (right)";
    } else if (activeFilter === "contrast") {
      statusEl.textContent = "Canvas 2D Preset: Crisp Contrast";
    } else if (activeFilter === "cool") {
      statusEl.textContent = "Canvas 2D Preset: Cool Shadows";
    }
  }

  function renderLightboxCanvas() {
    if (!activeEditedObj || !activeEditedObj.complete) return;
    const ctx = canvas.getContext("2d");
    const maxW = Math.min(1400, activeEditedObj.naturalWidth);
    const scale = maxW / activeEditedObj.naturalWidth;
    const w = Math.round(activeEditedObj.naturalWidth * scale);
    const h = Math.round(activeEditedObj.naturalHeight * scale);
    const hasRaw = Boolean(activeRawObj && activeRawObj.complete);

    if (activeFilter === "side-by-side") {
      const gap = 16;
      const panelW = Math.min(700, w);
      const panelH = Math.round((h / w) * panelW);
      canvas.width = panelW * 2 + gap;
      canvas.height = panelH;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (hasRaw) {
        ctx.drawImage(activeRawObj, 0, 0, panelW, panelH);
      } else {
        drawMissingRawPlaceholder(ctx, 0, 0, panelW, panelH, activeEditedObj);
      }
      drawLabelBadge(ctx, "RAW", 14, 14, "rgba(11, 20, 72, 0.85)");

      ctx.drawImage(activeEditedObj, panelW + gap, 0, panelW, panelH);
      drawLabelBadge(ctx, "EDITED", panelW + gap + 14, 14, "rgba(71, 88, 255, 0.92)");
      updateStatusText();
      return;
    }

    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);

    if (activeFilter === "edited") {
      ctx.filter = "none";
      ctx.drawImage(activeEditedObj, 0, 0, w, h);
      drawLabelBadge(ctx, "EDITED", 16, 16, "rgba(71, 88, 255, 0.92)");
    } else if (activeFilter === "raw") {
      if (hasRaw) {
        ctx.filter = "none";
        ctx.drawImage(activeRawObj, 0, 0, w, h);
      } else {
        drawMissingRawPlaceholder(ctx, 0, 0, w, h, activeEditedObj);
      }
      drawLabelBadge(ctx, "RAW", 16, 16, "rgba(11, 20, 72, 0.85)");
    } else if (activeFilter === "contrast") {
      ctx.filter = "contrast(1.18) saturate(1.12)";
      ctx.drawImage(activeEditedObj, 0, 0, w, h);
    } else if (activeFilter === "cool") {
      ctx.filter = "hue-rotate(-8deg) saturate(1.08) brightness(0.98)";
      ctx.drawImage(activeEditedObj, 0, 0, w, h);
    } else if (activeFilter === "split") {
      if (hasRaw) {
        ctx.filter = "none";
        ctx.drawImage(activeRawObj, 0, 0, w, h);
      } else {
        ctx.filter = "none";
        ctx.drawImage(activeEditedObj, 0, 0, w, h);
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.floor(w / 2), 0, Math.ceil(w / 2), h);
      ctx.clip();
      ctx.filter = hasRaw ? "none" : "contrast(1.22) saturate(1.16) brightness(1.04)";
      ctx.drawImage(activeEditedObj, 0, 0, w, h);
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,0.92)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();
      drawLabelBadge(ctx, hasRaw ? "RAW" : "ORIGINAL", 16, 16, "rgba(11, 20, 72, 0.85)");
      drawLabelBadge(ctx, hasRaw ? "EDITED" : "ENHANCED", Math.floor(w / 2) + 16, 16, "rgba(71, 88, 255, 0.92)");
    }
    ctx.filter = "none";
    updateStatusText();
  }

  function openLightbox(index, triggerEl, initialMode = "edited") {
    const item = visibleImages[index];
    if (!item) return;
    activeItem = item;
    activeRawObj = null;
    activeEditedObj = null;
    lastTriggerEl = triggerEl || null;
    activeFilter = initialMode || "edited";
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === activeFilter));

    titleEl.textContent = item.title;
    metaEl.innerHTML = buildMetaHtml(item);
    updateStatusText();

    const editedImg = new Image();
    editedImg.onload = () => {
      activeEditedObj = editedImg;
      renderLightboxCanvas();
    };
    editedImg.src = item.src;

    if (item.rawSrc) {
      const rawImg = new Image();
      rawImg.onload = () => {
        activeRawObj = rawImg;
        renderLightboxCanvas();
      };
      rawImg.src = item.rawSrc;
    }

    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-index]");
    if (btn) {
      openLightbox(Number(btn.dataset.openIndex), btn, btn.dataset.openMode || "edited");
      return;
    }
    const thumb = e.target.closest(".work-thumb-wrap");
    if (thumb) {
      const cardBtn = thumb.querySelector("[data-open-index]");
      if (cardBtn) openLightbox(Number(cardBtn.dataset.openIndex), cardBtn, "edited");
    }
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderLightboxCanvas();
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
});

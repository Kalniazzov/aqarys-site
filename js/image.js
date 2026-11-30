/* ==========================================================================
   Image Editing Gallery & Full-Window Canvas 2D Lightbox
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("imageGalleryGrid");
  const lightbox = document.getElementById("imageLightbox");
  const closeBtn = document.getElementById("lightboxCloseBtn");
  const canvas = document.getElementById("lightboxCanvas");
  const titleEl = document.getElementById("lightboxTitle");
  const metaEl = document.getElementById("lightboxMeta");
  const filterBtns = Array.from(document.querySelectorAll(".filter-pill"));
  const images = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.images) || [];
  const { escapeHtml, buildMetaHtml, initScrollReveals } = window.SuperNature;

  let activeImgObj = null;
  let activeFilter = "original";
  let lastTriggerEl = null;

  grid.innerHTML = images
    .map(
      (item, idx) => `
      <article class="work-card reveal">
        <div class="work-thumb-wrap" style="aspect-ratio: ${escapeHtml(item.aspect || "4 / 3")}">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy">
          <button
            type="button"
            class="card-action-btn"
            data-open-index="${idx}"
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
          <h2 class="work-title">${escapeHtml(item.title)}</h2>
          ${buildMetaHtml(item)}
        </div>
      </article>
    `
    )
    .join("");

  initScrollReveals();

  function renderLightboxCanvas() {
    if (!activeImgObj || !activeImgObj.complete) return;
    const ctx = canvas.getContext("2d");
    const maxW = Math.min(1400, activeImgObj.naturalWidth);
    const scale = maxW / activeImgObj.naturalWidth;
    const w = Math.round(activeImgObj.naturalWidth * scale);
    const h = Math.round(activeImgObj.naturalHeight * scale);
    canvas.width = w;
    canvas.height = h;

    ctx.clearRect(0, 0, w, h);

    if (activeFilter === "original") {
      ctx.filter = "none";
      ctx.drawImage(activeImgObj, 0, 0, w, h);
    } else if (activeFilter === "contrast") {
      ctx.filter = "contrast(1.18) saturate(1.12)";
      ctx.drawImage(activeImgObj, 0, 0, w, h);
    } else if (activeFilter === "cool") {
      ctx.filter = "hue-rotate(-8deg) saturate(1.08) brightness(0.98)";
      ctx.drawImage(activeImgObj, 0, 0, w, h);
    } else if (activeFilter === "split") {
      ctx.filter = "none";
      ctx.drawImage(activeImgObj, 0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      ctx.rect(Math.floor(w / 2), 0, Math.ceil(w / 2), h);
      ctx.clip();
      ctx.filter = "contrast(1.22) saturate(1.16) brightness(1.04)";
      ctx.drawImage(activeImgObj, 0, 0, w, h);
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();
    }
    ctx.filter = "none";
  }

  function openLightbox(index, triggerEl) {
    const item = images[index];
    if (!item) return;
    lastTriggerEl = triggerEl || null;
    activeFilter = "original";
    filterBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.filter === "original"));

    titleEl.textContent = item.title;
    metaEl.innerHTML = buildMetaHtml(item);

    const img = new Image();
    img.onload = () => {
      activeImgObj = img;
      renderLightboxCanvas();
    };
    img.src = item.src;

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
      openLightbox(Number(btn.dataset.openIndex), btn);
      return;
    }
    const thumb = e.target.closest(".work-thumb-wrap");
    if (thumb) {
      const cardBtn = thumb.querySelector("[data-open-index]");
      if (cardBtn) openLightbox(Number(cardBtn.dataset.openIndex), cardBtn);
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

/* ==========================================================================
   SuperNature — Shared Navigation, Animations, and DOM Helpers
   ========================================================================== */

(function () {
  const NAV_ITEMS = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "image", label: "Image", href: "image.html" },
    { id: "video", label: "Video", href: "video.html" },
    { id: "audio", label: "Audio", href: "audio.html" },
    { id: "3d", label: "3D", href: "3d.html" },
    { id: "animation", label: "Animation", href: "animation.html" },
    { id: "team", label: "Team", href: "team.html" }
  ];

  function renderHeader() {
    const mount = document.getElementById("siteHeader");
    if (!mount) return;
    const currentPage = document.body.dataset.page || "home";

    const linksHtml = NAV_ITEMS.map((item) => {
      const active = item.id === currentPage ? " is-active" : "";
      const aria = item.id === currentPage ? ' aria-current="page"' : "";
      return `<li><a class="nav-link${active}" href="${item.href}"${aria}>${item.label}</a></li>`;
    }).join("");

    const mobileLinksHtml = NAV_ITEMS.map((item) => {
      const active = item.id === currentPage ? " is-active" : "";
      const aria = item.id === currentPage ? ' aria-current="page"' : "";
      return `<li><a class="nav-link${active}" href="${item.href}"${aria}><span>${item.label}</span><span>→</span></a></li>`;
    }).join("");

    mount.innerHTML = `
      <div class="container">
        <nav class="nav-bar" aria-label="Main navigation">
          <a class="brand" href="index.html">
            <span class="brand-orb" aria-hidden="true"></span>
            <span>SuperNature</span>
          </a>

          <ul class="nav-links">${linksHtml}</ul>

          <div class="nav-actions">
            <button type="button" class="motion-toggle" id="motionToggleBtn" title="Toggle reduced motion" aria-label="Toggle reduced motion" aria-pressed="false">
              ✦
            </button>
            <a class="btn-contact" href="team.html#contact">Contact Us</a>
            <button type="button" class="nav-burger" id="navBurgerBtn" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            </button>
          </div>
        </nav>

        <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
          <ul class="mobile-drawer-list">
            ${mobileLinksHtml}
            <li><a class="nav-link" href="team.html#contact"><span>Contact Us</span><span>→</span></a></li>
          </ul>
        </div>
      </div>
    `;

    const burger = document.getElementById("navBurgerBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (burger && drawer) {
      burger.addEventListener("click", () => {
        const open = drawer.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(open));
        drawer.setAttribute("aria-hidden", String(!open));
      });

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("is-open")) {
          drawer.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
          drawer.setAttribute("aria-hidden", "true");
          burger.focus();
        }
      });
    }

    initMotionToggle();
  }

  function initMotionToggle() {
    const btn = document.getElementById("motionToggleBtn");
    if (!btn) return;
    const saved = localStorage.getItem("sn-reduce-motion") === "true";
    if (saved) {
      document.body.classList.add("reduce-motion");
      btn.setAttribute("aria-pressed", "true");
    }
    btn.addEventListener("click", () => {
      const reduced = document.body.classList.toggle("reduce-motion");
      btn.setAttribute("aria-pressed", String(reduced));
      localStorage.setItem("sn-reduce-motion", String(reduced));
      window.dispatchEvent(new CustomEvent("sn:motionchange", { detail: { reduced } }));
    });
  }

  function renderFooter() {
    const mount = document.getElementById("siteFooter");
    if (!mount) return;
    mount.innerHTML = `
      <div class="container">
        <div class="footer-row">
          <div class="footer-brand"><strong>SuperNature</strong> — image, video, audio, 3D</div>
          <a class="footer-link" href="index.html">Back to Home</a>
          <div>MMS102 Final Project</div>
        </div>
      </div>
    `;
  }

  function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "150px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildMetaHtml(work) {
    return `
      <dl class="meta-list">
        <div class="meta-item">
          <dt>Concept</dt>
          <dd>${escapeHtml(work.concept)}</dd>
        </div>
        <div class="meta-item">
          <dt>Tools and techniques</dt>
          <dd>${escapeHtml(work.tools)}</dd>
        </div>
        <div class="meta-item">
          <dt>Work performed</dt>
          <dd>${escapeHtml(work.workPerformed)}</dd>
        </div>
        <div class="meta-item">
          <dt>Author</dt>
          <dd>${escapeHtml(work.author)}</dd>
        </div>
      </dl>
    `;
  }

  function formatTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function renderAuthorFilter(mountEl, items, onChange) {
    if (!mountEl) return;
    const members = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.teamMembers) || [];
    const names = members.map((m) => m.name);
    const counts = { All: items.length };
    names.forEach((n) => {
      counts[n] = items.filter((it) => it.author === n).length;
    });

    const buttons = [
      { key: "All", label: `All (${counts.All})` },
      ...names.map((n) => ({ key: n, label: `${n} (${counts[n]})` }))
    ];

    let activeAuthor = "All";
    mountEl.innerHTML = buttons
      .map(
        (b) => `
        <button
          type="button"
          class="author-filter-pill${b.key === activeAuthor ? " is-active" : ""}"
          data-author-filter="${escapeHtml(b.key)}"
          aria-pressed="${b.key === activeAuthor ? "true" : "false"}"
        >${escapeHtml(b.label)}</button>
      `
      )
      .join("");

    mountEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-author-filter]");
      if (!btn) return;
      activeAuthor = btn.dataset.authorFilter;
      mountEl.querySelectorAll("[data-author-filter]").forEach((el) => {
        const active = el.dataset.authorFilter === activeAuthor;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-pressed", String(active));
      });
      const filtered = activeAuthor === "All"
        ? items
        : items.filter((it) => it.author === activeAuthor);
      onChange(filtered, activeAuthor);
    });
  }

  window.SuperNature = {
    escapeHtml,
    buildMetaHtml,
    formatTime,
    initScrollReveals,
    renderAuthorFilter
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    initScrollReveals();
  });
})();

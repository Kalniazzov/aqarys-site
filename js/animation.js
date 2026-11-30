/* ==========================================================================
   Animation Page — Auto-playing Canvas 2D Particle Constellation & 2D Works
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("constellationCanvas");
  const ctx = canvas.getContext("2d");
  const grid = document.getElementById("animationWorksGrid");
  const animations = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.animations) || [];
  const { escapeHtml, buildMetaHtml, initScrollReveals } = window.SuperNature;

  const mouse = { x: null, y: null };
  const NODE_COUNT = 34;
  let nodes = [];

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(320, Math.floor(rect.width * dpr));
    canvas.height = Math.max(260, Math.floor(rect.height * dpr));
  }

  function seedNodes() {
    nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      r: 2.4 + Math.random() * 1.4
    }));
  }

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    mouse.x = (e.clientX - rect.left) * dpr;
    mouse.y = (e.clientY - rect.top) * dpr;
  });
  canvas.addEventListener("pointerleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  function step() {
    const w = canvas.width;
    const h = canvas.height;
    const dpr = window.devicePixelRatio || 1;
    const linkDist = 140 * dpr;

    ctx.clearRect(0, 0, w, h);

    nodes.forEach((n) => {
      n.x += n.vx * dpr;
      n.y += n.vy * dpr;
      if (n.x < 10 || n.x > w - 10) n.vx *= -1;
      if (n.y < 10 || n.y > h - 10) n.vy *= -1;
      if (mouse.x !== null) {
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0 && dist < 110 * dpr) {
          n.x += (dx / dist) * 1.2 * dpr;
          n.y += (dy / dist) * 1.2 * dpr;
        }
      }
    });

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < linkDist) {
          const alpha = (1 - dist / linkDist) * 0.38;
          ctx.strokeStyle = `rgba(154, 173, 255, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1 * dpr;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    nodes.forEach((n) => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r * dpr * 0.75, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(step);
  }

  resizeCanvas();
  seedNodes();
  window.addEventListener("resize", resizeCanvas);
  requestAnimationFrame(step);

  grid.innerHTML = animations
    .map(
      (item) => `
      <article class="work-card reveal">
        <video
          class="animation-video-player"
          src="${escapeHtml(item.src)}"
          poster="${escapeHtml(item.poster)}"
          autoplay
          loop
          muted
          controls
          playsinline
          preload="metadata"
        ></video>
        <div class="work-card-body">
          <h3 class="work-title">${escapeHtml(item.title)}</h3>
          ${buildMetaHtml(item)}
        </div>
      </article>
    `
    )
    .join("");

  initScrollReveals();
});

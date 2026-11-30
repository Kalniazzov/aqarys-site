/* ==========================================================================
   Team Members & Contribution Report Rendering (08-team.png)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const members = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.teamMembers) || [];
  const { escapeHtml, initScrollReveals } = window.SuperNature;

  const teamGrid = document.getElementById("teamCardsGrid");
  const tbody = document.getElementById("contribTableBody");

  teamGrid.innerHTML = members
    .map(
      (m) => `
      <article class="team-card reveal">
        <div class="team-avatar" aria-hidden="true">${escapeHtml(m.initials)}</div>
        <h3>${escapeHtml(m.name)}</h3>
        <p class="team-handle">GitHub: ${escapeHtml(m.github)}</p>
        <p class="team-role">${escapeHtml(m.role)}</p>
      </article>
    `
    )
    .join("");

  tbody.innerHTML = members
    .map(
      (m) => `
      <tr>
        <td><strong>${escapeHtml(m.name)}</strong></td>
        <td>${escapeHtml(m.area)}</td>
        <td>${escapeHtml(m.workCompleted)}</td>
      </tr>
    `
    )
    .join("");

  initScrollReveals();
});

(function () {
  function setupBestNavigation() {
    const study = document.getElementById("svx-super-app");
    const games = document.getElementById("svx-brain-gym");
    const power = document.getElementById("svx-power-tools");
    const dock = document.getElementById("svx-pro-dock");

    // 1. Clean CSS
    const css = document.createElement("style");
    css.textContent = `
      html, body {
        overflow-y: auto !important;
        height: auto !important;
        padding-bottom: 110px !important;
      }
      #svx-scroll-arrows {
        position: fixed;
        right: 12px;
        bottom: 78px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        z-index: 2147483646;
      }
      .svx-arr-btn {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid #2563eb;
        background: #ffffff;
        color: #1d4ed8;
        font-size: 16px;
        font-weight: 900;
        box-shadow: 0 4px 14px rgba(37, 99, 235, 0.25);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .svx-arr-btn:active {
        background: #2563eb;
        color: #ffffff;
      }
    `;
    document.head.appendChild(css);

    // 2. Restore Clean Up/Down Scroll Buttons
    if (!document.getElementById("svx-scroll-arrows")) {
      const arrows = document.createElement("div");
      arrows.id = "svx-scroll-arrows";
      arrows.innerHTML = `
        <button type="button" class="svx-arr-btn" id="svx-up-btn">▲</button>
        <button type="button" class="svx-arr-btn" id="svx-dn-btn">▼</button>
      `;
      document.body.appendChild(arrows);
      document.getElementById("svx-up-btn").onclick = () => window.scrollBy({ top: -300, behavior: "smooth" });
      document.getElementById("svx-dn-btn").onclick = () => window.scrollBy({ top: 300, behavior: "smooth" });
    }

    // 3. Clean 5-Button Bottom Dock
    if (!dock) return;
    dock.style.gridTemplateColumns = "repeat(5, 1fr)";
    dock.innerHTML = `
      <button type="button" class="svx-dock-tab active-dock" id="nav-home"><i>🏠</i>All</button>
      <button type="button" class="svx-dock-tab" id="nav-study"><i>⚡</i>Study</button>
      <button type="button" class="svx-dock-tab" id="nav-games"><i>🎮</i>Games</button>
      <button type="button" class="svx-dock-tab" id="nav-power"><i>🏆</i>Booster</button>
      <button type="button" class="svx-dock-tab" id="nav-work"><i>🚀</i>Studio</button>
    `;

    function switchMode(mode, activeId) {
      dock.querySelectorAll(".svx-dock-tab").forEach(b => b.classList.remove("active-dock"));
      const btn = document.getElementById(activeId);
      if (btn) btn.classList.add("active-dock");

      if (study) study.style.display = (mode === "all" || mode === "study") ? "block" : "none";
      if (games) games.style.display = (mode === "all" || mode === "games") ? "block" : "none";
      if (power) power.style.display = (mode === "all" || mode === "power") ? "block" : "none";

      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    document.getElementById("nav-home").onclick = () => switchMode("all", "nav-home");
    document.getElementById("nav-study").onclick = () => switchMode("study", "nav-study");
    document.getElementById("nav-games").onclick = () => switchMode("games", "nav-games");
    document.getElementById("nav-power").onclick = () => switchMode("power", "nav-power");
    document.getElementById("nav-work").onclick = () => { window.location.href = "studio.html"; };
  }

  window.addEventListener("load", () => setTimeout(setupBestNavigation, 800));
  setTimeout(setupBestNavigation, 1200);
})();

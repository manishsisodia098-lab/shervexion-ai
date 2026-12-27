(function () {
  function initFinalCleanApp() {
    // 1. Clean, Properly Aligned Card & Layout CSS
    let styleEl = document.getElementById("svx-final-clean-css");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "svx-final-clean-css";
      styleEl.textContent = `
        html, body {
          overflow-y: auto !important;
          height: auto !important;
          padding-bottom: 100px !important;
        }
        #svx-home-launcher {
          max-width: 720px;
          margin: 12px auto 18px;
          padding: 16px;
          background: #ffffff;
          border-radius: 18px;
          border: 1.5px solid #cbd5e1;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
          font-family: system-ui, -apple-system, sans-serif;
        }
        .svx-launch-grid {
          display: grid !important;
          grid-template-columns: repeat(2, 1fr) !important;
          gap: 10px !important;
          margin-top: 14px !important;
        }
        .svx-launch-card {
          display: flex !important;
          flex-direction: column !important;
          align-items: flex-start !important;
          justify-content: center !important;
          background: #f8fafc !important;
          border: 1.5px solid #e2e8f0 !important;
          border-radius: 14px !important;
          padding: 13px 12px !important;
          text-align: left !important;
          cursor: pointer !important;
          width: 100% !important;
          box-sizing: border-box !important;
        }
        .svx-launch-card:active {
          background: #eff6ff !important;
          border-color: #2563eb !important;
        }
        .svx-launch-icon {
          font-size: 22px !important;
          line-height: 1.2 !important;
          margin-bottom: 5px !important;
        }
        .svx-launch-title {
          font-size: 13.5px !important;
          font-weight: 800 !important;
          color: #0f172a !important;
          line-height: 1.25 !important;
        }
        .svx-launch-sub {
          font-size: 11px !important;
          color: #64748b !important;
          font-weight: 600 !important;
          line-height: 1.3 !important;
          margin-top: 3px !important;
        }
        #svx-pro-dock {
          display: grid !important;
          grid-template-columns: repeat(5, 1fr) !important;
          width: 100% !important;
          left: 0 !important;
          right: 0 !important;
        }
        .svx-dock-tab {
          padding: 4px 2px !important;
          font-size: 10.5px !important;
          min-width: 0 !important;
        }
        #svx-scroll-arrows {
          position: fixed;
          right: 10px;
          bottom: 76px;
          display: flex;
          flex-direction: column;
          gap: 7px;
          z-index: 2147483646;
        }
        .svx-arr-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 2px solid #2563eb;
          background: #ffffff;
          color: #1d4ed8;
          font-size: 15px;
          font-weight: 900;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.22);
          cursor: pointer;
        }
      `;
      document.head.appendChild(styleEl);
    }

    // 2. Build Clean Home Launcher
    let launcher = document.getElementById("svx-home-launcher");
    if (!launcher) {
      launcher = document.createElement("div");
      launcher.id = "svx-home-launcher";
      const container = document.querySelector(".container") || document.body;
      container.insertBefore(launcher, container.firstChild);
    }

    launcher.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div>
          <div style="font-size:15px;font-weight:900;color:#1d4ed8;">🚀 SHERVEXION LEARNING HUB</div>
          <div style="font-size:11.5px;color:#64748b;font-weight:600;">Apna Section Chuno (Ek Tap Mein Khulega)</div>
        </div>
        <span style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;padding:4px 9px;border-radius:999px;font-size:10.5px;font-weight:800;white-space:nowrap;">6 MODULES</span>
      </div>

      <div class="svx-launch-grid">
        <button type="button" class="svx-launch-card" data-open-sec="arena">
          <div class="svx-launch-icon">🎯</div>
          <div class="svx-launch-title">Topper Arena</div>
          <div class="svx-launch-sub">7 Subjects Game + XP</div>
        </button>

        <button type="button" class="svx-launch-card" data-open-sec="tuition">
          <div class="svx-launch-icon">👨‍🏫</div>
          <div class="svx-launch-title">Pocket Tuition</div>
          <div class="svx-launch-sub">Notes, Test & Timetable</div>
        </button>

        <button type="button" class="svx-launch-card" data-open-sec="study">
          <div class="svx-launch-icon">⚡</div>
          <div class="svx-launch-title">Study Suite</div>
          <div class="svx-launch-sub">MCQs, Formulas & Timer</div>
        </button>

        <button type="button" class="svx-launch-card" data-open-sec="games">
          <div class="svx-launch-icon">🎮</div>
          <div class="svx-launch-title">Brain & Math Gym</div>
          <div class="svx-launch-sub">60s Math, IQ & Words</div>
        </button>

        <button type="button" class="svx-launch-card" data-open-sec="power">
          <div class="svx-launch-icon">🏆</div>
          <div class="svx-launch-title">Student Booster</div>
          <div class="svx-launch-sub">Certificate & Countdown</div>
        </button>

        <button type="button" class="svx-launch-card" data-open-sec="studio">
          <div class="svx-launch-icon">🤖</div>
          <div class="svx-launch-title">AI Studio</div>
          <div class="svx-launch-sub">AI Assistant & English</div>
        </button>
      </div>
    `;

    // 3. Up/Down Scroll Arrows
    if (!document.getElementById("svx-scroll-arrows")) {
      const arrows = document.createElement("div");
      arrows.id = "svx-scroll-arrows";
      arrows.innerHTML = `
        <button type="button" class="svx-arr-btn" id="svx-up-btn">▲</button>
        <button type="button" class="svx-arr-btn" id="svx-dn-btn">▼</button>
      `;
      document.body.appendChild(arrows);
      document.getElementById("svx-up-btn").onclick = () => window.scrollBy({ top: -280, behavior: "smooth" });
      document.getElementById("svx-dn-btn").onclick = () => window.scrollBy({ top: 280, behavior: "smooth" });
    }

    // 4. Clean 5-Tab Bottom Bar (Fits 100% on every mobile screen)
    const dock = document.getElementById("svx-pro-dock");
    if (dock) {
      dock.innerHTML = `
        <button type="button" class="svx-dock-tab active-dock" data-open-sec="home"><i>🏠</i>Home</button>
        <button type="button" class="svx-dock-tab" data-open-sec="arena"><i>🎯</i>Arena</button>
        <button type="button" class="svx-dock-tab" data-open-sec="tuition"><i>👨‍🏫</i>Tuition</button>
        <button type="button" class="svx-dock-tab" data-open-sec="study"><i>⚡</i>Study</button>
        <button type="button" class="svx-dock-tab" data-open-sec="games"><i>🎮</i>Games</button>
      `;
    }

    // Helper: Ensure script is loaded if missing
    function ensureScript(src, cb) {
      if (document.querySelector(`script[src*="${src}"]`)) {
        cb();
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.onload = () => setTimeout(cb, 200);
      document.body.appendChild(s);
    }

    // 5. Switch Sections Cleanly
      function openSection(sec) {
    if (sec === "studio") {
      window.location.href = "studio.html";
      return;
    }
    if (sec === "games") {
      window.location.href = "games.html";
      return;
    }

        if (sec === "arena" && !document.getElementById("svx-subject-arena")) {
      ensureScript("allsubjects.js", () => openSection("arena"));
      return;
    }
    if (sec === "tuition" && !document.getElementById("svx-pocket-tuition")) {
      ensureScript("tuitionteacher.js", () => openSection("tuition"));
      return;
    }

    if (dock) {
      dock.querySelectorAll(".svx-dock-tab").forEach(b => {
        b.classList.toggle("active-dock", b.dataset.open === sec);
      });
    }

    const sections = {
      home: document.getElementById("svx-home-launcher"),
      arena: document.getElementById("svx-subject-arena"),
      tuition: document.getElementById("svx-pocket-tuition"),
      study: document.getElementById("svx-sec-study")
    };

    Object.keys(sections).forEach(key => {
      if (sections[key]) {
        sections[key].style.display = (key === sec) ? "block" : "none";
      }
    });
    const homeBox = document.getElementById("svx-home-launcher");

    if (homeBox && homeBox.parentElement) {
      Array.from(homeBox.parentElement.children).forEach(el => {
        if (el.id && el.id.startsWith("svx-sec-")) return;
        if (el.id === "svx-pro-dock" || el.id === "svx-scroll-arrows") return;
        el.style.display = (sec === "home") ? "" : "none";
      });
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (!window._svxNavBound) {
    window._svxNavBound = true;
    document.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-open]");
      if (btn) openSection(btn.dataset.open);
    });
  }

  const startHash = (window.location.hash || "").replace("#", "").toLowerCase();
  if (startHash === "arena" || startHash === "tuition" || startHash === "study") {
    openSection(startHash);
  } else {
    openSection("home");
  }
  document.title = "SHERVEXION AI — Smart Study, Tuition & Brain Gym";
}


  window.addEventListener("load", () => setTimeout(initFinalCleanApp, 900));
  setTimeout(initFinalCleanApp, 1500);
})();

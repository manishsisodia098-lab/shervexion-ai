(function () {
  if (typeof document === "undefined") return;

  function bootShervexionPro() {
    if (document.getElementById("svx-pro-dock")) return;

    // 1. Keep Original Clean White & Royal Blue Theme (Zero Dark Theme Override)
    const style = document.createElement("style");
    style.textContent = `
      html, body {
        overscroll-behavior-y: none !important;
        overflow-x: hidden !important;
        padding-bottom: 85px !important;
      }
      #svx-super-app {
        max-width: 740px;
        margin: 16px auto;
        padding: 16px;
        background: #ffffff;
        color: #0f172a;
        border-radius: 18px;
        border: 1.5px solid #cbd5e1;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
        font-family: system-ui, -apple-system, sans-serif;
      }
      .svx-top-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid #e2e8f0;
        padding-bottom: 12px;
        margin-bottom: 14px;
      }
      .svx-brand-badge {
        font-size: 15px;
        font-weight: 800;
        color: #1d4ed8;
      }
      .svx-streak {
        background: #eff6ff;
        color: #1d4ed8;
        border: 1px solid #bfdbfe;
        padding: 5px 12px;
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
      }
      .svx-menu-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 7px;
        margin-bottom: 14px;
      }
      .svx-m-btn {
        background: #f8fafc;
        color: #1e293b;
        border: 1px solid #cbd5e1;
        padding: 9px 5px;
        border-radius: 10px;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        touch-action: manipulation;
      }
      .svx-m-btn.active {
        background: #2563eb;
        color: #ffffff;
        border-color: #1d4ed8;
      }
      .svx-view { display: none; }
      .svx-view.active { display: block; }
      .svx-card {
        background: #f8fafc;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 14px;
      }
      .svx-action-btn {
        background: #2563eb;
        color: #fff;
        border: none;
        padding: 10px 14px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 700;
        margin: 4px 2px;
        cursor: pointer;
        touch-action: manipulation;
      }
      .svx-action-btn.sec { background: #e2e8f0; color: #0f172a; }
      .svx-action-btn.red { background: #dc2626; color: #fff; }
      .svx-field {
        width: 100%;
        background: #ffffff;
        color: #0f172a;
        border: 1px solid #cbd5e1;
        border-radius: 10px;
        padding: 10px;
        font-size: 13px;
        margin-bottom: 10px;
        box-sizing: border-box;
      }
      .svx-opt-btn {
        display: block;
        width: 100%;
        text-align: left;
        background: #ffffff;
        color: #0f172a;
        border: 1px solid #cbd5e1;
        padding: 10px 12px;
        border-radius: 10px;
        margin-bottom: 8px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
      }
      .svx-opt-btn.correct { background: #dcfce7; border-color: #16a34a; color: #14532d; }
      .svx-opt-btn.wrong { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
      .svx-flashcard {
        background: #ffffff;
        border: 2px dashed #2563eb;
        border-radius: 14px;
        padding: 20px 14px;
        text-align: center;
        font-size: 15px;
        font-weight: 700;
        min-height: 90px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        margin-bottom: 10px;
      }
      .svx-goal-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: #ffffff;
        border: 1px solid #e2e8f0;
        padding: 9px 12px;
        border-radius: 10px;
        margin-bottom: 7px;
        font-size: 13px;
      }
      /* Clean Light Bottom Dock Matching Original UI */
      #svx-pro-dock {
        position: fixed;
        bottom: 0;
        left: 0;
        right: 0;
        height: 64px;
        background: #ffffff;
        border-top: 1.5px solid #cbd5e1;
        box-shadow: 0 -4px 16px rgba(0,0,0,0.06);
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        z-index: 2147483647;
      }
      .svx-dock-tab {
        background: transparent;
        border: none;
        color: #475569;
        font-size: 11px;
        font-weight: 700;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        cursor: pointer;
      }
      .svx-dock-tab.active-dock {
        background: #eff6ff;
        color: #2563eb;
        border-top: 2.5px solid #2563eb;
      }
      .svx-dock-tab i { font-style: normal; font-size: 18px; }
    `;
    document.head.appendChild(style);

    // 2. Build 10-Feature All-in-One Study & Growth Hub
    const streak = Number(localStorage.getItem("svx_streak") || 1);
    const appBox = document.createElement("div");
    appBox.id = "svx-super-app";
    appBox.innerHTML = `
      <div class="svx-top-bar">
        <div class="svx-brand-badge">⚡ SHERVEXION AI — ALL-IN-ONE STUDY SUITE</div>
        <div class="svx-streak" id="svx-streak-val">🔥 ${streak} Day Streak</div>
      </div>

      <div class="svx-menu-grid">
        <button type="button" class="svx-m-btn active" data-svx-tab="quiz">🧠 MCQ Practice</button>
        <button type="button" class="svx-m-btn" data-svx-tab="topper">✍️ Topper Answer</button>
        <button type="button" class="svx-m-btn" data-svx-tab="summary">📝 Cheat-Sheet</button>
        <button type="button" class="svx-m-btn" data-svx-tab="flash">🃏 Flashcards</button>
        <button type="button" class="svx-m-btn" data-svx-tab="formulas">📐 Formula Bank</button>
        <button type="button" class="svx-m-btn" data-svx-tab="timer">⏱️ Focus Timer</button>
        <button type="button" class="svx-m-btn" data-svx-tab="goals">✅ Study Goals</button>
        <button type="button" class="svx-m-btn" data-svx-tab="calc">🧮 Marks Calc</button>
        <button type="button" class="svx-m-btn" data-svx-tab="vision">🚀 Roadmap</button>
      </div>

      <!-- 1. Multi-Subject MCQ Practice -->
      <div class="svx-view active" id="svx-view-quiz">
        <div class="svx-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <select class="svx-field" id="svx-q-sub" style="width:auto;margin:0;padding:6px 10px;font-weight:700;">
              <option value="all">All Subjects (Mix)</option>
              <option value="sci">Science (Physics/Chem/Bio)</option>
              <option value="math">Mathematics</option>
              <option value="eng">English Grammar & Vocab</option>
            </select>
            <span style="font-size:12px;font-weight:800;color:#2563eb;" id="svx-q-score">Score: 0</span>
          </div>
          <div id="svx-q-text" style="font-size:14px;font-weight:700;margin-bottom:10px;line-height:1.5;"></div>
          <div id="svx-q-options"></div>
          <div id="svx-q-exp" style="font-size:12px;color:#15803d;font-weight:600;margin-top:8px;display:none;"></div>
          <button type="button" class="svx-action-btn" id="svx-next-q" style="margin-top:10px;width:100%;">Next Question →</button>
        </div>
      </div>

      <!-- 2. Topper Answer Improver -->
      <div class="svx-view" id="svx-view-topper">
        <div class="svx-card">
          <div style="font-size:13px;font-weight:700;color:#1d4ed8;margin-bottom:6px;">Board Exam Topper Answer Formatter</div>
          <textarea class="svx-field" id="svx-ans-in" rows="3" placeholder="Apna simple answer likho (e.g. Photosynthesis is the process by which green plants make food using sunlight, water and carbon dioxide.)"></textarea>
          <button type="button" class="svx-action-btn" id="svx-format-ans" style="width:100%;">✨ Convert to Topper Exam Format</button>
          <div id="svx-ans-out" style="margin-top:10px;font-size:13px;line-height:1.6;background:#fff;padding:10px;border-radius:10px;border:1px solid #e2e8f0;display:none;"></div>
        </div>
      </div>

      <!-- 3. 1-Click Cheat-Sheet & Summary Maker -->
      <div class="svx-view" id="svx-view-summary">
        <div class="svx-card">
          <div style="font-size:13px;font-weight:700;color:#1d4ed8;margin-bottom:6px;">1-Click Exam Key Points Extractor</div>
          <textarea class="svx-field" id="svx-notes-in" rows="4" placeholder="Lamba paragraph ya chapter notes paste karo..."></textarea>
          <button type="button" class="svx-action-btn" id="svx-make-points" style="width:100%;">📌 Extract Top 5 Exam Points</button>
          <div id="svx-notes-out" style="margin-top:10px;font-size:13px;line-height:1.6;"></div>
        </div>
      </div>

      <!-- 4. Smart Memory Flashcards -->
      <div class="svx-view" id="svx-view-flash">
        <div class="svx-card">
          <div style="font-size:12px;color:#64748b;margin-bottom:6px;text-align:center;">Card par tap karke Answer dekho (Flip)</div>
          <div class="svx-flashcard" id="svx-fc-box">Tap to load flashcard</div>
          <button type="button" class="svx-action-btn" id="svx-fc-next" style="width:100%;">Next Flashcard →</button>
        </div>
      </div>

      <!-- 5. Formula & Concept Bank -->
      <div class="svx-view" id="svx-view-formulas">
        <div class="svx-card">
          <select class="svx-field" id="svx-f-select">
            <option value="math">Maths: Algebra, Geometry & Trigonometry</option>
            <option value="sci">Science: Physics & Chemistry Formulas</option>
            <option value="topper">Exam Presentation & Time Management</option>
          </select>
          <div id="svx-f-box" style="font-size:13px;line-height:1.7;"></div>
        </div>
      </div>

      <!-- 6. 25-Min Deep Focus Timer -->
      <div class="svx-view" id="svx-view-timer">
        <div class="svx-card" style="text-align:center;">
          <div style="font-size:12px;color:#64748b;font-weight:700;">25-MINUTE DEEP STUDY SESSION</div>
          <div id="svx-timer-clock" style="font-size:42px;font-weight:900;color:#2563eb;margin:8px 0 12px;">25:00</div>
          <button type="button" class="svx-action-btn" id="svx-t-start">▶ Start</button>
          <button type="button" class="svx-action-btn sec" id="svx-t-pause">⏸ Pause</button>
          <button type="button" class="svx-action-btn red" id="svx-t-reset">↺ Reset</button>
        </div>
      </div>

      <!-- 7. Daily Study Goals -->
      <div class="svx-view" id="svx-view-goals">
        <div class="svx-card">
          <div style="display:flex;gap:6px;margin-bottom:10px;">
            <input class="svx-field" id="svx-g-input" style="margin:0;" placeholder="Aaj ka study goal likho..." />
            <button type="button" class="svx-action-btn" id="svx-g-add" style="margin:0;">Add</button>
          </div>
          <div id="svx-g-list"></div>
        </div>
      </div>

      <!-- 8. Exam Percentage & Target Calculator -->
      <div class="svx-view" id="svx-view-calc">
        <div class="svx-card">
          <div style="font-size:13px;font-weight:700;color:#1d4ed8;margin-bottom:8px;">Exam Percentage Calculator</div>
          <input type="number" class="svx-field" id="svx-m-got" placeholder="Total Marks Obtained (e.g. 425)" />
          <input type="number" class="svx-field" id="svx-m-max" placeholder="Maximum Marks (e.g. 500)" />
          <button type="button" class="svx-action-btn" id="svx-m-calc" style="width:100%;">Calculate Percentage</button>
          <div id="svx-m-res" style="margin-top:10px;font-size:14px;font-weight:800;color:#15803d;text-align:center;"></div>
        </div>
      </div>

      <!-- 9. Future Vision Roadmap -->
      <div class="svx-view" id="svx-view-vision">
        <div class="svx-card">
          <div style="color:#1d4ed8;font-weight:800;font-size:14px;margin-bottom:6px;">COMING SOON — FUTURE ROADMAP</div>
          <div style="font-size:13px;line-height:1.6;">
            • <b>AI Career Guidance Navigator:</b> Stream selection & future skill paths.<br>
            • <b>Personal Growth & Discipline System:</b> Habit tracking & confidence mastery.
          </div>
        </div>
      </div>
    `;

    const target = document.querySelector(".container") || document.body;
    target.insertBefore(appBox, target.firstChild);

    // 3. Inject Working Bottom Dock (Works on BOTH index.html and studio.html)
    const dock = document.createElement("div");
    dock.id = "svx-pro-dock";
    dock.innerHTML = `
      <button type="button" class="svx-dock-tab active-dock" data-dock="top"><i>🏠</i>Home</button>
      <button type="button" class="svx-dock-tab" data-dock="hub"><i>⚡</i>Study Tools</button>
      <button type="button" class="svx-dock-tab" data-dock="english"><i>🗣️</i>English AI</button>
      <button type="button" class="svx-dock-tab" data-dock="studio"><i>🚀</i>Workspace</button>
    `;
    document.body.appendChild(dock);

    // MCQ Question Bank
    const allMcqs = [
      { sub: "sci", q: "What is the SI unit of Electric Current?", opts: ["Volt", "Ampere", "Ohm", "Watt"], ans: 1, exp: "Ampere (A) is the SI unit of electric current." },
      { sub: "sci", q: "Which gas is absorbed by plants during photosynthesis?", opts: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], ans: 2, exp: "Plants absorb CO₂ to produce glucose and oxygen." },
      { sub: "sci", q: "What is the chemical formula of Sulphuric Acid?", opts: ["HCl", "H₂SO₄", "HNO₃", "NaOH"], ans: 1, exp: "H₂SO₄ is Sulphuric Acid." },
      { sub: "math", q: "If 2x + 5 = 15, what is x?", opts: ["10", "5", "7.5", "20"], ans: 1, exp: "2x = 10 → x = 5." },
      { sub: "math", q: "What is the value of (a + b)²?", opts: ["a² + b²", "a² - 2ab + b²", "a² + 2ab + b²", "2a + 2b"], ans: 2, exp: "(a + b)² = a² + 2ab + b²." },
      { sub: "eng", q: "Choose the grammatically correct sentence:", opts: ["She don't like tea.", "She doesn't likes tea.", "She doesn't like tea.", "She not like tea."], ans: 2, exp: "Use 'doesn't + base verb' with singular subjects." },
      { sub: "eng", q: "Synonym of 'Courage' is:", opts: ["Fear", "Bravery", "Weakness", "Doubt"], ans: 1, exp: "Bravery means courage." }
    ];
    let qIdx = 0;
    let score = 0;
    let currentFiltered = allMcqs;

    function loadMCQ() {
      const subVal = document.getElementById("svx-q-sub").value;
      currentFiltered = subVal === "all" ? allMcqs : allMcqs.filter(m => m.sub === subVal);
      const item = currentFiltered[qIdx % currentFiltered.length];
      document.getElementById("svx-q-text").textContent = item.q;
      const expEl = document.getElementById("svx-q-exp");
      expEl.style.display = "none";
      expEl.textContent = "💡 " + item.exp;
      document.getElementById("svx-q-options").innerHTML = item.opts.map((opt, idx) =>
        `<button type="button" class="svx-opt-btn" data-opt-idx="${idx}">${opt}</button>`
      ).join("");
    }
    loadMCQ();
    document.getElementById("svx-q-sub").addEventListener("change", () => { qIdx = 0; loadMCQ(); });

    // Flashcards Data
    const cards = [
      { q: "Q: What is Newton's 1st Law (Inertia)?", a: "Ans: An object stays at rest or in uniform motion unless acted upon by an external force." },
      { q: "Q: Formula for Area of a Circle?", a: "Ans: Area = πr² (where r is the radius)." },
      { q: "Q: What is Osmosis?", a: "Ans: Movement of water molecules from higher concentration to lower concentration through a semi-permeable membrane." },
      { q: "Q: Active vs Passive Voice tip?", a: "Ans: In Passive Voice, always use the 3rd form of the verb (V3) + 'by'." }
    ];
    let fcIdx = 0;
    let fcFlipped = false;
    const fcBox = document.getElementById("svx-fc-box");
    fcBox.textContent = cards[0].q;

    // Formula Bank
    const formulaMap = {
      math: "• (a + b)² = a² + 2ab + b²<br>• a² - b² = (a + b)(a - b)<br>• Circle Area = πr² | Circumference = 2πr<br>• Pythagoras: H² = P² + B²<br>• sin²θ + cos²θ = 1",
      sci: "• Force: F = m × a<br>• Ohm's Law: V = I × R<br>• Power: P = V × I<br>• Density = Mass / Volume<br>• Glucose: C₆H₁₂O₆ | Salt: NaCl",
      topper: "• Har answer ko 3–4 chhote bullet points mein likho.<br>• Important keywords ko underline karo.<br>• Maths/Science mein given data aur formula box mein likho."
    };
    document.getElementById("svx-f-box").innerHTML = formulaMap.math;
    document.getElementById("svx-f-select").addEventListener("change", function () {
      document.getElementById("svx-f-box").innerHTML = formulaMap[this.value];
    });

    // Timer State
    let secs = 25 * 60;
    let tInterval = null;
    function updateClockUI() {
      const m = String(Math.floor(secs / 60)).padStart(2, "0");
      const s = String(secs % 60).padStart(2, "0");
      document.getElementById("svx-timer-clock").textContent = `${m}:${s}`;
    }

    // Goals State
    let goals = JSON.parse(localStorage.getItem("svx_goals") || "[]");
    function paintGoals() {
      const list = document.getElementById("svx-g-list");
      if (!goals.length) {
        list.innerHTML = `<div style="font-size:12px;color:#64748b;">Koi goal add nahi hai. Upar apna target likh kar Add dabao!</div>`;
        return;
      }
      list.innerHTML = goals.map((g, i) => `
        <div class="svx-goal-row">
          <span style="text-decoration:${g.done ? 'line-through' : 'none'};color:${g.done ? '#94a3b8' : '#0f172a'}">${g.text}</span>
          <div>
            <button type="button" class="svx-action-btn" style="padding:4px 9px;font-size:11px;" data-g-toggle="${i}">${g.done ? 'Undo' : '✓'}</button>
            <button type="button" class="svx-action-btn red" style="padding:4px 9px;font-size:11px;" data-g-del="${i}">✕</button>
          </div>
        </div>
      `).join("");
    }
    paintGoals();

    // 4. Bulletproof Global Click Handler
    document.addEventListener("click", function (e) {
      // Top Suite Tabs
      const tabBtn = e.target.closest("[data-svx-tab]");
      if (tabBtn) {
        document.querySelectorAll(".svx-m-btn").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".svx-view").forEach(v => v.classList.remove("active"));
        tabBtn.classList.add("active");
        const view = document.getElementById("svx-view-" + tabBtn.dataset.svxTab);
        if (view) view.classList.add("active");
        return;
      }

      // Bottom Dock Navigation (Real Action on Every Tap)
      const dockBtn = e.target.closest("[data-dock]");
      if (dockBtn) {
        document.querySelectorAll(".svx-dock-tab").forEach(d => d.classList.remove("active-dock"));
        dockBtn.classList.add("active-dock");
        const dest = dockBtn.dataset.dock;
        if (dest === "top") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (dest === "hub") {
          appBox.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (dest === "english") {
          const eng = Array.from(document.querySelectorAll("div, section, button")).find(el => el.textContent && el.textContent.includes("Spoken English"));
          if (eng) {
            eng.scrollIntoView({ behavior: "smooth", block: "center" });
            const inp = eng.querySelector("textarea, input");
            if (inp) inp.focus();
          } else {
            window.location.href = "index.html";
          }
        } else if (dest === "studio") {
          if (window.location.pathname.includes("studio.html")) {
            window.location.href = "index.html";
          } else {
            window.location.href = "studio.html";
          }
        }
        return;
      }

           // MCQ Option Click
      const optBtn = e.target.closest("[data-opt-idx]");
      if (optBtn) {
        const chosen = Number(optBtn.dataset.optIdx);
        const correct = currentFiltered[qIdx % currentFiltered.length].ans;
        document.querySelectorAll("[data-opt-idx]").forEach(b => (b.disabled = true));
        if (chosen === correct) {
          optBtn.classList.add("correct");
          score++;
          document.getElementById("svx-q-score").textContent = "Score: " + score;
        } else {
          optBtn.classList.add("wrong");
          const rightBtn = document.querySelector(`[data-opt-idx="${correct}"]`);
          if (rightBtn) rightBtn.classList.add("correct");
        }
        document.getElementById("svx-q-exp").style.display = "block";
        return;
      }

      if (e.target.id === "svx-next-q") {
        qIdx++;
        loadMCQ();
        return;
      }

      // Topper Answer Formatter
      if (e.target.id === "svx-format-ans") {
        const txt = document.getElementById("svx-ans-in").value.trim();
        const out = document.getElementById("svx-ans-out");
        if (!txt) {
          out.style.display = "block";
          out.innerHTML = `<span style="color:#dc2626;">Pehle apna answer upar likhein!</span>`;
          return;
        }
        const parts = txt.split(/[.।!?]+/).map(s => s.trim()).filter(Boolean);
        out.style.display = "block";
        out.innerHTML = `
          <div style="font-weight:800;color:#1d4ed8;margin-bottom:4px;">📌 Definition & Key Concept:</div>
          <div style="margin-bottom:6px;">${parts[0]}.</div>
          <div style="font-weight:800;color:#1d4ed8;margin-bottom:4px;">📌 Key Points (Exam Ready):</div>
          ${parts.map(p => `<div>• ${p}.</div>`).join("")}
        `;
        return;
      }

      // Cheat-Sheet Extractor
      if (e.target.id === "svx-make-points") {
        const raw = document.getElementById("svx-notes-in").value.trim();
        const out = document.getElementById("svx-notes-out");
        if (!raw) {
          out.innerHTML = `<span style="color:#dc2626;">Pehle upar box mein text paste karein!</span>`;
          return;
        }
        const sentences = raw.split(/[.।!?]+/).map(s => s.trim()).filter(s => s.length > 10).slice(0, 5);
        out.innerHTML = `<div style="color:#1d4ed8;font-weight:800;margin-bottom:6px;">📌 Top Exam Revision Points:</div>` +
          sentences.map((s, idx) => `<div><b>${idx + 1}.</b> ${s}.</div>`).join("");
        return;
      }

      // Flashcards Flip & Next
      if (e.target.id === "svx-fc-box") {
        fcFlipped = !fcFlipped;
        const c = cards[fcIdx % cards.length];
        fcBox.textContent = fcFlipped ? c.a : c.q;
        fcBox.style.background = fcFlipped ? "#eff6ff" : "#ffffff";
        return;
      }
      if (e.target.id === "svx-fc-next") {
        fcIdx++;
        fcFlipped = false;
        fcBox.style.background = "#ffffff";
        fcBox.textContent = cards[fcIdx % cards.length].q;
        return;
      }

      // Timer Controls
      if (e.target.id === "svx-t-start") {
        if (!tInterval) {
          tInterval = setInterval(() => {
            if (secs > 0) {
              secs--;
              updateClockUI();
            } else {
              clearInterval(tInterval);
              tInterval = null;
              const nextS = Number(localStorage.getItem("svx_streak") || 1) + 1;
              localStorage.setItem("svx_streak", nextS);
              document.getElementById("svx-streak-val").textContent = `🔥 ${nextS} Day Streak`;
              alert("🎉 25-Min Study Session Complete! Streak +1!");
            }
          }, 1000);
        }
        return;
      }
      if (e.target.id === "svx-t-pause") {
        clearInterval(tInterval);
        tInterval = null;
        return;
      }
      if (e.target.id === "svx-t-reset") {
        clearInterval(tInterval);
        tInterval = null;
        secs = 25 * 60;
        updateClockUI();
        return;
      }

      // Goals Add / Toggle / Delete
      if (e.target.id === "svx-g-add") {
        const inp = document.getElementById("svx-g-input");
        if (!inp.value.trim()) return;
        goals.push({ text: inp.value.trim(), done: false });
        localStorage.setItem("svx_goals", JSON.stringify(goals));
        inp.value = "";
        paintGoals();
        return;
      }
      const tog = e.target.closest("[data-g-toggle]");
      if (tog) {
        const idx = Number(tog.dataset.gToggle);
        goals[idx].done = !goals[idx].done;
        localStorage.setItem("svx_goals", JSON.stringify(goals));
        paintGoals();
        return;
      }
      const del = e.target.closest("[data-g-del]");
      if (del) {
        const idx = Number(del.dataset.gDel);
        goals.splice(idx, 1);
        localStorage.setItem("svx_goals", JSON.stringify(goals));
        paintGoals();
        return;
      }

      // Marks Calculator
      if (e.target.id === "svx-m-calc") {
        const got = Number(document.getElementById("svx-m-got").value);
        const max = Number(document.getElementById("svx-m-max").value);
        const res = document.getElementById("svx-m-res");
        if (!got || !max || max <= 0) {
          res.style.color = "#dc2626";
          res.textContent = "Sahi marks enter karein!";
          return;
        }
        const pct = ((got / max) * 100).toFixed(2);
        res.style.color = "#15803d";
        res.textContent = `Your Score: ${pct}% (${pct >= 75 ? "Distinction! 🌟" : pct >= 60 ? "First Division 👍" : "Keep Improving 💪"})`;
        return;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootShervexionPro);
  } else {
    bootShervexionPro();
  }
  setTimeout(bootShervexionPro, 600);
})();
 
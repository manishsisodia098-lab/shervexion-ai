(function () {
  if (typeof document === "undefined") return;

  function bootBrainGame() {
    if (document.getElementById("svx-brain-gym")) return;

    const suite = document.getElementById("svx-super-app") || document.querySelector(".container") || document.body;

    const gym = document.createElement("div");
    gym.id = "svx-brain-gym";
    gym.style.cssText = `
      max-width: 740px;
      margin: 16px auto;
      padding: 16px;
      background: #ffffff;
      color: #0f172a;
      border-radius: 18px;
      border: 1.5px solid #93c5fd;
      box-shadow: 0 8px 24px rgba(37, 99, 235, 0.08);
      font-family: system-ui, -apple-system, sans-serif;
    `;

    gym.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:10px;margin-bottom:12px;">
        <div style="font-size:15px;font-weight:800;color:#1d4ed8;">🎮 SHERVEXION BRAIN & MATH GYM</div>
        <div id="svx-bg-best" style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:800;">
          🏆 Best: ${localStorage.getItem("svx_math_best") || 0}
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-bottom:12px;">
        <button type="button" class="svx-m-btn active" data-bg-tab="speed">⚡ Speed Math</button>
        <button type="button" class="svx-m-btn" data-bg-tab="iq">🧩 IQ Pattern</button>
        <button type="button" class="svx-m-btn" data-bg-tab="word">🔤 Word Master</button>
      </div>

      <!-- GAME 1: 60s Speed Math -->
      <div class="svx-bg-panel" id="bg-panel-speed">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;text-align:center;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">
            <span id="bg-timer">⏱️ Time: 60s</span>
            <span id="bg-score" style="color:#16a34a;">Score: 0</span>
          </div>
          <div id="bg-math-q" style="font-size:28px;font-weight:900;color:#1d4ed8;margin:10px 0;">Ready?</div>
          <div style="display:flex;gap:8px;max-width:320px;margin:0 auto;">
            <input type="number" id="bg-math-ans" class="svx-field" style="margin:0;text-align:center;font-size:16px;font-weight:700;" placeholder="Answer..." />
            <button type="button" class="svx-action-btn" id="bg-math-sub" style="margin:0;">Check</button>
          </div>
          <button type="button" class="svx-action-btn" id="bg-math-start" style="margin-top:10px;width:100%;">▶ Start 60s Challenge</button>
          <div id="bg-math-msg" style="font-size:12px;font-weight:700;margin-top:8px;"></div>
        </div>
      </div>

      <!-- GAME 2: IQ Number Pattern -->
      <div class="svx-bg-panel" id="bg-panel-iq" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;text-align:center;">
          <div style="font-size:12px;color:#64748b;font-weight:700;">Agla Number Kya Aayega? (Brain Teaser)</div>
          <div id="bg-iq-q" style="font-size:22px;font-weight:900;color:#0f172a;margin:12px 0;">2, 4, 8, 16, ?</div>
          <div style="display:flex;gap:8px;max-width:320px;margin:0 auto;">
            <input type="number" id="bg-iq-ans" class="svx-field" style="margin:0;text-align:center;font-weight:700;" placeholder="?" />
            <button type="button" class="svx-action-btn" id="bg-iq-check" style="margin:0;">Submit</button>
          </div>
          <div id="bg-iq-msg" style="font-size:12px;font-weight:700;margin-top:8px;"></div>
          <button type="button" class="svx-action-btn sec" id="bg-iq-next" style="margin-top:8px;width:100%;">Next Puzzle →</button>
        </div>
      </div>

      <!-- GAME 3: English Word Scramble -->
      <div class="svx-bg-panel" id="bg-panel-word" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;text-align:center;">
          <div style="font-size:12px;color:#64748b;font-weight:700;" id="bg-word-hint">Hint: A person who studies</div>
          <div id="bg-word-q" style="font-size:24px;font-weight:900;letter-spacing:4px;color:#1d4ed8;margin:10px 0;">T U D E N T S</div>
          <div style="display:flex;gap:8px;max-width:320px;margin:0 auto;">
            <input type="text" id="bg-word-ans" class="svx-field" style="margin:0;text-align:center;font-weight:700;text-transform:uppercase;" placeholder="Sahi Spelling..." />
            <button type="button" class="svx-action-btn" id="bg-word-check" style="margin:0;">Check</button>
          </div>
          <div id="bg-word-msg" style="font-size:12px;font-weight:700;margin-top:8px;"></div>
          <button type="button" class="svx-action-btn sec" id="bg-word-next" style="margin-top:8px;width:100%;">Next Word →</button>
        </div>
      </div>
    `;

    suite.insertAdjacentElement("afterend", gym);

    // Speed Math State
    let mScore = 0, mTime = 60, mRight = 0, mTimer = null, mPlaying = false;
    function newMathQ() {
      const ops = ["+", "-", "×"];
      const op = ops[Math.floor(Math.random() * ops.length)];
      let a = Math.floor(Math.random() * 20) + 5;
      let b = Math.floor(Math.random() * 12) + 2;
      if (op === "-" && b > a) [a, b] = [b, a];
      mRight = op === "+" ? a + b : op === "-" ? a - b : a * b;
      document.getElementById("bg-math-q").textContent = `${a} ${op} ${b} = ?`;
      const inp = document.getElementById("bg-math-ans");
      inp.value = "";
      inp.focus();
    }

    // IQ Pattern Bank
    const iqList = [
      { q: "2, 4, 8, 16, ?", ans: 32, hint: "Har baar 2 se multiply ho raha hai!" },
      { q: "5, 10, 20, 35, ?", ans: 55, hint: "+5, +10, +15, +20 badh raha hai!" },
      { q: "1, 4, 9, 16, 25, ?", ans: 36, hint: "Square numbers: 1², 2², 3², 4², 5², 6²!" },
      { q: "100, 90, 81, 73, ?", ans: 66, hint: "-10, -9, -8, -7 kam ho raha hai!" },
      { q: "3, 6, 12, 24, ?", ans: 48, hint: "Double ho raha hai!" }
    ];
    let iqIdx = 0;

    // Word Scramble Bank
    const words = [
      { scram: "T U D E N T S", word: "STUDENT", hint: "Hint: A person who studies in school/college" },
      { scram: "C I E N S C E", word: "SCIENCE", hint: "Hint: Subject of Physics, Chemistry & Biology" },
      { scram: "U C C E S S S", word: "SUCCESS", hint: "Hint: Achieving your big goal" },
      { scram: "K O W N L E D G E", word: "KNOWLEDGE", hint: "Hint: Power gained through learning" },
      { scram: "F O C U S", word: "FOCUS", hint: "Hint: Deep concentration on one task" }
    ];
    let wIdx = 0;

    document.addEventListener("click", function (e) {
      // Switch Game Tabs
      const bgTab = e.target.closest("[data-bg-tab]");
      if (bgTab) {
        gym.querySelectorAll("[data-bg-tab]").forEach(b => b.classList.remove("active"));
        gym.querySelectorAll(".svx-bg-panel").forEach(p => (p.style.display = "none"));
        bgTab.classList.add("active");
        document.getElementById("bg-panel-" + bgTab.dataset.bgTab).style.display = "block";
        return;
      }

      // Speed Math Start
      if (e.target.id === "bg-math-start") {
        clearInterval(mTimer);
        mScore = 0;
        mTime = 60;
        mPlaying = true;
        document.getElementById("bg-score").textContent = "Score: 0";
        document.getElementById("bg-math-msg").textContent = "";
        newMathQ();
        mTimer = setInterval(() => {
          mTime--;
          document.getElementById("bg-timer").textContent = `⏱️ Time: ${mTime}s`;
          if (mTime <= 0) {
            clearInterval(mTimer);
            mPlaying = false;
            document.getElementById("bg-math-q").textContent = `Time Up! Score: ${mScore}`;
            const best = Number(localStorage.getItem("svx_math_best") || 0);
            if (mScore > best) {
              localStorage.setItem("svx_math_best", mScore);
              document.getElementById("svx-bg-best").textContent = `🏆 Best: ${mScore}`;
            }
          }
        }, 1000);
        return;
      }

      // Speed Math Check
      if (e.target.id === "bg-math-sub") {
        if (!mPlaying) return;
        const val = Number(document.getElementById("bg-math-ans").value);
        const msg = document.getElementById("bg-math-msg");
        if (val === mRight) {
          mScore += 10;
          document.getElementById("bg-score").textContent = `Score: ${mScore}`;
          msg.style.color = "#16a34a";
          msg.textContent = "✅ Sahi Jawab! +10";
          newMathQ();
        } else {
          msg.style.color = "#dc2626";
          msg.textContent = `❌ Galat! Sahi jawab ${mRight} tha`;
          newMathQ();
        }
        return;
      }

      // IQ Check & Next
      if (e.target.id === "bg-iq-check") {
        const cur = iqList[iqIdx % iqList.length];
        const val = Number(document.getElementById("bg-iq-ans").value);
        const msg = document.getElementById("bg-iq-msg");
        if (val === cur.ans) {
          msg.style.color = "#16a34a";
          msg.textContent = `🎉 Shabash! Ekdam Sahi (${cur.hint})`;
        } else {
          msg.style.color = "#dc2626";
          msg.textContent = `❌ Sahi jawab ${cur.ans} hai. (${cur.hint})`;
        }
        return;
      }
      if (e.target.id === "bg-iq-next") {
        iqIdx++;
        document.getElementById("bg-iq-q").textContent = iqList[iqIdx % iqList.length].q;
        document.getElementById("bg-iq-ans").value = "";
        document.getElementById("bg-iq-msg").textContent = "";
        return;
      }

      // Word Check & Next
      if (e.target.id === "bg-word-check") {
        const cur = words[wIdx % words.length];
        const val = document.getElementById("bg-word-ans").value.trim().toUpperCase();
        const msg = document.getElementById("bg-word-msg");
        if (val === cur.word) {
          msg.style.color = "#16a34a";
          msg.textContent = `🎉 Correct! Spelling: ${cur.word}`;
        } else {
          msg.style.color = "#dc2626";
          msg.textContent = `❌ Galat! Sahi word "${cur.word}" hai.`;
        }
        return;
      }
      if (e.target.id === "bg-word-next") {
        wIdx++;
        const nextW = words[wIdx % words.length];
        document.getElementById("bg-word-q").textContent = nextW.scram;
        document.getElementById("bg-word-hint").textContent = nextW.hint;
        document.getElementById("bg-word-ans").value = "";
        document.getElementById("bg-word-msg").textContent = "";
        return;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootBrainGame);
  } else {
    bootBrainGame();
  }
  setTimeout(bootBrainGame, 800);
})();

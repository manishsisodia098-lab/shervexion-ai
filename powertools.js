(function () {
  if (typeof document === "undefined") return;

  function bootPowerTools() {
    if (document.getElementById("svx-power-tools")) return;

    const anchor = document.getElementById("svx-brain-gym") || document.getElementById("svx-super-app") || document.body;

    const box = document.createElement("div");
    box.id = "svx-power-tools";
    box.style.cssText = `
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

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:10px;margin-bottom:12px;">
        <div style="font-size:15px;font-weight:800;color:#1d4ed8;">🏆 STUDENT POWER & EXAM BOOSTER</div>
        <span style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;">PRO TOOLS</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin-bottom:12px;">
        <button type="button" class="svx-m-btn active" data-pt-tab="cert">🏅 Scholar Certificate</button>
        <button type="button" class="svx-m-btn" data-pt-tab="exam">📅 Exam Countdown</button>
        <button type="button" class="svx-m-btn" data-pt-tab="vocab">📖 Daily Vocab & Quote</button>
        <button type="button" class="svx-m-btn" data-pt-tab="sound">🎧 Focus Sound</button>
      </div>

      <!-- 1. Instant Certificate Generator -->
      <div class="svx-pt-panel" id="pt-panel-cert">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
          <input type="text" id="pt-cert-name" class="svx-field" placeholder="Apna Poora Naam likho (e.g. Rohan Sharma)..." />
          <input type="text" id="pt-cert-class" class="svx-field" placeholder="Class / Goal (e.g. Class 10th Topper)..." />
          <button type="button" class="svx-action-btn" id="pt-make-cert" style="width:100%;">✨ Generate Official Certificate</button>

          <div id="pt-cert-card" style="display:none;margin-top:14px;padding:18px;border:3px double #1d4ed8;border-radius:14px;background:linear-gradient(135deg,#ffffff,#eff6ff);text-align:center;">
            <div style="font-size:11px;font-weight:800;letter-spacing:1.5px;color:#2563eb;">SHERVEXION AI ACADEMY</div>
            <div style="font-size:18px;font-weight:900;color:#0f172a;margin:6px 0;">CERTIFICATE OF EXCELLENCE</div>
            <div style="font-size:12px;color:#475569;">This is proudly awarded to</div>
            <div id="pt-out-name" style="font-size:22px;font-weight:900;color:#1d4ed8;margin:6px 0;text-decoration:underline;"></div>
            <div id="pt-out-class" style="font-size:13px;font-weight:700;color:#1e293b;margin-bottom:8px;"></div>
            <div style="font-size:11px;color:#64748b;">For dedication in Smart Learning, Discipline & Brain Training.</div>
            <div style="margin-top:10px;font-size:11px;font-weight:800;color:#16a34a;">✔ Verified by SHERVEXION AI • Screenshot & Share!</div>
          </div>
        </div>
      </div>

      <!-- 2. Exam Countdown & Target Planner -->
      <div class="svx-pt-panel" id="pt-panel-exam" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
          <div style="font-size:12px;font-weight:700;color:#475569;margin-bottom:6px;">Apne Exam ki Date chuno:</div>
          <input type="date" id="pt-exam-date" class="svx-field" />
          <input type="number" id="pt-chapters" class="svx-field" placeholder="Kitne Chapters baaki hain? (e.g. 15)" />
          <button type="button" class="svx-action-btn" id="pt-calc-exam" style="width:100%;">Calculate Study Plan</button>
          <div id="pt-exam-res" style="margin-top:10px;font-size:13px;font-weight:700;color:#1d4ed8;line-height:1.6;"></div>
        </div>
      </div>

      <!-- 3. Daily English Vocab + Mindset Quote -->
      <div class="svx-pt-panel" id="pt-panel-vocab" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
          <div id="pt-vocab-box" style="font-size:14px;line-height:1.6;margin-bottom:10px;"></div>
          <button type="button" class="svx-action-btn" id="pt-next-vocab" style="width:100%;">Next Word & Quote →</button>
        </div>
      </div>

      <!-- 4. Focus Concentration Sound -->
      <div class="svx-pt-panel" id="pt-panel-sound" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;text-align:center;">
          <div style="font-size:13px;font-weight:700;color:#1d4ed8;margin-bottom:6px;">432Hz Deep Focus Study Wave</div>
          <div style="font-size:12px;color:#64748b;margin-bottom:12px;">Padhai ke waqt dhyan bhatakne se rokne ke liye soft focus tone on karein.</div>
          <button type="button" class="svx-action-btn" id="pt-sound-on">▶ Play Focus Wave</button>
          <button type="button" class="svx-action-btn red" id="pt-sound-off">⏹ Stop</button>
        </div>
      </div>
    `;

    anchor.insertAdjacentElement("afterend", box);

    // Vocab & Quote Bank
    const dailyList = [
      { word: "Perseverance (लगन / दृढ़ता)", ex: "Success comes to those who show perseverance every single day.", quote: "Chhote kadam roz uthao, ek din bada mukaam zaroor milega." },
      { word: "Clarity (स्पष्टता)", ex: "Writing short notes gives you complete clarity before exams.", quote: "Jo concept samajh aa gaya, wo kabhi nahi bhoolta." },
      { word: "Discipline (अनुशासन)", ex: "Discipline is choosing what you want most over what you want now.", quote: "Aaj ki mehnat kal ki azaadi aur kamyabi banegi." },
      { word: "Resilience (मुश्किलों से उबरने की शक्ति)", ex: "Every mistake in a mock test builds resilience for the final exam.", quote: "Galti se daro mat, har galti ek naya sabak deti hai." }
    ];
    let vIdx = 0;
    function showVocab() {
      const item = dailyList[vIdx % dailyList.length];
      document.getElementById("pt-vocab-box").innerHTML = `
        <div style="font-weight:800;color:#1d4ed8;">📘 Word of the Day: ${item.word}</div>
        <div style="font-size:13px;color:#334155;margin:4px 0;"><b>Example:</b> "${item.ex}"</div>
        <div style="margin-top:8px;padding:8px;background:#eff6ff;border-radius:8px;font-size:12.5px;font-weight:700;color:#1e40af;">🔥 Mindset: ${item.quote}</div>
      `;
    }
    showVocab();

    // Web Audio Focus Wave
    let audioCtx = null, osc = null, gainNode = null;

    document.addEventListener("click", function (e) {
      const tab = e.target.closest("[data-pt-tab]");
      if (tab) {
        box.querySelectorAll("[data-pt-tab]").forEach(b => b.classList.remove("active"));
        box.querySelectorAll(".svx-pt-panel").forEach(p => (p.style.display = "none"));
        tab.classList.add("active");
        document.getElementById("pt-panel-" + tab.dataset.ptTab).style.display = "block";
        return;
      }

      // Generate Certificate
      if (e.target.id === "pt-make-cert") {
        const name = document.getElementById("pt-cert-name").value.trim();
        const cls = document.getElementById("pt-cert-class").value.trim() || "Smart Learner";
        if (!name) {
          alert("Pehle apna naam likho bhai!");
          return;
        }
        document.getElementById("pt-out-name").textContent = name.toUpperCase();
        document.getElementById("pt-out-class").textContent = cls;
        document.getElementById("pt-cert-card").style.display = "block";
        return;
      }

      // Exam Countdown
      if (e.target.id === "pt-calc-exam") {
        const dVal = document.getElementById("pt-exam-date").value;
        const ch = Number(document.getElementById("pt-chapters").value) || 10;
        const res = document.getElementById("pt-exam-res");
        if (!dVal) {
          res.textContent = "Pehle exam ki date select karein!";
          return;
        }
        const diff = Math.ceil((new Date(dVal) - new Date()) / (1000 * 60 * 60 * 24));
        if (diff <= 0) {
          res.textContent = "Exam aa gaya hai! Ab sirf formulas aur key points revise karein.";
          return;
        }
        const perDay = (ch / diff).toFixed(1);
        res.innerHTML = `⏳ Exam mein <b>${diff} Din</b> bache hain.<br>📌 Target: Roz kam se kam <b>${perDay} chapters</b> padho aur revise karo!`;
        return;
      }

      // Next Vocab
      if (e.target.id === "pt-next-vocab") {
        vIdx++;
        showVocab();
        return;
      }

      // Focus Audio Start/Stop
      if (e.target.id === "pt-sound-on") {
        if (!audioCtx) {
          audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          osc = audioCtx.createOscillator();
          gainNode = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(432, audioCtx.currentTime);
          gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
          osc.connect(gainNode);
          gainNode.connect(audioCtx.destination);
          osc.start();
        }
        return;
      }
      if (e.target.id === "pt-sound-off") {
        if (osc) {
          osc.stop();
          osc.disconnect();
          audioCtx.close();
          osc = null;
          audioCtx = null;
        }
        return;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootPowerTools);
  } else {
    bootPowerTools();
  }
  setTimeout(bootPowerTools, 1100);
})();

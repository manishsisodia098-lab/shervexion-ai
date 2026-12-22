(function () {
  if (typeof document === "undefined") return;

  function bootPocketTuition() {
    if (document.getElementById("svx-pocket-tuition")) return;

    const anchor = document.getElementById("svx-super-app") || document.body;

    const box = document.createElement("div");
    box.id = "svx-pocket-tuition";
    box.style.cssText = `
      max-width: 740px;
      margin: 16px auto;
      padding: 16px;
      background: #ffffff;
      color: #0f172a;
      border-radius: 18px;
      border: 2px solid #2563eb;
      box-shadow: 0 10px 28px rgba(37, 99, 235, 0.12);
      font-family: system-ui, -apple-system, sans-serif;
    `;

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:10px;margin-bottom:12px;">
        <div style="font-size:15px;font-weight:900;color:#1d4ed8;">👨‍🏫 PERSONAL POCKET TUITION TEACHER</div>
        <span style="background:#dcfce7;color:#15803d;border:1px solid #86efac;padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;">ZERO TUITION MODE</span>
      </div>

      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:7px;margin-bottom:12px;">
        <button type="button" class="svx-m-btn active" data-tt-tab="notes">📚 Subject Notes & Q&A</button>
        <button type="button" class="svx-m-btn" data-tt-tab="hw">✍️ Daily Tuition Test</button>
        <button type="button" class="svx-m-btn" data-tt-tab="mistake">❌ Mistake Notebook</button>
        <button type="button" class="svx-m-btn" data-tt-tab="routine">⏰ Topper Timetable</button>
      </div>

      <!-- 1. Subject-Wise Easy Tuition Explanations -->
      <div class="svx-tt-panel" id="tt-panel-notes">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
          <select class="svx-field" id="tt-sub-select" style="font-weight:700;">
            <option value="sci">🔬 Science (Physics, Chemistry, Biology)</option>
            <option value="math">📐 Mathematics (All Key Concepts)</option>
            <option value="sst">🌍 Social Science (History, Civics, Geo)</option>
            <option value="eng">📖 English Grammar & Writing</option>
            <option value="hin">🇮🇳 Hindi Vyakaran & Lekhan</option>
          </select>
          <div id="tt-lesson-out" style="font-size:13.5px;line-height:1.7;color:#1e293b;"></div>
        </div>
      </div>

      <!-- 2. Daily Tuition Self-Test (Question + Hidden Model Answer) -->
      <div class="svx-tt-panel" id="tt-panel-hw" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
          <div style="font-size:12px;font-weight:800;color:#2563eb;margin-bottom:6px;">PEHLE COPY MEIN LIKHO, PHIR ANSWER MILAO:</div>
          <div id="tt-hw-q" style="font-size:14px;font-weight:800;margin-bottom:10px;line-height:1.5;"></div>
          <button type="button" class="svx-action-btn" id="tt-show-ans" style="width:100%;">👀 Show Teacher's Model Answer</button>
          <div id="tt-hw-ans" style="display:none;margin-top:10px;padding:10px;background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;font-size:13px;line-height:1.6;"></div>
          <button type="button" class="svx-action-btn sec" id="tt-next-hw" style="margin-top:8px;width:100%;">Next Important Question →</button>
        </div>
      </div>

      <!-- 3. Mistake Notebook (Save Weak Topics) -->
      <div class="svx-tt-panel" id="tt-panel-mistake" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
          <div style="font-size:12px;color:#475569;margin-bottom:8px;">Jo sawal ya formula aap bar-bar bhoolte hain, yahan save karein:</div>
          <input type="text" id="tt-m-inp" class="svx-field" placeholder="e.g. Ohm's Law formula V = IR ya Tense rule..." />
          <button type="button" class="svx-action-btn" id="tt-m-add" style="width:100%;margin-bottom:10px;">💾 Save to Mistake Notebook</button>
          <div id="tt-m-list"></div>
        </div>
      </div>

      <!-- 4. Zero-Tuition Daily Topper Timetable -->
      <div class="svx-tt-panel" id="tt-panel-routine" style="display:none;">
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;font-size:13px;line-height:1.7;">
          <div style="font-weight:800;color:#1d4ed8;margin-bottom:6px;">🏆 BINA TUITION TOP KARNE KA DAILY ROUTINE:</div>
          <div><b>• 04:00 PM – 05:00 PM (Maths):</b> Roz kam se kam 15–20 sawal khud solve karo (Speed Math ke saath).</div>
          <div><b>• 05:15 PM – 06:15 PM (Science):</b> 1 topic padho aur uske short notes + diagrams banao.</div>
          <div><b>• 07:00 PM – 07:45 PM (SST / Hindi):</b> Kahani ki tarah samjho aur 3-point answers likho.</div>
          <div><b>• 08:30 PM – 09:00 PM (English + Revision):</b> Daily 5 naye words + SHERVEXION AI par MCQ test do!</div>
        </div>
      </div>
    `;

    anchor.insertAdjacentElement("beforebegin", box);

    // Subject Tuition Notes Data
    const lessons = {
      sci: `
        <div style="font-weight:800;color:#1d4ed8;">🔬 Science Topper Trick (Hinglish):</div>
        • <b>Physics:</b> Har numerical mein pehle <i>Given, Formula, Calculation, Unit</i> likho—step marking ke poore number milte hain.<br>
        • <b>Chemistry:</b> Equations ko balance karna seekho aur common formulas (H₂SO₄, NaOH, CaCO₃) daily revise karo.<br>
        • <b>Biology:</b> Har answer ke saath ek clean pencil diagram banao, teacher bina soche full marks dega!
      `,
      math: `
        <div style="font-weight:800;color:#1d4ed8;">📐 Maths Mein 95+ Laane Ka Formula:</div>
        • Sirf padh kar Maths mat dekho—har example khud pen-copy par solve karo.<br>
        • Algebra, Trigonometry aur Mensuration ke saare formulas ek page par likh kar roz subah 5 minute dekho.<br>
        • Calculation speed tez karne ke liye roz <b>Brain Gym ka 60s Speed Math</b> khelo!
      `,
      sst: `
        <div style="font-weight:800;color:#1d4ed8;">🌍 SST Yaad Rakhne Ka Sabse Aasan Tarika:</div>
        • Lambe paragraphs ratne ki jagah har answer ko <b>3 ya 5 bullet points</b> mein yaad karo.<br>
        • History ki dates ko ek timeline (line) bana kar yaad karo.<br>
        • Geography mein India map ke main states, rivers aur dams zaroor practice karo.
      `,
      eng: `
        <div style="font-weight:800;color:#1d4ed8;">📖 English Mein Full Marks Kaise Layein:</div>
        • Tenses (Present, Past, Future) aur Active-Passive voice pakka kar lo—aadhi grammar yahin se aati hai.<br>
        • Letter aur Notice writing ka exact format (Date, Subject, Salutation) rat lo—format ke hi 2–3 marks pakke hote hain!
      `,
      hin: `
        <div style="font-weight:800;color:#1d4ed8;">🇮🇳 Hindi Mein Top Score Karne Ki Trick:</div>
        • Matraon (Spelling) ki galti mat karo, saaf aur sundar handwriting rakho.<br>
        • Nibandh (Essay) aur Patra Lekhan ko headings mein baant kar likho (Prastavana, Mukhya Vishay, Upsanhar).
      `
    };
    document.getElementById("tt-lesson-out").innerHTML = lessons.sci;
    document.getElementById("tt-sub-select").addEventListener("change", function () {
      document.getElementById("tt-lesson-out").innerHTML = lessons[this.value];
    });

    // Tuition Self-Test Bank
    const hwList = [
      { q: "Q1 (Science): What is Ohm's Law? Write its formula and SI unit of resistance.", a: "<b>Model Answer:</b> At constant temperature, the current (I) flowing through a conductor is directly proportional to the potential difference (V) across its ends.<br>• <b>Formula:</b> V = I × R<br>• <b>SI Unit of Resistance:</b> Ohm (Ω)." },
      { q: "Q2 (Science): Write 3 differences between Arteries and Veins.", a: "<b>Model Answer:</b><br>1. <b>Arteries</b> carry blood away from the heart; <b>Veins</b> carry blood towards the heart.<br>2. Arteries have thick elastic walls; Veins have thin walls.<br>3. Valves are absent in arteries; Valves are present in veins." },
      { q: "Q3 (Maths): Find the roots of quadratic equation: x² - 5x + 6 = 0.", a: "<b>Model Answer:</b><br>• x² - 3x - 2x + 6 = 0<br>• x(x - 3) - 2(x - 3) = 0<br>• (x - 3)(x - 2) = 0 → <b>x = 3, 2</b>." },
      { q: "Q4 (SST): Why is resource planning essential in India? (3 Points)", a: "<b>Model Answer:</b><br>1. Resources are unevenly distributed across different states.<br>2. Over-exploitation leads to environmental problems.<br>3. Proper planning ensures sustainable development for future generations." }
    ];
    let hwIdx = 0;
    function loadHW() {
      const item = hwList[hwIdx % hwList.length];
      document.getElementById("tt-hw-q").textContent = item.q;
      const ansEl = document.getElementById("tt-hw-ans");
      ansEl.style.display = "none";
      ansEl.innerHTML = item.a;
    }
    loadHW();

    // Mistake Notebook State
    let mistakes = JSON.parse(localStorage.getItem("svx_mistakes") || "[]");
    function renderMistakes() {
      const el = document.getElementById("tt-m-list");
      if (!mistakes.length) {
        el.innerHTML = `<div style="font-size:12px;color:#64748b;">Abhi koi galti save nahi hai. Jo topic weak lage use yahan save karo!</div>`;
        return;
      }
      el.innerHTML = mistakes.map((m, i) => `
        <div class="svx-goal-row">
          <span>⚠️ ${m}</span>
          <button type="button" class="svx-action-btn red" style="padding:4px 8px;font-size:11px;" data-m-del="${i}">Fixed ✓</button>
        </div>
      `).join("");
    }
    renderMistakes();

    document.addEventListener("click", function (e) {
      const tab = e.target.closest("[data-tt-tab]");
      if (tab) {
        box.querySelectorAll("[data-tt-tab]").forEach(b => b.classList.remove("active"));
        box.querySelectorAll(".svx-tt-panel").forEach(p => (p.style.display = "none"));
        tab.classList.add("active");
        document.getElementById("tt-panel-" + tab.dataset.ttTab).style.display = "block";
        return;
      }

      if (e.target.id === "tt-show-ans") {
        document.getElementById("tt-hw-ans").style.display = "block";
        return;
      }
      if (e.target.id === "tt-next-hw") {
        hwIdx++;
        loadHW();
        return;
      }

      if (e.target.id === "tt-m-add") {
        const inp = document.getElementById("tt-m-inp");
        if (!inp.value.trim()) return;
        mistakes.push(inp.value.trim());
        localStorage.setItem("svx_mistakes", JSON.stringify(mistakes));
        inp.value = "";
        renderMistakes();
        return;
      }
      const delM = e.target.closest("[data-m-del]");
      if (delM) {
        mistakes.splice(Number(delM.dataset.mDel), 1);
        localStorage.setItem("svx_mistakes", JSON.stringify(mistakes));
        renderMistakes();
        return;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootPocketTuition);
  } else {
    bootPocketTuition();
  }
  setTimeout(bootPocketTuition, 700);
})();

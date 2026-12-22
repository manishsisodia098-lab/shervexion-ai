(function () {
  if (typeof document === "undefined") return;

  function bootAllSubjectArena() {
    if (document.getElementById("svx-subject-arena")) return;

    const anchor = document.getElementById("svx-pocket-tuition") || document.getElementById("svx-super-app") || document.body;
    const arena = document.createElement("div");
    arena.id = "svx-subject-arena";
    arena.style.cssText = `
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

    const savedXP = Number(localStorage.getItem("svx_arena_xp") || 0);
    function getRank(xp) {
      if (xp >= 500) return "👑 BOARD TOPPER";
      if (xp >= 250) return "🔥 MASTER SCHOLAR";
      if (xp >= 100) return "⚡ RISING STAR";
      return "🌱 SMART LEARNER";
    }

    arena.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2e8f0;padding-bottom:10px;margin-bottom:12px;">
        <div>
          <div style="font-size:15px;font-weight:900;color:#1d4ed8;">🎯 ALL-SUBJECT TOPPER ARENA</div>
          <div style="font-size:11px;color:#64748b;font-weight:700;">Game Khelo • XP Badhao • Har Subject Top Karo</div>
        </div>
        <div style="text-align:right;">
          <div id="svx-xp-badge" style="background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:900;">⭐ ${savedXP} XP</div>
          <div id="svx-rank-badge" style="font-size:10px;font-weight:800;color:#16a34a;margin-top:3px;">${getRank(savedXP)}</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:12px;">
        <button type="button" class="svx-m-btn active" data-sub-game="math">📐 Maths</button>
        <button type="button" class="svx-m-btn" data-sub-game="sci">🔬 Science</button>
        <button type="button" class="svx-m-btn" data-sub-game="sst">🌍 SST</button>
        <button type="button" class="svx-m-btn" data-sub-game="eng">📖 English</button>
        <button type="button" class="svx-m-btn" data-sub-game="gram">✍️ Grammar</button>
        <button type="button" class="svx-m-btn" data-sub-game="hin">🇮🇳 Hindi</button>
        <button type="button" class="svx-m-btn" data-sub-game="san">🕉️ Sanskrit</button>
        <button type="button" class="svx-m-btn" data-sub-game="mix">🏆 Mega Mix</button>
      </div>

      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px;padding:14px;">
        <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;margin-bottom:8px;">
          <span id="arena-sub-title" style="color:#2563eb;">📐 MATHS CHALLENGE</span>
          <span id="arena-combo" style="color:#ea580c;">🔥 Combo: 0x</span>
        </div>
        <div id="arena-q" style="font-size:15px;font-weight:800;color:#0f172a;margin-bottom:12px;line-height:1.5;"></div>
        <div id="arena-opts"></div>
        <div id="arena-tip" style="display:none;margin-top:8px;padding:9px;background:#eff6ff;border-left:4px solid #2563eb;border-radius:8px;font-size:12.5px;font-weight:600;color:#1e3a8a;"></div>
        <button type="button" class="svx-action-btn" id="arena-next" style="margin-top:10px;width:100%;">Next Mission (+20 XP) →</button>
      </div>
    `;
    anchor.insertAdjacentElement("beforebegin", arena);

    const bank = {
      math: [
        { q: "What is the value of √144 + √81?", opts: ["21", "19", "25", "15"], ans: 0, tip: "√144 = 12 aur √81 = 9 → 12 + 9 = 21." },
        { q: "Sum of all angles in a triangle is:", opts: ["90°", "180°", "270°", "360°"], ans: 1, tip: "Triangle ke teeno angles ka sum 180° hota hai." },
        { q: "If 3x - 7 = 14, find x:", opts: ["5", "6", "7", "8"], ans: 2, tip: "3x = 21 → x = 7." }
      ],
      sci: [
        { q: "Powerhouse of the cell is called:", opts: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], ans: 2, tip: "Mitochondria ATP energy banata hai." },
        { q: "Chemical formula of Baking Soda is:", opts: ["Na₂CO₃", "NaHCO₃", "NaCl", "CaCO₃"], ans: 1, tip: "NaHCO₃ ko Baking Soda kehte hain." },
        { q: "Speed of light in vacuum is:", opts: ["3 × 10⁸ m/s", "3 × 10⁶ m/s", "300 m/s", "3 × 10⁵ m/s"], ans: 0, tip: "Light ki speed 3 × 10⁸ m/s hoti hai." }
      ],
      sst: [
        { q: "Who is known as the Father of the Indian Constitution?", opts: ["Mahatma Gandhi", "Dr. B.R. Ambedkar", "Nehru", "Patel"], ans: 1, tip: "Dr. B.R. Ambedkar Drafting Committee ke Chairman the." },
        { q: "Which is the longest river in India?", opts: ["Yamuna", "Brahmaputra", "Ganga", "Godavari"], ans: 2, tip: "Ganga India ki sabse lambi nadi hai." },
        { q: "Black soil is best suited for which crop?", opts: ["Rice", "Wheat", "Cotton", "Tea"], ans: 2, tip: "Black soil Cotton (Kapas) ke liye best hoti hai." }
      ],
      eng: [
        { q: "What is the opposite of 'ANCIENT'?", opts: ["Old", "Modern", "Historic", "Past"], ans: 1, tip: "Ancient matlab prachin, iska ulta Modern hota hai." },
        { q: "One who knows many languages is called:", opts: ["Polyglot", "Optimist", "Novice", "Veteran"], ans: 0, tip: "Kai bhashayein jaanne wale ko Polyglot kehte hain." }
      ],
      gram: [
        { q: "He has been living here ___ 2020.", opts: ["for", "since", "from", "by"], ans: 1, tip: "Exact year (2020) ke saath 'since' lagta hai." },
        { q: "Passive Voice of 'Ram writes a letter':", opts: ["A letter was written by Ram.", "A letter is written by Ram.", "A letter is being written.", "Ram is writing."], ans: 1, tip: "Simple Present Passive mein 'is + V3 (written)' banta hai." },
        { q: "He is ___ honest man.", opts: ["a", "an", "the", "no article"], ans: 1, tip: "'Honest' ki sound vowel ('O') se shuru hoti hai, isliye 'an' aayega." }
      ],
      hin: [
        { q: "'कमल' का पर्यायवाची शब्द कौन-सा है?", opts: ["पंकज", "दिनकर", "समीर", "अनल"], ans: 0, tip: "पंकज और जलज 'कमल' के पर्यायवाची हैं।" },
        { q: "'जो कभी न मरे' वाक्यांश के लिए एक शब्द:", opts: ["अजर", "अमर", "अटल", "अदृश्य"], ans: 1, tip: "जो कभी न मरे उसे 'अमर' कहते हैं।" },
        { q: "'विद्यालय' का सही संधि-विच्छेद:", opts: ["विद्या + आलय", "विद्य + आलय", "विद्या + लय", "विद् + आलय"], ans: 0, tip: "विद्या + आलय = विद्यालय।" }
      ],
      san: [
        { q: "'पठति' किस लकार का रूप है?", opts: ["लट् लकार (वर्तमान)", "लृट् लकार", "लङ् लकार", "लोट् लकार"], ans: 0, tip: "पठति लट् लकार (Present Tense) है।" },
        { q: "संस्कृत में वचन कितने होते हैं?", opts: ["दो", "तीन", "चार", "पाँच"], ans: 1, tip: "एकवचन, द्विवचन और बहुवचन (तीन)।" }
      ]
    };
    bank.mix = [...bank.math, ...bank.sci, ...bank.sst, ...bank.eng, ...bank.gram, ...bank.hin, ...bank.san];

    const subNames = {
      math: "📐 MATHS CHALLENGE", sci: "🔬 SCIENCE CHALLENGE", sst: "🌍 SST CHALLENGE",
      eng: "📖 ENGLISH CHALLENGE", gram: "✍️ GRAMMAR MASTER", hin: "🇮🇳 हिंदी चैलेंज",
      san: "🕉️ संस्कृत चैलेंज", mix: "🏆 ALL-SUBJECT MEGA MIX"
    };

    let curSub = "math", qIndex = 0, combo = 0;
    function renderArenaQ() {
      const list = bank[curSub];
      const item = list[qIndex % list.length];
      document.getElementById("arena-sub-title").textContent = subNames[curSub];
      document.getElementById("arena-q").textContent = `Q${(qIndex % list.length) + 1}. ${item.q}`;
      const tipEl = document.getElementById("arena-tip");
      tipEl.style.display = "none";
      tipEl.innerHTML = `💡 <b>Teacher's Trick:</b> ${item.tip}`;
      document.getElementById("arena-opts").innerHTML = item.opts.map((o, idx) =>
        `<button type="button" class="svx-opt-btn" data-arena-opt="${idx}">${o}</button>`
      ).join("");
    }
    renderArenaQ();

    document.addEventListener("click", function (e) {
      const subBtn = e.target.closest("[data-sub-game]");
      if (subBtn) {
        arena.querySelectorAll("[data-sub-game]").forEach(b => b.classList.remove("active"));
        subBtn.classList.add("active");
        curSub = subBtn.dataset.subGame;
        qIndex = 0;
        renderArenaQ();
        return;
      }
      const opt = e.target.closest("[data-arena-opt]");
      if (opt) {
        const chosen = Number(opt.dataset.arenaOpt);
        const correct = bank[curSub][qIndex % bank[curSub].length].ans;
        arena.querySelectorAll("[data-arena-opt]").forEach(b => (b.disabled = true));
        if (chosen === correct) {
          opt.classList.add("correct");
          combo++;
          const gain = 20 + combo * 5;
          const totalXP = Number(localStorage.getItem("svx_arena_xp") || 0) + gain;
          localStorage.setItem("svx_arena_xp", totalXP);
          document.getElementById("svx-xp-badge").textContent = `⭐ ${totalXP} XP`;
          document.getElementById("svx-rank-badge").textContent = getRank(totalXP);
          document.getElementById("arena-combo").textContent = `🔥 Combo: ${combo}x (+${gain} XP)`;
        } else {
          opt.classList.add("wrong");
          combo = 0;
          document.getElementById("arena-combo").textContent = `🔥 Combo: 0x`;
          const right = arena.querySelector(`[data-arena-opt="${correct}"]`);
          if (right) right.classList.add("correct");
        }
        document.getElementById("arena-tip").style.display = "block";
        return;
      }
      if (e.target.id === "arena-next") {
        qIndex++;
        renderArenaQ();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootAllSubjectArena);
  } else {
    bootAllSubjectArena();
  }
  setTimeout(bootAllSubjectArena, 650);
})();

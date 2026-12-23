(function () {
  const FEEDBACK_URL = "https://forms.gle";

  function injectSxvGrowthEngine() {
    if (document.getElementById("sxv-worksheet-gen")) return;

    const style = document.createElement("style");
    style.textContent = `
      .sxv-pro-card {
        margin: 18px auto;
        max-width: 960px;
        background: linear-gradient(145deg, rgba(16, 24, 48, 0.96), rgba(9, 14, 30, 0.98));
        border: 1px solid rgba(99, 179, 237, 0.32);
        border-radius: 18px;
        padding: 18px;
        color: #f1f5f9;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.45);
        font-family: system-ui, -apple-system, sans-serif;
      }
      .sxv-pro-badge {
        display: inline-block;
        background: rgba(56, 189, 248, 0.16);
        color: #38bdf8;
        border: 1px solid rgba(56, 189, 248, 0.4);
        font-size: 11px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 999px;
        margin-bottom: 8px;
      }
      .sxv-pro-title {
        font-size: 19px;
        font-weight: 800;
        margin: 0 0 6px;
        color: #ffffff;
      }
      .sxv-pro-sub {
        font-size: 13px;
        color: #94a3b8;
        margin: 0 0 14px;
        line-height: 1.45;
      }
      .sxv-pro-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-bottom: 10px;
      }
      @media (max-width: 600px) {
        .sxv-pro-grid { grid-template-columns: 1fr; }
      }
      .sxv-pro-input, .sxv-pro-select {
        width: 100%;
        box-sizing: border-box;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid rgba(148, 163, 184, 0.3);
        border-radius: 10px;
        padding: 11px 12px;
        color: #fff;
        font-size: 14px;
        outline: none;
      }
      .sxv-pro-btn {
        width: 100%;
        background: linear-gradient(90deg, #2563eb, #06b6d4);
        color: #fff;
        font-weight: 700;
        font-size: 14px;
        border: none;
        border-radius: 10px;
        padding: 12px;
        cursor: pointer;
        margin-top: 4px;
      }
      .sxv-pro-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .sxv-pro-output {
        margin-top: 14px;
        background: rgba(2, 6, 23, 0.9);
        border: 1px solid rgba(56, 189, 248, 0.3);
        border-radius: 12px;
        padding: 14px;
        font-size: 14px;
        line-height: 1.65;
        white-space: pre-wrap;
        display: none;
        color: #e2e8f0;
      }
      .sxv-copy-btn {
        display: none;
        margin-top: 10px;
        background: #1e293b;
        color: #38bdf8;
        border: 1px solid #38bdf8;
        padding: 8px 14px;
        border-radius: 8px;
        font-weight: 700;
        font-size: 12.5px;
        cursor: pointer;
      }
      .sxv-fb-banner {
        margin: 18px auto 85px;
        max-width: 960px;
        background: rgba(30, 41, 59, 0.75);
        border: 1px solid rgba(148, 163, 184, 0.25);
        border-radius: 16px;
        padding: 16px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        color: #f8fafc;
        font-family: system-ui, -apple-system, sans-serif;
      }
      .sxv-fb-btn {
        background: #10b981;
        color: #022c22;
        font-weight: 800;
        text-decoration: none;
        padding: 10px 16px;
        border-radius: 10px;
        font-size: 13px;
        display: inline-block;
      }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.style.padding = "0 14px";
    container.innerHTML = `
      <section class="sxv-pro-card" id="sxv-worksheet-gen">
        <div class="sxv-pro-badge">⚡ 𝐍𝐄𝐖 𝐀𝐈 𝐄𝐗𝐀𝐌 𝐄𝐍𝐆𝐈𝐍𝐄</div>
        <h3 class="sxv-pro-title">𝐀𝐈 𝐁𝐨𝐚𝐫𝐝 𝐄𝐱𝐚𝐦 𝐏𝐚𝐩𝐞𝐫 & 𝐖𝐨𝐫𝐤𝐬𝐡𝐞𝐞𝐭 𝐆𝐞𝐧𝐞𝐫𝐚𝐭𝐨𝐫</h3>
        <p class="sxv-pro-sub">𝐊𝐢𝐬𝐢 𝐛𝐡𝐢 𝐜𝐡𝐚𝐩𝐭𝐞𝐫 𝐤𝐚 𝐧𝐚𝐚𝐦 𝐝𝐚𝐚𝐥𝐞𝐢𝐧 — 𝟏𝟎 𝐬𝐞𝐜𝐨𝐧𝐝 𝐦𝐞𝐢𝐧 𝐁𝐨𝐚𝐫𝐝-𝐥𝐞𝐯𝐞𝐥 𝐌𝐂𝐐𝐬, 𝐒𝐡𝐨𝐫𝐭 𝐐𝐮𝐞𝐬𝐭𝐢𝐨𝐧𝐬 𝐚𝐮𝐫 𝐀𝐧𝐬𝐰𝐞𝐫 𝐊𝐞𝐲 𝐩𝐚𝐲𝐞𝐢𝐧.</p>
        <div class="sxv-pro-grid">
          <input id="sxv-wg-topic" class="sxv-pro-input" type="text" placeholder="Chapter Name (e.g. Class 10 Electricity)" />
          <select id="sxv-wg-lang" class="sxv-pro-select">
            <option value="Hinglish">Hinglish (Best for Understanding)</option>
            <option value="English">English (Board Exam Standard)</option>
            <option value="Hindi">Hindi Medium</option>
          </select>
        </div>
        <button id="sxv-wg-btn" class="sxv-pro-btn">⚡ 𝐆𝐞𝐧𝐞𝐫𝐚𝐭𝐞 𝟏𝟎-𝐌𝐚𝐫𝐤 𝐄𝐱𝐚𝐦 𝐖𝐨𝐫𝐤𝐬𝐡𝐞𝐞𝐭</button>
        <div id="sxv-wg-out" class="sxv-pro-output"></div>
        <button id="sxv-wg-copy" class="sxv-copy-btn">📋 𝐂𝐨𝐩𝐲 𝐖𝐨𝐫𝐤𝐬𝐡𝐞𝐞𝐭</button>
      </section>

      <section class="sxv-fb-banner">
        <div>
          <div style="font-weight:800;font-size:15px;">💬 𝐒𝐇𝐄𝐑𝐕𝐄𝐗𝐈𝐎𝐍 𝐀𝐈 — 𝐒𝐭𝐮𝐝𝐞𝐧𝐭 𝐅𝐞𝐞𝐝𝐛𝐚𝐜𝐤 & 𝐅𝐞𝐚𝐭𝐮𝐫𝐞 𝐑𝐞𝐪𝐮𝐞𝐬𝐭</div>
          <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">𝐊𝐨𝐢 𝐛𝐮𝐠 𝐦𝐢𝐥𝐚 𝐲𝐚 𝐧𝐚𝐲𝐚 𝐟𝐞𝐚𝐭𝐮𝐫𝐞 𝐜𝐡𝐚𝐡𝐢𝐲𝐞? 𝐒𝐞𝐞𝐝𝐡𝐚 𝐅𝐨𝐮𝐧𝐝𝐞𝐫 𝐭𝐞𝐚𝐦 𝐤𝐨 𝐛𝐡𝐞𝐣𝐞𝐢𝐧.</div>
        </div>
        <a class="sxv-fb-btn" href="${FEEDBACK_URL}" target="_blank" rel="noopener">📝 𝐒𝐞𝐧𝐝 𝐅𝐞𝐞𝐝𝐛𝐚𝐜𝐤</a>
      </section>
    `;

    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(container, footer);
    } else {
      document.body.appendChild(container);
    }

    const btn = document.getElementById("sxv-wg-btn");
    const out = document.getElementById("sxv-wg-out");
    const copyBtn = document.getElementById("sxv-wg-copy");

    btn.addEventListener("click", async () => {
      const topic = document.getElementById("sxv-wg-topic").value.trim();
      const lang = document.getElementById("sxv-wg-lang").value;
      if (!topic) {
        alert("Pehle kisi chapter ya topic ka naam likhein!");
        return;
      }

      btn.disabled = true;
      btn.textContent = "⏳ 𝐆𝐞𝐧𝐞𝐫𝐚𝐭𝐢𝐧𝐠 𝐁𝐨𝐚𝐫𝐝 𝐏𝐚𝐩𝐞𝐫...";
      out.style.display = "block";
      copyBtn.style.display = "none";
      out.textContent = "AI aapke chapter ke most important exam questions taiyaar kar raha hai...";

      try {
        const res = await fetch("/api/study", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topic: topic + " (Important Board Exam Questions, Notes & MCQs)",
            language: lang,
            lang: lang,
            mode: "exam"
          })
        });
        const data = await res.json();

        if (!res.ok || !data.ok || !data.result) {
          out.textContent = "⚠️ " + (data.error || "AI server busy hai, 5 second baad dobara try karein.");
          return;
        }

        const r = data.result;
        let formatted = `📘 𝐒𝐇𝐄𝐑𝐕𝐄𝐗𝐈𝐎𝐍 𝐀𝐈 — 𝐄𝐗𝐀𝐌 𝐖𝐎𝐑𝐊𝐒𝐇𝐄𝐄𝐓\n📌 𝐓𝐨𝐩𝐢𝐜: ${topic}\n━━━━━━━━━━━━━━━━━━━━━━\n\n`;

        if (r.explanation) {
          formatted += `📖 𝐂𝐎𝐑𝐄 𝐂𝐎𝐍𝐂𝐄𝐏𝐓 & 𝐀𝐍𝐒𝐖𝐄𝐑:\n${r.explanation}\n\n`;
        }
        if (Array.isArray(r.notes) && r.notes.length) {
          formatted += `📝 𝐊𝐄𝐘 𝐄𝐗𝐀𝐌 𝐏𝐎𝐈𝐍𝐓𝐒:\n` + r.notes.map((n, i) => `${i + 1}. ${n}`).join("\n") + `\n\n`;
        }
        if (Array.isArray(r.questions) && r.questions.length) {
          formatted += `✍️ 𝐈𝐌𝐏𝐎𝐑𝐓𝐀𝐍𝐓 𝐁𝐎𝐀𝐑𝐃 𝐐𝐔𝐄𝐒𝐓𝐈𝐎𝐍𝐒:\n` + r.questions.map((q, i) => `Q${i + 1}. ${typeof q === "string" ? q : q.q || q.question}`).join("\n") + `\n\n`;
        }
        if (Array.isArray(r.mcqs) && r.mcqs.length) {
          formatted += `🎯 𝐏𝐑𝐀𝐂𝐓𝐈𝐂𝐄 𝐌𝐂𝐐𝐬 & 𝐀𝐍𝐒𝐖𝐄𝐑 𝐊𝐄𝐘:\n`;
          r.mcqs.forEach((m, i) => {
            formatted += `\nQ${i + 1}. ${m.q || m.question}\n`;
            if (Array.isArray(m.options)) {
              formatted += m.options.map((o, idx) => `   ${String.fromCharCode(65 + idx)}) ${o}`).join("\n") + `\n`;
            }
            if (m.answer !== undefined) {
              formatted += `   ✅ Answer: ${m.answer}\n`;
            }
          });
        }

        out.textContent = formatted.trim();
        copyBtn.style.display = "inline-block";
      } catch (err) {
        out.textContent = "⚠️ Internet connection check karein aur dobara try karein.";
      } finally {
        btn.disabled = false;
        btn.textContent = "⚡ 𝐆𝐞𝐧𝐞𝐫𝐚𝐭𝐞 𝟏𝟎-𝐌𝐚𝐫𝐤 𝐄𝐱𝐚𝐦 𝐖𝐨𝐫𝐤𝐬𝐡𝐞𝐞𝐭";
      }
    });

    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(out.textContent);
      copyBtn.textContent = "✅ 𝐂𝐨𝐩𝐢𝐞𝐝!";
      setTimeout(() => (copyBtn.textContent = "📋 𝐂𝐨𝐩𝐲 𝐖𝐨𝐫𝐤𝐬𝐡𝐞𝐞𝐭"), 2000);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectSxvGrowthEngine);
  } else {
    injectSxvGrowthEngine();
  }
})();

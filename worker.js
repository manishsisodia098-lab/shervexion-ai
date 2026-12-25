export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // 1. Health Check Route
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        service: "SHERVEXION AI Study & English Engine",
        hasKey: Boolean(env.GROQ_API_KEY && env.GROQ_API_KEY.trim())
      });
    }

    // 2. Main AI Study Assistant Route
    if (url.pathname === "/api/study") {
      if (request.method !== "POST") {
        return Response.json({ error: "Use POST method" }, { status: 405 });
      }

      const apiKey = String(env.GROQ_API_KEY || "").trim();
      if (!apiKey) {
        return Response.json({ error: "Server API key not configured yet." }, { status: 500 });
      }

      try {
        const body = await request.json();
        const topic = String(body.topic || "").trim();
        const lang = ["Hindi", "Hinglish", "English"].includes(body.language)
          ? body.language
          : "Hinglish";

        if (topic.length < 3) {
          return Response.json({ error: "Please enter at least 3 characters." }, { status: 400 });
        }
        if (topic.length > 2000) {
          return Response.json({ error: "Input too long. Max 2000 characters allowed." }, { status: 400 });
        }

        const systemPrompt = `You are SHERVEXION AI, an expert Indian exam tutor for Class 9-12 and college students.
Respond ONLY in valid JSON with this exact structure:
{
  "subject": "Detected Subject (e.g. Physics, History, Biology)",
  "explanation": "Clear, simple step-by-step explanation in ${lang} (4-6 short paragraphs or bullet lines)",
  "shortNotes": ["Point 1", "Point 2", "Point 3", "Point 4", "Point 5"],
  "mcqs": [
    {
      "question": "Exam-style question",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "explanation": "Solve step-by-step first, then state the single correct option clearly (no self-correction notes)",
      "answerIndex": 0
    }
    
  ],
  "revisionPlan": {
    "day1": "Quick 10-min recall task for Day 1 in ${lang}",
    "day3": "Practice & formula/concept check task for Day 3 in ${lang}",
    "day7": "Full self-test & weak-point revision task for Day 7 in ${lang}"
  }
}
Generate exactly 5 high-yield MCQs. Keep language crisp, accurate, and easy to read on mobile.`;

        const groqUrl = "https://api." + "groq" + ".com/openai/v1/chat/completions";
        const groqRes = await fetch(groqUrl, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: `Topic or Notes:\n${topic}` }
            ],
            temperature: 0.4,
            max_tokens: 1800,
            response_format: { type: "json_object" }
          })
        });

        if (!groqRes.ok) {
          const errText = await groqRes.text();
          let errMsg = `AI Error (${groqRes.status})`;
          try {
            const errJson = JSON.parse(errText);
            if (errJson.error?.message) errMsg = `AI Error (${groqRes.status}): ${errJson.error.message}`;
          } catch (_) {}
          return Response.json({ error: errMsg }, { status: 502 });
        }

        const data = await groqRes.json();
        const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
        return Response.json({ ok: true, result: parsed });
      } catch (err) {
        return Response.json({ error: "Failed to process study request." }, { status: 500 });
      }
    }

    // 3. Spoken English & Confidence Coach Route
    if (url.pathname === "/api/english") {
      if (request.method !== "POST") {
        return Response.json({ error: "Use POST method" }, { status: 405 });
      }

      const apiKey = String(env.GROQ_API_KEY || "").trim();
      if (!apiKey) {
        return Response.json({ error: "Server API key not configured yet." }, { status: 500 });
      }

      try {
        const body = await request.json();
        const text = String(body.text || "").trim();
        const mode = String(body.mode || "translate").trim();

        if (text.length < 2) {
          return Response.json({ error: "Please enter at least 2 characters." }, { status: 400 });
        }
        if (text.length > 1000) {
          return Response.json({ error: "Input too long. Max 1000 characters." }, { status: 400 });
        }

        const systemPrompt = `You are SHERVEXION AI Spoken English & Confidence Coach for Indian students (Class 9-12 & college).
The user will send a Hindi/Hinglish thought, a broken English sentence to fix, or a speaking situation (mode: ${mode}).
Respond ONLY in valid JSON with this exact structure:
{
  "casualEnglish": "Natural, confident everyday spoken English sentence(s)",
  "formalEnglish": "Polite, professional English for teachers, viva, parents, or interviews",
  "grammarTipHinglish": "Simple, encouraging Hinglish explanation of grammar improvement or pronunciation tip (2-3 short lines)",
  "dialoguePractice": [
    { "speaker": "Other Person", "line": "Realistic question or prompt in English" },
    { "speaker": "You (Confident Reply)", "line": "Strong natural reply you should speak" }
  ],
  "powerWords": ["Word 1 - Hindi meaning", "Word 2 - Hindi meaning", "Word 3 - Hindi meaning"]
}
Keep English natural, modern, and easy to speak aloud.`;

        const groqUrl = "https://api." + "groq" + ".com/openai/v1/chat/completions";
        const groqRes = await fetch(groqUrl, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: text }
            ],
            temperature: 0.1,
            max_tokens: 1200,
            response_format: { type: "json_object" }
          })
        });

        if (!groqRes.ok) {
          return Response.json({ error: `AI Coach Error (${groqRes.status})` }, { status: 502 });
        }

        const data = await groqRes.json();
        const parsed = JSON.parse(data.choices?.[0]?.message?.content || "{}");
        if (parsed && Array.isArray(parsed.mcqs)) {
  parsed.mcqs = parsed.mcqs.map((q) => {
    if (typeof q.explanation === "string") {
      const fixMatch = q.explanation.match(/change\s+answerIndex\s+to\s+([0-3])/i);
      if (fixMatch) q.answerIndex = Number(fixMatch[1]);
      q.explanation = q.explanation.split(/Wait,|Fix:/i)[0].trim();
    }
    return q;
  });
}

        return Response.json({ ok: true, result: parsed });
      } catch (err) {
        return Response.json({ error: "Failed to process Spoken English request." }, { status: 500 });
      }
    }

    // 4. Serve static files
    return env.ASSETS.fetch(request);
  }
};

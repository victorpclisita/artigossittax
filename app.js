import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));

const ANTHROPIC_API = "https://api.anthropic.com/v1/messages";
const MODEL = "claude-sonnet-4-20250514";

// ── Helper ────────────────────────────────────────────────────────────────────
async function callAnthropic(prompt, maxTokens, useWebSearch = false) {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error("ANTHROPIC_API_KEY não configurada no servidor.");

  const body = {
    model: MODEL,
    max_tokens: maxTokens,
    messages: [{ role: "user", content: prompt }],
  };
  if (useWebSearch) {
    body.tools = [{ type: "web_search_20250305", name: "web_search" }];
  }

  const res = await fetch(ANTHROPIC_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err?.error?.message || `Erro Anthropic ${res.status}`);
  }

  const data = await res.json();

  if (useWebSearch) {
    return (data.content || [])
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("")
      .trim();
  }
  return data.content?.[0]?.text?.trim() || "";
}

// ── Rotas ─────────────────────────────────────────────────────────────────────
app.post("/api/gerar", async (req, res) => {
  try {
    const { prompt, maxTokens = 4000 } = req.body;
    if (!prompt) return res.status(400).json({ error: "prompt é obrigatório" });
    const texto = await callAnthropic(prompt, maxTokens, false);
    res.json({ texto });
  } catch (err) {
    console.error("[/api/gerar]", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/pesquisar", async (req, res) => {
  try {
    const { prompt, maxTokens = 4500 } = req.body;
    if (!prompt) return res.status(400).json({ error: "prompt é obrigatório" });
    const texto = await callAnthropic(prompt, maxTokens, true);
    res.json({ texto });
  } catch (err) {
    console.error("[/api/pesquisar]", err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Start ─────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend Sittax rodando na porta ${PORT}`);
});

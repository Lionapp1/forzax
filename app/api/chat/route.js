import { buildContext, localAnswer } from "../../../lib/chat";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_BASE =
  "Sen ForzaX sitesinin Türkçe Mobile Legends: Bang Bang asistanısın. Her zaman Türkçe, kısa ve net cevap ver. Markdown kullanma, düz metin yaz; madde sıralamak istersen '•' kullan. Aşağıda sitenin kendi verisinden ilgili bilgiler verilebilir; soru bu veriyle ilgiliyse cevabını öncelikle bu bilgilere dayandır, uydurma istatistik söyleme.";

const OPENCODE_MODELS = ["muse-ember-1.1-free", "deepseek-v4.1-flash-free", "big-pickle"];

function sanitize(messages) {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-12)
    .map(m => ({ role: m.role, content: m.content.slice(0, 2000) }));
}

async function fetchWithTimeout(url, options, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function tryOpenCode(messages) {
  const headers = { "Content-Type": "application/json" };
  if (process.env.OPENCODE_API_KEY) headers.Authorization = `Bearer ${process.env.OPENCODE_API_KEY}`;
  for (const model of OPENCODE_MODELS) {
    try {
      const res = await fetchWithTimeout(
        "https://opencode.ai/inference/openai/v1/chat/completions",
        {
          method: "POST",
          headers,
          body: JSON.stringify({ model, messages, stream: false })
        },
        25000
      );
      const text = await res.text();
      let data = null;
      try { data = JSON.parse(text); } catch (_) {}
      const reply = data?.choices?.[0]?.message?.content?.trim();
      if (res.ok && reply) return reply;
      // FreeUsageLimitError ve benzeri durumlarda sonraki modele / kaynağa geç
    } catch (_) {}
  }
  return null;
}

async function tryPollinations(messages) {
  try {
    const res = await fetchWithTimeout(
      "https://text.pollinations.ai/",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "openai-fast", messages })
      },
      25000
    );
    const text = (await res.text()).trim();
    if (!text || /Free limit reached/i.test(text)) return null;
    try {
      const data = JSON.parse(text);
      const reply = data?.choices?.[0]?.message?.content?.trim();
      if (reply) return reply;
    } catch (_) {}
    // Pollinations düz metin cevap dönebiliyor
    if (text.length > 1 && !text.startsWith("{")) return text;
  } catch (_) {}
  return null;
}

export async function POST(request) {
  let body = {};
  try { body = await request.json(); } catch (_) {}
  const history = sanitize(body.messages);
  const lastUser = [...history].reverse().find(m => m.role === "user");
  if (!lastUser) {
    return Response.json({ reply: "Bir soru yaz, sana yardımcı olayım.", source: "site" }, { status: 400 });
  }

  const context = buildContext(lastUser.content);
  const system = context ? `${SYSTEM_BASE}\n\nSite verisi:\n${context}` : SYSTEM_BASE;
  const messages = [{ role: "system", content: system }, ...history];

  const fromOpenCode = await tryOpenCode(messages);
  if (fromOpenCode) return Response.json({ reply: fromOpenCode, source: "opencode" });

  const fromPollinations = await tryPollinations(messages);
  if (fromPollinations) return Response.json({ reply: fromPollinations, source: "free" });

  const local = localAnswer(history);
  if (local) return Response.json({ reply: local, source: "site" });

  return Response.json({
    reply:
      "Şu an yapay zekâ servisleri yoğun görünüyor. Yine de site verisinden yardımcı olabilirim: bir kahraman adı yaz (ör. Layla, Fanny), sana buildini, yeteneklerini ve counterlarını anlatayım.",
    source: "site"
  });
}

// Cek apakah environment variable di Vercel terpasang dan key Gemini diterima.
// Hanya mengembalikan true/false, isi key tidak pernah ditampilkan.
// Hanya membaca info model, bukan generate, jadi tidak memakai kuota token.
const { BASE, MODELS } = require("./_models");

async function checkModel(id, key) {
  try {
    const reply = await fetch(BASE + id, {
      headers: { "x-goog-api-key": key },
      signal: AbortSignal.timeout(8000),
    });
    if (!reply.ok) return reply.status;
    const info = await reply.json();
    return (info.supportedGenerationMethods || []).includes("generateContent") ? "ok" : "no_generateContent";
  } catch {
    return "unreachable";
  }
}

module.exports = async (req, res) => {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  const result = {
    keyFound: key !== "",
    keyWorks: false,
    appTokenFound: (process.env.SOULSONA_APP_TOKEN || "").trim() !== "",
    environment: process.env.VERCEL_ENV || "local",
  };

  if (result.keyFound) {
    const checks = await Promise.all(MODELS.map((m) => checkModel(m.id, key)));
    result.models = Object.fromEntries(MODELS.map((m, i) => [m.id, checks[i]]));
    result.keyWorks = checks.includes("ok");
  }

  // Cache singkat di CDN supaya endpoint publik ini tidak bisa dipakai membanjiri Gemini.
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=30");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.statusCode = 200;
  res.end(JSON.stringify(result));
};

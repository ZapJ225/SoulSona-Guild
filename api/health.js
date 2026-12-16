// Cek apakah environment variable di Vercel terpasang dan key Gemini diterima.
// Hanya mengembalikan true/false, isi key tidak pernah ditampilkan.
// Memakai daftar model, bukan generate, jadi tidak memakai kuota token.
const MODELS_URL = "https://generativelanguage.googleapis.com/v1beta/models?pageSize=1";

module.exports = async (req, res) => {
  const key = (process.env.GEMINI_API_KEY || "").trim();
  const result = {
    keyFound: key !== "",
    keyWorks: false,
    appTokenFound: (process.env.SOULSONA_APP_TOKEN || "").trim() !== "",
    environment: process.env.VERCEL_ENV || "local",
  };

  if (result.keyFound) {
    try {
      const reply = await fetch(MODELS_URL, {
        headers: { "x-goog-api-key": key },
        signal: AbortSignal.timeout(8000),
      });
      result.keyWorks = reply.ok;
      if (!reply.ok) result.geminiStatus = reply.status;
    } catch {
      result.geminiStatus = "unreachable";
    }
  }

  // Cache singkat di CDN supaya endpoint publik ini tidak bisa dipakai membanjiri Gemini.
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=30");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.statusCode = 200;
  res.end(JSON.stringify(result));
};

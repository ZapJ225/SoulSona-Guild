// Urutan model AI Buddy: yang pertama dipakai dulu, sisanya cadangan.
// Awalan "_" membuat Vercel tidak menjadikan file ini endpoint.
module.exports = {
  BASE: "https://generativelanguage.googleapis.com/v1beta/models/",
  MODELS: [
    { id: "gemini-4-hydrogen", timeoutMs: 25000 },
    { id: "gemini-3.5-flash-lite", timeoutMs: 15000 },
  ],
};

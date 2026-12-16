// Urutan model AI Buddy: yang pertama dipakai dulu, sisanya cadangan.
// Awalan "_" membuat Vercel tidak menjadikan file ini endpoint.
module.exports = {
  BASE: "https://generativelanguage.googleapis.com/v1beta/models/",
  MODELS: [
    { id: "gemini-4-hydrogen", timeoutMs: 25000 },
    { id: "gemini-3.6-flash", timeoutMs: 20000 },
  ],
};

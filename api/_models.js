// Urutan model AI Buddy: yang pertama dipakai dulu, sisanya cadangan.
// Total timeout harus di bawah maxDuration di vercel.json (60 detik).
// Awalan "_" membuat Vercel tidak menjadikan file ini endpoint.
module.exports = {
  BASE: "https://generativelanguage.googleapis.com/v1beta/models/",
  MODELS: [
    { id: "gemini-4-hydrogen", timeoutMs: 30000, thinking: "LOW" },
    { id: "gemini-3.5-flash-lite", timeoutMs: 25000, thinking: "MINIMAL" },
  ],
};

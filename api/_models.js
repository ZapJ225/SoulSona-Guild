// Urutan model Soula: yang pertama dipakai dulu, sisanya cadangan.
// Aplikasi berhenti menunggu setelah 30 detik, jadi total timeout harus di bawah itu.
// Awalan "_" membuat Vercel tidak menjadikan file ini endpoint.
module.exports = {
  BASE: "https://generativelanguage.googleapis.com/v1beta/models/",
  MODELS: [
    { id: "gemini-4-hydrogen", timeoutMs: 17000, thinking: "LOW" },
    { id: "gemini-3.5-flash-lite", timeoutMs: 10000, thinking: "MINIMAL" },
  ],
};

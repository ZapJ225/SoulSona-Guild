// Soula, AI Buddy di aplikasi SoulSona Guild.
// POST /api/ai-buddy. Tanpa token, supaya Soula langsung bisa dipakai.
// Penggantinya: hanya halaman kita dan APK yang diterima, plus batas pemakaian.
// Body:   { task, payload }  (daftar tugas ada di _tasks.js)
// Balasan: { ok: true, result } atau { ok: false, error: { code, message } }
// Tidak ada data pengguna yang disimpan atau dicatat di log.
const { BASE, MODELS } = require("./_models");
const { PERSONA, TASKS, takePhoto } = require("./_tasks");

const MAX_TEXT = 100000;

// Batas per IP. Memori ini per instance, jadi hanya rem pertama;
// batas yang tegas dipasang di Vercel Firewall.
const WINDOW_MS = 60000;
const MAX_PER_WINDOW = 5;
const DAY_MS = 86400000;
const MAX_PER_DAY = 60;
const hits = new Map();

class ApiError extends Error {
  // canFallback: kegagalan ini mungkin berhasil di model cadangan.
  // reason: alasan teknis singkat untuk diagnosis, tanpa data pengguna.
  constructor(status, code, message, canFallback = false, reason = "") {
    super(message);
    Object.assign(this, { status, code, canFallback, reason });
  }
}

function checkRate(req) {
  const ip = String(req.headers["x-real-ip"] || req.headers["x-forwarded-for"] || "unknown").split(",")[0].trim();
  const now = Date.now();
  if (hits.size > 1000) for (const [k, v] of hits) if (now - v.day > DAY_MS) hits.delete(k);
  let h = hits.get(ip);
  if (!h || now - h.day > DAY_MS) hits.set(ip, (h = { day: now, total: 0, start: now, count: 0 }));
  if (now - h.start > WINDOW_MS) Object.assign(h, { start: now, count: 0 });
  if (++h.count > MAX_PER_WINDOW)
    throw new ApiError(429, "rate_limited", "Terlalu sering. Coba lagi sekitar satu menit lagi.");
  if (++h.total > MAX_PER_DAY)
    throw new ApiError(429, "daily_limit", "Soula sudah banyak membantu hari ini. Coba lagi besok.");
}

// Browser selalu mengirim Origin. APK memuat halaman dari file lokal, jadi nilainya "null".
// Ini mencegah website lain menumpang, bukan mencegah orang yang sengaja memalsukannya.
function checkOrigin(req) {
  const origin = req.headers.origin;
  let host = "";
  try {
    host = new URL(origin).host;
  } catch {}
  if (origin !== "null" && (!host || host !== req.headers.host))
    throw new ApiError(403, "forbidden_origin", "Soula hanya bisa dipanggil dari aplikasi SoulSona Guild.");
}

function readRequest(req) {
  const isObject = (v) => v && typeof v === "object" && !Array.isArray(v);
  let body;
  try {
    body = req.body; // Vercel melempar error di sini kalau JSON-nya rusak
    if (typeof body === "string") body = JSON.parse(body);
  } catch {
    body = null;
  }
  if (!isObject(body) || !isObject(body.payload)) throw new ApiError(400, "bad_request", "Format data tidak valid.");
  const task = Object.hasOwn(TASKS, body.task) ? TASKS[body.task] : null;
  if (!task) throw new ApiError(400, "unknown_task", "Tugas ini belum dikenal Soula.");
  const problem = task.check(body.payload);
  if (problem) throw new ApiError(400, "invalid_input", problem);
  const { data, photo, error } = takePhoto(body.task, body.payload);
  if (error) throw new ApiError(400, "invalid_photo", error);
  const json = JSON.stringify(data);
  if (json.length > MAX_TEXT) throw new ApiError(413, "too_large", "Data yang dikirim ke Soula terlalu panjang.");
  return { task, data, parts: [{ text: "Data pengguna:\n" + json }, ...(photo ? [photo] : [])] };
}

async function askModel({ id, timeoutMs, thinking }, { task, data, parts }) {
  let status;
  let answer;
  try {
    const reply = await fetch(`${BASE}${id}:generateContent`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY.trim() },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: PERSONA + "\n\n" + task.prompt }] },
        contents: [{ role: "user", parts }],
        generationConfig: {
          responseMimeType: "application/json",
          responseJsonSchema: task.schema,
          maxOutputTokens: 8192,
          // Level terendah tiap model menjaga jawaban tetap cepat.
          thinkingConfig: { thinkingLevel: thinking },
        },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    status = reply.status;
    answer = await reply.json();
  } catch (e) {
    if (e.name === "TimeoutError" || !status) {
      const reason = e.name === "TimeoutError" ? "timeout" : e.cause?.code || e.name;
      throw new ApiError(504, "ai_unreachable", "Soula tidak merespons. Coba lagi sebentar.", true, reason);
    }
    answer = {};
  }
  if (status === 429)
    throw new ApiError(503, "ai_quota", "Kuota Soula sedang habis. Coba lagi nanti.", true, "429");
  if (status !== 200) {
    console.error("gemini", id, status, answer.error?.status);
    // 400/401/403 berarti permintaan atau key-nya salah, jadi model lain juga akan gagal.
    throw new ApiError(502, "ai_error", "Soula sedang bermasalah. Coba lagi nanti.", status === 404 || status >= 500, String(status));
  }
  const candidate = answer.candidates?.[0];
  const raw = (candidate?.content?.parts || []).filter((p) => !p.thought).map((p) => p.text || "").join("");
  if (candidate?.finishReason !== "STOP" || !raw) {
    const reason = candidate?.finishReason || answer.promptFeedback?.blockReason || "empty";
    throw new ApiError(502, "ai_no_answer", "Soula tidak bisa menjawab yang ini. Coba ubah isinya.", reason === "MAX_TOKENS", reason);
  }
  let result = null;
  try {
    result = task.tidy(JSON.parse(raw), data);
  } catch {}
  if (!result) throw new ApiError(502, "ai_bad_answer", "Jawaban Soula tidak terbaca. Coba lagi.", true, "format");
  return result;
}

async function askSoula(request) {
  const attempts = [];
  for (const [i, model] of MODELS.entries()) {
    const start = Date.now();
    const note = (result) => attempts.push({ model: model.id, result, ms: Date.now() - start });
    try {
      const result = await askModel(model, request);
      note("ok");
      return { ok: true, result, model: model.id, attempts };
    } catch (e) {
      if (!(e instanceof ApiError)) throw e;
      note(e.reason);
      console.error("attempt failed", JSON.stringify(attempts.at(-1)));
      e.attempts = attempts;
      if (!e.canFallback || i === MODELS.length - 1) throw e;
    }
  }
}

module.exports = async (req, res) => {
  const send = (status, data) => {
    res.statusCode = status;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(data));
  };
  // WebView aplikasi memuat halaman dari file lokal, jadi origin-nya "null".
  // Balasan tidak berisi rahasia; asal pemanggil diperiksa di checkOrigin.
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    return res.end();
  }
  try {
    if (req.method !== "POST") throw new ApiError(405, "method_not_allowed", "Gunakan POST.");
    checkOrigin(req);
    if (!(process.env.GEMINI_API_KEY || "").trim())
      throw new ApiError(500, "not_configured", "Soula belum dikonfigurasi di server.");
    checkRate(req);
    send(200, await askSoula(readRequest(req)));
  } catch (e) {
    if (e instanceof ApiError)
      return send(e.status, { ok: false, error: { code: e.code, message: e.message }, attempts: e.attempts });
    console.error("ai-buddy", e.name);
    send(500, { ok: false, error: { code: "server_error", message: "Terjadi kesalahan di server." } });
  }
};

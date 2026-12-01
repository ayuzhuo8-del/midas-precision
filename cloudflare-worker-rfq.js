/**
 * MIDAS Precision — Serverless Cloudflare Worker RFQ Receiver
 * Zero-cost edge backend: receives quote forms from index.html / lp.html
 * and pushes instant formatted alerts to your Telegram Bot (works in Russia & China).
 *
 * Deployment (5 minutes, Free Cloudflare Workers plan):
 * 1. Create a bot via @BotFather on Telegram -> copy TG_BOT_TOKEN
 * 2. Get your chat ID via @userinfobot -> copy TG_CHAT_ID
 * 3. Create a Cloudflare Worker, paste this file, set secrets TG_BOT_TOKEN & TG_CHAT_ID
 * 4. Put the Worker URL into main.js -> MIDAS_CONFIG.formEndpoint
 */
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Accept"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405, headers: cors });

    try {
      const fd = await request.formData();
      const get = (k) => (fd.get(k) || "").toString().trim();
      const files = fd.getAll("drawing").filter((f) => typeof f === "object" && f.name).map((f) => `${f.name} (${Math.round(f.size / 1024)} KB)`);

      const lines = [
        "🔔 *NEW MIDAS RFQ / 新外贸询盘*",
        `• Form: ${get("form") || "website"} (${get("lang") || "en"})`,
        `• Name: ${get("name") || "-"}`,
        `• Email: ${get("email") || "-"}`,
        `• Company / Region: ${[get("company"), get("country")].filter(Boolean).join(" / ") || "-"}`,
        `• Process / Material: ${[get("process"), get("material")].filter(Boolean).join(" | ") || "-"}`,
        `• Qty: ${get("qty") || "-"}`,
        `• Files: ${files.length ? files.join(", ") : "None"}`,
        `• Message: ${get("message") || "-"}`,
        `• Source: ${[get("utm_source"), get("utm_campaign"), get("yclid") ? "YandexAds" : "", get("gclid") ? "GoogleAds" : ""].filter(Boolean).join(" / ") || "Direct"}`,
        `• Page: ${get("page") || "-"}`
      ];

      if (env.TG_BOT_TOKEN && env.TG_CHAT_ID) {
        await fetch(`https://api.telegram.org/bot${env.TG_BOT_TOKEN}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chat_id: env.TG_CHAT_ID, text: lines.join("\n"), parse_mode: "Markdown" })
        });
      }

      return new Response(JSON.stringify({ ok: true }), {
        headers: { ...cors, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ ok: false, error: String(err) }), {
        status: 500,
        headers: { ...cors, "Content-Type": "application/json" }
      });
    }
  }
};

/* IIK × Huizhou Midas — Silent Private Telemetry Pulse (Zero UI Footprint) */
(function () {
  if (typeof window === "undefined") return;
  const NS = "iik-midas-7f3a9c2e";
  const BASE = "https://abacus.jasoncameron.dev/hit/" + NS + "/";

  // Secret owner shortcut: Ctrl+Shift+L opens private dashboard
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === "L" || e.key === "l")) {
      e.preventDefault();
      window.location.href = "/iik-owner-desk/";
    }
  });

  // Secret footer 5-tap trigger (no visual clue for visitors)
  document.addEventListener("DOMContentLoaded", () => {
    const footCopy = document.querySelector(".footer-bottom span, .sol-foot > .container > div:last-child");
    if (!footCopy) return;
    let taps = 0;
    let timer = null;
    footCopy.addEventListener("click", () => {
      taps += 1;
      clearTimeout(timer);
      if (taps >= 5) {
        taps = 0;
        window.location.href = "/iik-owner-desk/";
        return;
      }
      timer = setTimeout(() => { taps = 0; }, 2200);
    });
  });

  // Skip owner's own excluded browsers, private desk itself, local previews, or search crawlers
  const p = (window.location.pathname || "/").toLowerCase();
  if (p.includes("iik-owner-desk")) return;
  if (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") return;
  try {
    if (localStorage.getItem("iik_owner_ignore") === "1") return;
  } catch {}
  if (/googlebot|bingbot|yandexbot|baiduspider|slurp|duckduckbot|ahrefsbot|semrushbot|mj12bot|dotbot/i.test(navigator.userAgent || "")) {
    return;
  }

  function ping(key) {
    try {
      fetch(BASE + encodeURIComponent(key), { method: "GET", mode: "cors", keepalive: true }).catch(() => {});
    } catch {}
  }
  window.iikTrack = function (key) {
    if (key && /^[a-z0-9_-]{2,40}$/i.test(key)) ping(key);
  };

  function bjDateKey() {
    const now = new Date(Date.now() + 8 * 3600 * 1000);
    const y = now.getUTCFullYear();
    const m = String(now.getUTCMonth() + 1).padStart(2, "0");
    const d = String(now.getUTCDate()).padStart(2, "0");
    return "pv_day_" + y + m + d;
  }

  function pageKey(path) {
    if (path === "/" || path === "/index.html") return "pg_home";
    if (path.includes("lp.html")) return "pg_lp";
    if (path.includes("dfm-teardown")) return "pg_dfm_teardown";
    if (path.includes("sample-drop")) return "pg_sample_drop";
    if (path.includes("500t-deep-drawn-pump-housings-sourcing-guide")) return "pg_500t_guide";
    if (path.includes("hydraulic-cylinder-barrel-long-shaft-sourcing-guide")) return "pg_hyd_guide";
    if (path.includes("316l-qdc-cnc-machining-cost-guide")) return "pg_qdc_cost";
    if (path.includes("uqd-uqdb-quick-disconnect-cnc-machining")) return "pg_uqd_guide";
    if (path.includes("316l-quick-disconnect-uqd-liquid-cooling")) return "pg_qdc_uqd";
    if (path.includes("hydraulic-cylinder-barrels")) return "pg_hydraulics";
    if (path.includes("500t-deep-drawn-pump")) return "pg_500t_pump";
    if (path.includes("4-axis-mill-turn")) return "pg_4axis";
    if (path.includes("mining-dth-hammer")) return "pg_mining_dth";
    if (path.includes("316l-stainless-valves")) return "pg_316l_valves";
    if (path.includes("thin-wall-sleeves")) return "pg_thin_wall";
    if (path.includes("500t-deep-drawing-vs-cnc")) return "pg_calc_500t";
    if (path.includes("china-direct-cnc-vs-online")) return "pg_vs_brokers";
    if (path.includes("/solutions")) return "pg_solutions";
    return "pg_other";
  }

  // Record pageview (Total + Daily UTC+8 + Per-Page)
  ping("pv_total");
  ping(bjDateKey());
  ping(pageKey(p));

  // Record Unique Session & Browser Language once per session
  try {
    if (!sessionStorage.getItem("iik_uv_logged")) {
      sessionStorage.setItem("iik_uv_logged", "1");
      ping("uv_total");
      const ql = new URLSearchParams(window.location.search).get("lang") || "";
      const nl = (ql || navigator.language || "en").toLowerCase();
      if (nl.startsWith("zh")) ping("lang_zh");
      else if (nl.startsWith("ru")) ping("lang_ru");
      else ping("lang_en");
    }
  } catch {}

  // Track high-intent clicks & micro-conversions (PDF, WhatsApp, CAD drop, Estimator, RFQ)
  document.addEventListener("click", (e) => {
    const a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (a) {
      const href = (a.getAttribute("href") || "").toLowerCase();
      if (href.includes(".pdf")) ping("ev_pdf");
      else if (href.includes("wa.me/") || href.includes("whatsapp.com")) ping("ev_wa");
    }
    const estBtn = e.target && e.target.closest ? e.target.closest("#estApply") : null;
    if (estBtn) ping("ev_est_apply");
  }, true);

  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t && t.type === "file" && t.files && t.files.length > 0) {
      ping("ev_cad_drop");
    }
  }, true);

  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (f && (f.id === "rfqForm" || f.classList.contains("js-sol-rfq") || f.tagName === "FORM")) {
      ping("ev_rfq");
    }
  }, true);
})();

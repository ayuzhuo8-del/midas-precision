/* ==========================================================
   MIDAS Precision — site behavior + 3-lang i18n + ad tracking
   ========================================================== */

/* ---- 1. CONFIG: fill these before launching ads ---- */
window.MIDAS_CONFIG = Object.assign({
  ga4: "",            // e.g. "G-XXXXXXXXXX"
  googleAdsId: "",    // e.g. "AW-123456789"
  googleAdsLabel: "", // conversion label for lead, e.g. "AbCdEfGh"
  metaPixel: "",      // e.g. "123456789012345"
  linkedin: "",       // LinkedIn Insight partner id
  linkedinConv: "",   // LinkedIn conversion id
  yandexMetrika: "",  // Yandex Metrika counter ID for Russia ads, e.g. "12345678"
  cfBeaconToken: "",  // Optional Cloudflare Web Analytics token
  whatsapp: "8613760460848",          // digits only, with country code (+86 137 6046 0848)
  email: "ayuzhuo8@iikunm.online",
  formToken: "26c63ee6065c0d53ed9a8b6587c6db0b", // Activated FormSubmit anonymous token for ayuzhuo8@iikunm.online
  formEndpoint: "https://formsubmit.co/ajax/26c63ee6065c0d53ed9a8b6587c6db0b",
  formMultipartEndpoint: "https://formsubmit.co/26c63ee6065c0d53ed9a8b6587c6db0b"
}, window.MIDAS_CONFIG || {});
const C = window.MIDAS_CONFIG;
const I18N = window.MIDAS_I18N || { en: {}, zh: {}, ru: {} };
const IS_LP = !!document.querySelector("[data-dki]");

/* ---- 2. Load ad pixels only when IDs are set ---- */
(function loadPixels(){
  window.dataLayer = window.dataLayer || [];
  window.gtag = function(){ dataLayer.push(arguments); };
  if (C.ga4 || C.googleAdsId){
    const s=document.createElement("script"); s.async=true;
    s.src="https://www.googletagmanager.com/gtag/js?id="+(C.ga4||C.googleAdsId);
    document.head.appendChild(s);
    gtag("js", new Date());
    if (C.ga4) gtag("config", C.ga4);
    if (C.googleAdsId) gtag("config", C.googleAdsId);
  }
  if (C.metaPixel){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq("init", C.metaPixel); fbq("track","PageView");
  }
  if (C.linkedin){
    window._linkedin_partner_id=C.linkedin; window._linkedin_data_partner_ids=[C.linkedin];
    const s=document.createElement("script"); s.async=true; s.src="https://snap.licdn.com/li.lms-analytics/insight.min.js"; document.head.appendChild(s);
  }
  if (C.yandexMetrika){
    const id=Number(C.yandexMetrika);
    window.ym=window.ym||function(){(window.ym.a=window.ym.a||[]).push(arguments)};
    window.ym.l=1*new Date();
    const s=document.createElement("script"); s.async=true; s.src="https://mc.yandex.ru/metrika/tag.js"; document.head.appendChild(s);
    window.ym(id,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
  }
  if (C.cfBeaconToken){
    const s=document.createElement("script"); s.defer=true; s.src="https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({token: C.cfBeaconToken}));
    document.head.appendChild(s);
  }
})();

function track(event, params={}){
  try{
    dataLayer.push(Object.assign({event}, params));
    if (window.gtag && (C.ga4||C.googleAdsId)) gtag("event", event, params);
    if (window.fbq) fbq("trackCustom", event, params);
    if (window.ym && C.yandexMetrika) ym(Number(C.yandexMetrika), "reachGoal", event, params);
  }catch(e){}
}
function trackLead(formName){
  track("generate_lead", {form: formName, lang: currentLang});
  if (window.gtag && C.googleAdsId && C.googleAdsLabel) gtag("event","conversion",{send_to:C.googleAdsId+"/"+C.googleAdsLabel});
  if (window.fbq) fbq("track","Lead",{content_name:formName});
  if (window.lintrk && C.linkedinConv) lintrk("track",{conversion_id:C.linkedinConv});
}

/* ---- 3. UTM / click-id capture (Google, Meta, LinkedIn, Yandex yclid) ---- */
const ATTR_KEYS=["utm_source","utm_medium","utm_campaign","utm_term","utm_content","gclid","fbclid","li_fat_id","yclid"];
(function captureAttribution(){
  const q=new URLSearchParams(location.search); const saved=JSON.parse(localStorage.getItem("midas_attr")||"{}");
  let changed=false;
  ATTR_KEYS.forEach(k=>{ if(q.get(k)){ saved[k]=q.get(k); changed=true; } });
  if(!saved.landing){ saved.landing=location.pathname; saved.referrer=document.referrer; saved.first_seen=new Date().toISOString(); changed=true; }
  if(changed) localStorage.setItem("midas_attr", JSON.stringify(saved));
})();
function getAttr(){ return JSON.parse(localStorage.getItem("midas_attr")||"{}"); }

/* ---- 4. Trilingual engine (URL ?lang=zh|en|ru > localStorage > browser language) ---- */
const SUPPORTED = ["zh","en","ru"];
function detectLang(){
  const q=(new URLSearchParams(location.search).get("lang")||"").toLowerCase();
  if(SUPPORTED.includes(q)) return q;
  const saved=localStorage.getItem("midas_lang");
  if(SUPPORTED.includes(saved)) return saved;
  const navLang=(navigator.language||"").toLowerCase();
  if(navLang.startsWith("ru")) return "ru";
  if(navLang.startsWith("zh")) return "zh";
  return "en";
}
let currentLang = detectLang();
let matcherIdx = 0;

function updateContactLinks(){
  const dict = I18N[currentLang] || I18N.en;
  const waDigits = String(C.whatsapp || "8613760460848").replace(/\D/g, "");
  const waUrl = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(dict._wa_text || "Hi Aaronz (IIKUNM / MIDAS), I'd like a quote for precision CNC / stamping parts.");
  document.querySelectorAll(".js-wa").forEach(a=>{ a.href=waUrl; a.target="_blank"; a.rel="noopener"; });
  document.querySelectorAll(".js-mail").forEach(a=>{ a.href="mailto:"+C.email; a.textContent=C.email; });
}

function renderMatcher(i){
  const box=document.getElementById("matcherBox"); if(!box) return;
  const dict = I18N[currentLang] || I18N.en;
  const parts = dict.parts || [];
  if(!parts.length) return;
  matcherIdx = i;
  const tabs=box.querySelector(".m-tabs"), content=box.querySelector(".m-content");
  tabs.innerHTML=parts.map((p,idx)=>`<button class="m-tab${idx===i?" active":""}" role="tab" data-i="${idx}"><span class="ic"><svg><use href="#${p.icon}"/></svg></span><span><b>${p.t}</b><small>${p.s}</small></span></button>`).join("");
  const p=parts[i];
  const ctaLabel = currentLang==="en" ? (dict.mat_cta_pre + p.t.toLowerCase()) : (dict.mat_cta_pre + p.t);
  content.innerHTML=`<div class="fade-swap"><span class="eyebrow">${dict.mat_rec}</span><h3 style="margin-top:16px">${p.h}</h3><p>${p.p}</p>
    <div class="m-metrics">${p.m.map(x=>`<div class="m-metric"><div class="v gold">${x[0]}</div><div class="k">${x[1]}</div></div>`).join("")}</div>
    <div class="m-parts">${p.parts.map(x=>`<span class="chip">${x}</span>`).join("")}</div>
    <a href="#quote" class="btn btn-gold" data-track="matcher_${p.k}">${ctaLabel} <svg class="arrow"><use href="#i-arrow"/></svg></a></div>`;
  content.querySelector("[data-track]").addEventListener("click",()=>track("cta_click",{cta:"matcher_"+p.k}));
}

function applyDki(){
  const el=document.querySelector("[data-dki]"); if(!el) return;
  const dict = I18N[currentLang] || I18N.en;
  const k=new URLSearchParams(location.search).get("h");
  if(k && dict.dki && dict.dki[k]){
    el.innerHTML = dict.dki[k];
    track("dki_headline",{key:k, lang:currentLang});
  }
}

function applyLang(lang, save){
  currentLang = SUPPORTED.includes(lang) ? lang : "en";
  if(save) localStorage.setItem("midas_lang", currentLang);
  document.documentElement.lang = currentLang==="zh" ? "zh-CN" : currentLang;
  const dict = I18N[currentLang] || I18N.en;
  document.title = IS_LP ? (dict._title_lp || document.title) : (dict._title_home || document.title);

  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>{
    const key = el.dataset.i18nPh;
    if(dict[key] !== undefined) el.placeholder = dict[key];
  });

  const yr=document.getElementById("yr"); if(yr) yr.textContent=new Date().getFullYear();

  document.querySelectorAll(".lang-switch").forEach(sw=>{
    sw.querySelectorAll("[data-set-lang]").forEach(sp=>{
      sp.classList.toggle("active", sp.dataset.setLang === currentLang);
    });
  });

  renderMatcher(matcherIdx);
  applyDki();
  updateContactLinks();
}

document.querySelectorAll(".lang-switch").forEach(sw=>{
  sw.addEventListener("click", e=>{
    const target = e.target.closest("[data-set-lang]");
    const next = target ? target.dataset.setLang : SUPPORTED[(SUPPORTED.indexOf(currentLang)+1)%SUPPORTED.length];
    if(next !== currentLang){
      applyLang(next, true);
      track("language_switch", {lang: next});
    }
  });
});

/* matcher tab click */
const matcherBox=document.getElementById("matcherBox");
if(matcherBox){
  matcherBox.querySelector(".m-tabs").addEventListener("click", e=>{
    const b=e.target.closest(".m-tab"); if(!b) return;
    renderMatcher(+b.dataset.i);
    const parts=(I18N[currentLang]||I18N.en).parts||[];
    if(parts[+b.dataset.i]) track("matcher_select",{part:parts[+b.dataset.i].k});
  });
}

document.addEventListener("click", e=>{
  const wa=e.target.closest(".js-wa");
  if(wa){ track("contact_whatsapp",{place:wa.dataset.track||"link"}); return; }
  const tr=e.target.closest("[data-track]");
  if(tr) track("cta_click",{cta:tr.dataset.track});
});

/* ---- 5. Forms (connected to ayuzhuo8@iikunm.online via FormSubmit AJAX) ---- */
const FORM_SUBJECTS = {
  hero_rfq: "【官网新询盘 · 顶部快询】IIKUNM Website RFQ",
  main_quote: "【官网新询盘 · 详细报价】IIKUNM Website Quote",
  lp_quote: "【着陆页新询盘】IIKUNM Landing Page RFQ",
  guide_download: "【官网留资 · 领取降本指南】IIKUNM Guide Lead",
  exit_offer: "【官网留资 · 免费首件打样】IIKUNM Sample Lead"
};
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024; // 8 MB safe limit for email delivery

document.querySelectorAll(".dropzone input[type=file]").forEach(inp=>{
  const dz=inp.closest(".dropzone"), out=dz.querySelector(".file-name");
  inp.addEventListener("change",()=>{
    if(inp.files.length){
      const total=[...inp.files].reduce((s,f)=>s+f.size,0);
      const names=[...inp.files].map(f=>`${f.name} (${(f.size/1048576).toFixed(2)}MB)`).join(", ");
      out.style.display="block";
      out.textContent = total > MAX_UPLOAD_BYTES
        ? `✓ ${names} — >8MB file: contact info sends now; please also email CAD to ${C.email}`
        : `✓ ${names}`;
      track("file_attached");
    }
  });
  ["dragenter","dragover"].forEach(e=>dz.addEventListener(e,()=>dz.classList.add("drag")));
  ["dragleave","drop"].forEach(e=>dz.addEventListener(e,()=>dz.classList.remove("drag")));
});

function buildLeadFormData(form, includeFiles){
  const fd = new FormData();
  const formName = form.dataset.form || "website_form";
  const emailVal = (form.querySelector("input[type=email]")?.value || "").trim();
  const subjBase = FORM_SUBJECTS[formName] || "【官网新询盘】IIKUNM Website Lead";
  fd.append("_subject", emailVal ? `${subjBase} — ${emailVal}` : subjBase);
  fd.append("_template", "table");
  fd.append("_captcha", "false");
  fd.append("_honey", "");
  if(emailVal) fd.append("_replyto", emailVal);

  const raw = new FormData(form);
  const attachedFiles = [];
  for(const [k, v] of raw.entries()){
    if(v instanceof File){
      if(v.name && v.size > 0) attachedFiles.push(v);
    } else if(String(v).trim()){
      fd.append(k, String(v).trim());
    }
  }
  fd.append("form_source", formName);
  fd.append("language", currentLang);
  fd.append("page_url", location.href);
  fd.append("submitted_at", new Date().toISOString());
  Object.entries(getAttr()).forEach(([k,v])=>{ if(v) fd.append(k,v); });

  if(attachedFiles.length){
    const totalBytes = attachedFiles.reduce((s,f)=>s+f.size,0);
    fd.append("attached_files", attachedFiles.map(f=>`${f.name} (${(f.size/1024).toFixed(1)} KB)`).join(", "));
    if(includeFiles && totalBytes <= MAX_UPLOAD_BYTES){
      attachedFiles.forEach(f=>fd.append("attachment", f, f.name));
    } else if(totalBytes > MAX_UPLOAD_BYTES){
      fd.append("attachment_note", `Files exceed 8MB email limit (${(totalBytes/1048576).toFixed(2)} MB); reply to buyer to receive CAD files.`);
    } else {
      fd.append("attachment_note", "Submitted without binary attachment fallback; reply to buyer to request CAD drawing.");
    }
  }
  return { fd, hasFiles: attachedFiles.length > 0 };
}

async function postLeadAjax(endpoint, fd){
  const res = await fetch(endpoint, { method: "POST", body: fd, headers: { Accept: "application/json" } });
  let data = {};
  try{ data = await res.json(); }catch(_){}
  const ok = res.ok && (data.success === true || data.success === "true" || data.ok === true);
  return { ok, status: res.status, data };
}

async function postLeadMultipart(endpoint, fd){
  // FormSubmit standard non-AJAX endpoint supports real binary file attachments (up to 8 MB)
  fd.append("_next", location.origin + location.pathname + "?submitted=1");
  const res = await fetch(endpoint, { method: "POST", body: fd, redirect: "follow" });
  return { ok: res.ok || res.status === 200 || res.type === "opaque", status: res.status };
}

document.querySelectorAll("form.js-lead").forEach(form=>{
  let started=false;
  form.addEventListener("input",()=>{ if(!started){ started=true; track("form_start",{form:form.dataset.form}); } });
  form.addEventListener("submit", async e=>{
    e.preventDefault();
    const email=form.querySelector("input[type=email]");
    let ok=true;
    form.querySelectorAll("[required]").forEach(f=>{
      const bad=!f.value.trim() || (f.type==="email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.style.borderColor=bad?"#e06a5e":""; if(bad) ok=false;
    });
    if(!ok){ (form.querySelector("[required][style*='e06a5e']")||email).focus(); return; }

    let errEl = form.querySelector(".form-err");
    if(errEl) errEl.remove();

    const btn=form.querySelector("button[type=submit]");
    const origHtml = btn ? btn.innerHTML : "";
    if(btn){
      btn.disabled=true; btn.style.opacity=.7;
      btn.textContent = currentLang==="zh" ? "正在发送至邮箱..." : (currentLang==="ru" ? "Отправка..." : "Sending...");
    }

    let delivered = false;
    if(C.formEndpoint){
      try{
        const first = buildLeadFormData(form, true);
        const hasAttachableBinary = first.hasFiles && first.fd.has("attachment");
        if(hasAttachableBinary && C.formMultipartEndpoint){
          // Send real binary CAD/PDF attachment via FormSubmit standard multipart endpoint
          let r = await postLeadMultipart(C.formMultipartEndpoint, first.fd);
          if(!r.ok){
            const retry = buildLeadFormData(form, false);
            r = await postLeadAjax(C.formEndpoint, retry.fd);
          }
          delivered = r.ok;
        } else {
          const r = await postLeadAjax(C.formEndpoint, first.fd);
          delivered = r.ok;
        }
      }catch(err){
        console.warn("Lead submit primary error, trying AJAX text fallback:", err);
        try{
          const retry = buildLeadFormData(form, false);
          const r2 = await postLeadAjax(C.formEndpoint, retry.fd);
          delivered = r2.ok;
        }catch(err2){
          console.warn("Lead submit fallback error:", err2);
        }
      }
    }

    if(delivered){
      form.classList.add("sent");
      trackLead(form.dataset.form);
      sessionStorage.setItem("midas_lead","1");
    } else {
      if(btn){ btn.disabled=false; btn.style.opacity=1; btn.innerHTML=origHtml; }
      const box = document.createElement("div");
      box.className = "form-err";
      const waLink = `https://wa.me/${String(C.whatsapp||"8613760460848").replace(/\D/g,"")}`;
      box.innerHTML = currentLang==="zh"
        ? `提交暂时遇阻，请直接发送至 <a href="mailto:${C.email}">${C.email}</a> 或点击 <a href="${waLink}" target="_blank" rel="noopener">WhatsApp</a> 联系我们。`
        : (currentLang==="ru"
          ? `Ошибка отправки. Пожалуйста, напишите напрямую на <a href="mailto:${C.email}">${C.email}</a> или в <a href="${waLink}" target="_blank" rel="noopener">WhatsApp</a>.`
          : `Submission hiccup — please email directly to <a href="mailto:${C.email}">${C.email}</a> or message us on <a href="${waLink}" target="_blank" rel="noopener">WhatsApp</a>.`);
      form.appendChild(box);
    }
  });
});

/* ---- 6. Nav, progress, reveal ---- */
const nav=document.getElementById("nav"), prog=document.getElementById("progress");
addEventListener("scroll",()=>{
  const y=scrollY; if(nav) nav.classList.toggle("scrolled", y>30);
  if(prog) prog.style.width=(y/(document.documentElement.scrollHeight-innerHeight)*100)+"%";
},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target);} }),{threshold:.12,rootMargin:"0px 0px -40px 0px"});
document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

/* counters */
const cio=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting) return; const el=en.target; cio.unobserve(el);
  const end=parseInt(el.dataset.count,10), pad=el.dataset.pad?parseInt(el.dataset.pad):0, sep=el.dataset.sep;
  const t0=performance.now(), dur=1600;
  (function step(t){ const p=Math.min((t-t0)/dur,1), v=Math.round(end*(1-Math.pow(1-p,4)));
    let s=String(v); if(pad) s=s.padStart(pad,"0"); if(sep) s=v.toLocaleString("en-US");
    el.textContent=s; if(p<1) requestAnimationFrame(step); })(t0);
}),{threshold:.5});
document.querySelectorAll("[data-count]").forEach(el=>cio.observe(el));

/* card spotlight */
document.querySelectorAll(".card").forEach(c=>c.addEventListener("pointermove",e=>{
  const r=c.getBoundingClientRect(); c.style.setProperty("--mx",(e.clientX-r.left)+"px"); c.style.setProperty("--my",(e.clientY-r.top)+"px");
}));

/* ---- 7. Exit-intent modal ---- */
(function exitIntent(){
  const m=document.getElementById("exitModal"); if(!m) return;
  const open=()=>{ if(sessionStorage.getItem("midas_exit")||sessionStorage.getItem("midas_lead")) return;
    sessionStorage.setItem("midas_exit","1"); m.classList.add("open"); m.setAttribute("aria-hidden","false"); track("exit_offer_shown"); };
  const close=()=>{ m.classList.remove("open"); m.setAttribute("aria-hidden","true"); };
  m.querySelectorAll("[data-close]").forEach(b=>b.addEventListener("click",close));
  m.addEventListener("click",e=>{ if(e.target===m) close(); });
  addEventListener("keydown",e=>{ if(e.key==="Escape") close(); });
  setTimeout(()=>document.addEventListener("mouseout",e=>{ if(!e.relatedTarget && e.clientY<10) open(); }),8000);
  if(matchMedia("(max-width:640px)").matches) setTimeout(open,45000);
  const now=new Date(), end=new Date(now.getFullYear(),now.getMonth()+1,1);
  const T=id=>m.querySelector(`[data-t="${id}"]`);
  (function tick(){ let d=Math.max(0,end-new Date()); const D=Math.floor(d/864e5); d%=864e5; const H=Math.floor(d/36e5); d%=36e5; const M=Math.floor(d/6e4); const S=Math.floor(d%6e4/1e3);
    [["d",D],["h",H],["m",M],["s",S]].forEach(([k,v])=>{ const el=T(k); if(el) el.textContent=String(v).padStart(2,"0"); }); setTimeout(tick,1000); })();
})();

/* ---- 8. Privacy & NDA modal + gentle nudges + scroll depth ---- */
(function legalModalInit(){
  const btn = document.getElementById("openLegalBtn");
  const modal = document.getElementById("legalModal");
  if(!btn || !modal) return;
  const open = ()=>{ modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); track("legal_modal_open"); };
  const close = ()=>{ modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); };
  btn.addEventListener("click", open);
  modal.querySelectorAll("[data-legal-close]").forEach(b=>b.addEventListener("click", close));
  modal.addEventListener("click", e=>{ if(e.target===modal) close(); });
  addEventListener("keydown", e=>{ if(e.key==="Escape" && modal.classList.contains("open")) close(); });
})();

setTimeout(()=>{
  const el = document.querySelector(".wa");
  if(el){ el.classList.add("show-tip"); setTimeout(()=>el.classList.remove("show-tip"),6000); }
},12000);
setTimeout(()=>{ const t=document.getElementById("toast"); if(t && !sessionStorage.getItem("midas_lead")){ t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),7000);} },25000);

(function depth(){ const marks=[25,50,75,90], hit={};
  addEventListener("scroll",()=>{ const p=scrollY/(document.documentElement.scrollHeight-innerHeight)*100;
    marks.forEach(m=>{ if(p>=m && !hit[m]){ hit[m]=1; track("scroll_depth",{percent:m}); } }); },{passive:true}); })();

/* ---- 9. Initialize active language ---- */
applyLang(currentLang, false);

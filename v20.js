/* ==========================================================
   MIDAS Precision v20 — Interactive Industrial Modules
   3D CAD Part Inspector · Machine Park · GOST Materials ·
   Lead-Time Estimator · Enterprise Team & Audit
   ========================================================== */
(function(){
  const V20 = window.MIDAS_V20 || {};
  let activeMatCat = "ss";
  let estState = { proc: 0, mat: 0, qty: 2, tol: 2 };
  let cadMode = "solid"; // solid | wire | dim

  function lang(){
    const l = document.documentElement.lang || "en";
    if(l.startsWith("ru")) return "ru";
    if(l.startsWith("zh")) return "zh";
    return "en";
  }
  function D(){ return V20[lang()] || V20.en; }

  /* ---- 1. Render all v20 text & structured sections ---- */
  function renderV20(){
    const d = D(); if(!d) return;
    document.querySelectorAll("[data-v20]").forEach(el=>{
      const k = el.dataset.v20;
      if(d[k] !== undefined) el.innerHTML = d[k];
    });

    // Persona dual lists
    const eList = document.getElementById("dualEngList");
    if(eList && d.dual_e_l) eList.innerHTML = d.dual_e_l.map(x=>`<li>${x}</li>`).join("");
    const pList = document.getElementById("dualProcList");
    if(pList && d.dual_p_l) pList.innerHTML = d.dual_p_l.map(x=>`<li>${x}</li>`).join("");

    // Full 11-row Machine Park table
    const parkHead = document.getElementById("parkHead");
    const parkBody = document.getElementById("parkBody");
    if(parkHead && d.park_th) parkHead.innerHTML = `<tr>${d.park_th.map(h=>`<th>${h}</th>`).join("")}</tr>`;
    if(parkBody && d.park_rows){
      parkBody.innerHTML = d.park_rows.map(r=>`<tr>
        <td class="idx-cell">${r[0]}</td>
        <td><b>${r[1]}</b></td>
        <td class="qty-cell">${r[2]}</td>
        <td class="tol-cell">${r[3]}</td>
        <td style="color:var(--muted)">${r[4]}</td>
      </tr>`).join("");
    }

    // GOST / ISO Material Matrix
    renderMaterials();

    // Production & Lead-Time Estimator
    renderEstimator();

    // Hero Executive Dossier rows
    const hdRows = document.getElementById("hdRows");
    if(hdRows && d.hd_rows){
      hdRows.innerHTML = d.hd_rows.map(r=>`<li${r[2]?' class="hd-highlight"':''}><span>${r[0]}</span><span>${r[1]}</span></li>`).join("");
    }

    // Corporate Architecture Pillars (IIK Commercial Division x Huizhou Midas Factory)
    const corpPillars = document.getElementById("corpPillars");
    if(corpPillars && d.div_p1 && d.div_p2){
      corpPillars.innerHTML = `
        <div class="corp-pillar is-iik">
          <span class="cp-code">${d.div_p1.code}</span>
          <h4>${d.div_p1.title}</h4>
          <span class="cp-sub">${d.div_p1.sub}</span>
          <ul>${d.div_p1.items.map(x=>`<li>${x}</li>`).join("")}</ul>
        </div>
        <div class="corp-bridge" aria-hidden="true">
          <div class="corp-bridge-icon">⇄</div>
          <span>${d.div_bridge || "DIRECT GROUP"}</span>
        </div>
        <div class="corp-pillar">
          <span class="cp-code">${d.div_p2.code}</span>
          <h4>${d.div_p2.title}</h4>
          <span class="cp-sub">${d.div_p2.sub}</span>
          <ul>${d.div_p2.items.map(x=>`<li>${x}</li>`).join("")}</ul>
        </div>`;
    }
    const corpVerify = document.getElementById("corpVerifyBar");
    if(corpVerify && d.div_verify){
      corpVerify.innerHTML = d.div_verify.map(x=>`<span>${x}</span>`).join("");
    }

    // Enterprise Team + Requisites
    const teamGrid = document.getElementById("teamCards");
    if(teamGrid && d.team){
      teamGrid.innerHTML = d.team.map(t=>`<div class="team-card"><div class="n">${t[0]}</div><b>${t[1]}</b><small>${t[2]}</small></div>`).join("");
    }
    const reqTable = document.getElementById("auditReq");
    if(reqTable && d.audit_req){
      reqTable.innerHTML = d.audit_req.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("");
    }
  }

  /* ---- 2. GOST / ISO Materials interactive tabs ---- */
  function renderMaterials(){
    const d = D();
    const tabsEl = document.getElementById("matTabs");
    const headEl = document.getElementById("matHead");
    const bodyEl = document.getElementById("matBody");
    if(!tabsEl || !d.mat_cats) return;
    tabsEl.innerHTML = d.mat_cats.map(c=>`<button type="button" class="mat-tab${c.id===activeMatCat?" active":""}" data-mat-cat="${c.id}">${c.name}</button>`).join("");
    const cur = d.mat_cats.find(c=>c.id===activeMatCat) || d.mat_cats[0];
    headEl.innerHTML = `<tr>${d.mat_th.map(h=>`<th>${h}</th>`).join("")}</tr>`;
    bodyEl.innerHTML = cur.rows.map(r=>`<tr>
      <td class="qty-cell">${r[0]}</td>
      <td class="tol-cell">${r[1]}</td>
      <td style="color:var(--muted)">${r[2]}</td>
      <td>${r[3]}</td>
    </tr>`).join("");
  }

  document.addEventListener("click", e=>{
    const tab = e.target.closest("[data-mat-cat]");
    if(tab){
      activeMatCat = tab.dataset.matCat;
      renderMaterials();
    }
    const seg = e.target.closest("[data-est-group]");
    if(seg){
      estState[seg.dataset.estGroup] = +seg.dataset.estVal;
      renderEstimator();
    }
    const cm = e.target.closest("[data-cad-mode]");
    if(cm){
      cadMode = cm.dataset.cadMode;
      document.querySelectorAll("[data-cad-mode]").forEach(b=>b.classList.toggle("active", b.dataset.cadMode===cadMode));
    }
    if(e.target.closest("#printPassport")){
      window.print();
    }
    if(e.target.closest("#transferEstBtn")){
      const d = D();
      const summary = `[Estimator] ${d.calc_procs[estState.proc]} | ${d.calc_mats[estState.mat]} | ${d.calc_qtys[estState.qty]} | ${d.calc_tols[estState.tol]}`;
      const msg = document.querySelector("#quote textarea[name='message']");
      const qty = document.querySelector("#quote input[name='qty']");
      if(msg){ msg.value = summary + (msg.value ? "\n" + msg.value : ""); msg.style.borderColor="#d1ae6c"; }
      if(qty && !qty.value) qty.value = d.calc_qtys[estState.qty];
      const qEl = document.getElementById("quote");
      if(qEl) qEl.scrollIntoView({behavior:"smooth"});
    }
    if(e.target.closest("#bookAuditBtn")){
      const l = lang();
      const note = l==="ru" ? "Запрос: 15-минутный онлайн видео-аудит цеха (WhatsApp)." : (l==="zh" ? "预约：15分钟视频连线云验厂（WhatsApp / 微信查看设备与品质室）。" : "Request: 15-minute live video factory audit (WhatsApp).");
      const msg = document.querySelector("#quote textarea[name='message']");
      if(msg && !msg.value.includes("15")){ msg.value = note + (msg.value ? "\n" + msg.value : ""); msg.style.borderColor="#d1ae6c"; }
      const qEl = document.getElementById("quote");
      if(qEl) qEl.scrollIntoView({behavior:"smooth"});
    }
  });

  /* ---- 3. Interactive Batch & Lead-Time Estimator ---- */
  function renderEstimator(){
    const d = D();
    const box = document.getElementById("calcControls");
    if(!box || !d.calc_procs) return;
    const renderGroup = (key, label, items)=>`
      <div class="calc-group">
        <label>${label}</label>
        <div class="seg-btns">${items.map((it,i)=>`<button type="button" class="seg-btn${estState[key]===i?" active":""}" data-est-group="${key}" data-est-val="${i}">${it}</button>`).join("")}</div>
      </div>`;
    box.innerHTML =
      renderGroup("proc", d.calc_l1, d.calc_procs) +
      renderGroup("mat", d.calc_l2, d.calc_mats) +
      renderGroup("qty", d.calc_l3, d.calc_qtys) +
      renderGroup("tol", d.calc_l4, d.calc_tols);

    const l = lang();
    const lines = {
      ru: ["20× Токарно-фрезерные (±0,005)", "53× Линейные ЧПУ (±0,005)", "10× Длинные валы 500L (±0,02)", "5× Прессы до 500Т + шлифовка"],
      zh: ["20台 动力刀塔车铣复合 (±0.005)", "53台 排刀车铣/车床 (±0.005)", "10台 500L长轴/双通道 (±0.02)", "5台 冲床/500T油压 + 磨床"],
      en: ["20× Live-Tool Mill-Turn (±0.005)", "53× Gang-Tool CNC (±0.005)", "10× Long-Shaft 500L (±0.02)", "5× Presses to 500T + Grinders"]
    };
    const baseFai = [5, 3, 6, 7][estState.proc] + (estState.mat===4 ? 2 : 0) + (estState.tol===2 ? 1 : 0);
    const serialMin = [7, 10, 14, 18][estState.qty] + (estState.proc===3 ? 4 : 0);
    const serialMax = serialMin + 6;
    const dayU = l==="ru" ? " дн." : (l==="zh" ? " 天" : " days");
    const qcMap = {
      ru: ["Патруль 30 мин + отчёт ОТК", "100% ключевых + 30 мин ОТК", "100% 2.5D ОТК + протокол"],
      zh: ["30分钟巡检 + 尺寸报告", "每件测重点 + 30分钟巡检", "2.5次元 100%全检 + 报告"],
      en: ["30-min patrol + QC report", "100% key-dim + 30-min patrol", "100% 2.5D QC Lab + report"]
    };

    const set = (id, v)=>{ const el=document.getElementById(id); if(el) el.textContent=v; };
    set("estLine", lines[l][estState.proc]);
    set("estFai", baseFai + "–" + (baseFai+2) + dayU);
    set("estSerial", serialMin + "–" + serialMax + dayU);
    set("estQc", qcMap[l][estState.tol]);
  }

  /* ---- 4. Zero-Dependency 3D Precision Shaft-Fitting CAD Inspector ---- */
  function initCadViewer(){
    const canvas = document.getElementById("cadCanvas");
    if(!canvas) return;
    const ctx = canvas.getContext("2d");
    let rotY = 0.55, rotX = 0.34, dragging = false, lx = 0, ly = 0, autoSpin = true;

    // Parametric precision hydraulic mill-turn shaft profile: [z, radius, kind]
    const profile = [
      [-155, 0], [-155, 28], [-115, 28], [-112, 24], [-104, 24], [-101, 34],
      [-70, 34], [-66, 52], [-22, 52], [-18, 42], [-10, 42], [-6, 62],
      [42, 62], [46, 48], [62, 48], [66, 36], [118, 36], [122, 32],
      [152, 32], [156, 26], [156, 16], [120, 16]
    ];
    const segs = 28;
    const rings = profile.map(([z, r]) => {
      const pts = [];
      for(let i=0;i<segs;i++){
        const a = (i/segs)*Math.PI*2;
        pts.push([Math.cos(a)*r, Math.sin(a)*r, z]);
      }
      return { z, r, pts };
    });

    function proj(x, y, z, w, h){
      const cy=Math.cos(rotY), sy=Math.sin(rotY), cx=Math.cos(rotX), sx=Math.sin(rotX);
      const x1 = x*cy - z*sy, z1 = x*sy + z*cy;
      const y2 = y*cx - z1*sx, z2 = y*sx + z1*cx;
      const f = Math.min(w, h) * 1.12;
      const d = 440 + z2;
      const s = f / d;
      return { x: w*0.5 + x1*s, y: h*0.5 + y2*s, z: z2, s };
    }

    function resize(){
      const r = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.round(r.width * dpr));
      canvas.height = Math.max(260, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function draw(){
      const w = canvas.clientWidth || 520, h = canvas.clientHeight || 360;
      ctx.clearRect(0, 0, w, h);

      // Subtle blueprint coordinate grid
      ctx.strokeStyle = "rgba(209,174,108,0.06)";
      ctx.lineWidth = 1;
      for(let gx=0; gx<w; gx+=36){ ctx.beginPath(); ctx.moveTo(gx,0); ctx.lineTo(gx,h); ctx.stroke(); }
      for(let gy=0; gy<h; gy+=36){ ctx.beginPath(); ctx.moveTo(0,gy); ctx.lineTo(w,gy); ctx.stroke(); }

      // Centerline axis
      const a0 = proj(0,0,-190,w,h), a1 = proj(0,0,190,w,h);
      ctx.save();
      ctx.setLineDash([6,5]);
      ctx.strokeStyle = "rgba(209,174,108,0.32)";
      ctx.beginPath(); ctx.moveTo(a0.x,a0.y); ctx.lineTo(a1.x,a1.y); ctx.stroke();
      ctx.restore();

      // Build quads sorted back-to-front
      const quads = [];
      for(let ri=0; ri<rings.length-1; ri++){
        const A = rings[ri], B = rings[ri+1];
        const isKnurl = (A.z >= -8 && B.z <= 44 && A.r >= 58);
        const isThread = (A.z >= 66 && B.z <= 122);
        for(let i=0; i<segs; i++){
          const j = (i+1)%segs;
          const p0 = proj(A.pts[i][0],A.pts[i][1],A.pts[i][2],w,h);
          const p1 = proj(A.pts[j][0],A.pts[j][1],A.pts[j][2],w,h);
          const p2 = proj(B.pts[j][0],B.pts[j][1],B.pts[j][2],w,h);
          const p3 = proj(B.pts[i][0],B.pts[i][1],B.pts[i][2],w,h);
          const avgZ = (p0.z+p1.z+p2.z+p3.z)/4;
          // lighting angle
          const ang = (i/segs)*Math.PI*2 + rotY;
          const shade = 0.25 + 0.75 * Math.pow(Math.max(0, Math.cos(ang - 0.85)), 1.6);
          quads.push({ p0,p1,p2,p3, avgZ, shade, isKnurl, isThread, i });
        }
      }
      quads.sort((a,b)=>b.avgZ - a.avgZ);

      for(const q of quads){
        ctx.beginPath();
        ctx.moveTo(q.p0.x, q.p0.y);
        ctx.lineTo(q.p1.x, q.p1.y);
        ctx.lineTo(q.p2.x, q.p2.y);
        ctx.lineTo(q.p3.x, q.p3.y);
        ctx.closePath();

        if(cadMode === "wire"){
          ctx.fillStyle = "rgba(209,174,108,0.03)";
          ctx.fill();
          ctx.strokeStyle = q.isKnurl ? "rgba(236,214,166,0.52)" : "rgba(143,163,186,0.34)";
          ctx.lineWidth = 0.85;
          ctx.stroke();
        } else {
          const s = q.shade;
          const rC = Math.round(32 + s * (q.isKnurl ? 195 : 152));
          const gC = Math.round(34 + s * (q.isKnurl ? 162 : 146));
          const bC = Math.round(38 + s * (q.isKnurl ? 105 : 138));
          ctx.fillStyle = `rgb(${rC},${gC},${bC})`;
          ctx.fill();
          ctx.strokeStyle = q.isThread ? "rgba(236,214,166,0.35)" : (q.isKnurl ? "rgba(20,16,10,0.45)" : "rgba(255,255,255,0.04)");
          ctx.lineWidth = q.isThread ? 0.9 : 0.6;
          ctx.stroke();
        }
      }

      // Cross-hole mill-turn feature marker on flange
      const hole = proj(0, 52, -44, w, h);
      ctx.beginPath();
      ctx.arc(hole.x, hole.y, 7 * hole.s, 0, Math.PI*2);
      ctx.fillStyle = "#08090b";
      ctx.fill();
      ctx.strokeStyle = "#ecd6a6";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Engineering GD&T Callouts
      if(cadMode === "dim" || cadMode === "solid"){
        const callouts = [
          { p: proj(0, -62, 18, w, h), dx: -72, dy: -46, t: "Ø32 H7 · ±0.005" },
          { p: proj(0, 36, 95, w, h), dx: 54, dy: 42, t: "M16×1.5 · 6g" },
          { p: hole, dx: -82, dy: 44, t: "Ø6 CROSS-HOLE · Ra 0.8" }
        ];
        ctx.font = "500 11px 'JetBrains Mono', monospace";
        callouts.forEach(c=>{
          const tx = Math.max(12, Math.min(w-150, c.p.x + c.dx));
          const ty = Math.max(22, Math.min(h-16, c.p.y + c.dy));
          ctx.strokeStyle = "rgba(209,174,108,0.85)";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(c.p.x, c.p.y); ctx.lineTo(tx, ty); ctx.stroke();
          ctx.beginPath(); ctx.arc(c.p.x, c.p.y, 2.5, 0, Math.PI*2); ctx.fillStyle="#ecd6a6"; ctx.fill();
          const tw = ctx.measureText(c.t).width + 14;
          ctx.fillStyle = "rgba(10,12,16,0.9)";
          ctx.fillRect(tx - 4, ty - 14, tw, 20);
          ctx.strokeStyle = "rgba(209,174,108,0.45)";
          ctx.strokeRect(tx - 4, ty - 14, tw, 20);
          ctx.fillStyle = "#ecd6a6";
          ctx.fillText(c.t, tx + 3, ty);
        });
      }

      if(autoSpin && !dragging) rotY += 0.0055;
      requestAnimationFrame(draw);
    }

    canvas.addEventListener("pointerdown", e=>{ dragging=true; autoSpin=false; lx=e.clientX; ly=e.clientY; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", e=>{ if(!dragging) return; rotY += (e.clientX-lx)*0.01; rotX = Math.max(-1.2, Math.min(1.2, rotX + (e.clientY-ly)*0.01)); lx=e.clientX; ly=e.clientY; });
    canvas.addEventListener("pointerup", ()=>{ dragging=false; });
    requestAnimationFrame(draw);
  }

  // Re-render whenever language switches
  const obs = new MutationObserver(()=>renderV20());
  obs.observe(document.documentElement, { attributes:true, attributeFilter:["lang"] });

  renderV20();
  initCadViewer();
})();

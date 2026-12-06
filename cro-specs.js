/* ==========================================================
   IIK × MIDAS — Peer-Benchmarked CRO Engineering Modules
   1. Tolerance, Surface Finish & Heat-Treat Spec Matrix (EN/ZH/RU)
   2. 4-Stage CAD-to-Dock Transparent Order Timeline (EN/ZH/RU)
   ========================================================== */
(function(){
  const DATA = {
    en: {
      spec_eyebrow: "SEC.04B // TOLERANCE, SURFACE FINISH & HEAT-TREAT MATRIX",
      spec_h2: 'Engineering specs <span class="serif gold">engineers</span> check before RFQ.',
      spec_p: "Metric & inch tolerance windows, achievable Ra surface finishes, and heat-treatment / certification deliverables—so your engineering team can validate manufacturability in 30 seconds.",
      tabs: [
        { id: "tol", label: "Tolerance & Cost Guide" },
        { id: "fin", label: "Surface Finish & Ra" },
        { id: "ht",  label: "Heat Treat & QA Docs" }
      ],
      tables: {
        tol: {
          th: ["Tolerance Tier", "Metric (mm)", "Inch (in)", "Machine Line & Cost Impact"],
          rows: [
            ["ISO 2768-mK (General)", "±0.10 – 0.20 mm", "±0.004\" – 0.008\"", "Baseline 1.0× · Non-mating walls, external chamfers & as-drawn 500T shells"],
            ["Standard CNC Turned", "±0.025 – 0.05 mm", "±0.001\" – 0.002\"", "1.15× · General flanges, hex valve bodies, mounting shoulders"],
            ["Midas Precision (Standard)", "±0.01 mm (H7/h7)", "±0.0004\"", "1.5× · 20× 4-axis mill-turn & 53× gang-tool lathes · Hydraulic spools, bearing fits"],
            ["Long-Shaft / Heavy Turning", "±0.02 mm (up to 1.5 m)", "±0.0008\"", "10× heavy/long-shaft lathes · Up to Ø500 mm OD × 1,500 mm length"],
            ["Double-Disc Surface Grind", "±0.005 – 0.01 mm", "±0.0002\" – 0.0004\"", "2× in-house double-disc grinders · Simultaneous dual-face flatness & parallelism"]
          ]
        },
        fin: {
          th: ["Finish / Coating", "Surface Roughness / Spec", "Compatible Materials", "Primary Industrial Use"],
          rows: [
            ["As-Turned Precision", "Ra 1.6 – 3.2 μm (63–125 μin)", "All steels, stainless, brass, Al", "Cost-effective standard functional surfaces & non-sealing faces"],
            ["Fine-Turned / Mirror Bore", "Ra 0.4 – 0.8 μm (16–32 μin)", "316L, 304, 42CrMo4, brass", "O-ring grooves, hydraulic spool lands, sanitary filling & motor liners"],
            ["Passivation & Electropolish", "ASTM A967 · Ra ≤ 0.4 μm", "304 / 316L / 17-4PH stainless", "Food/beverage filling nozzles, marine salt-spray corrosion protection"],
            ["Anodizing (Type II / III)", "10–50 μm · Clear / Black", "6061-T6, 7075-T6 aluminum", "Wear resistance, electrical insulation & clean cosmetic housing finish"],
            ["Hard Chrome / Black Oxide / Zn-Ni", "HRC 65+ chrome · 5–25 μm", "42CrMo4, C45, ST52, 20CrNiMo", "Hydraulic piston rods, mining DTH sleeves & heavy marine/ag fasteners"]
          ]
        },
        ht: {
          th: ["Treatment / Deliverable", "Controlled Specification", "Verification Method", "Included / Optional"],
          rows: [
            ["Case Carburizing / Induction", "HRC 58–62 · Case 0.8–1.8 mm", "Hardness tester + post-grind", "Managed with certified Guangdong heat-treat partners"],
            ["Quench & Temper (Q&T)", "HRC 28–38 tough alloy core", "Rockwell hardness & UT check", "Standard for 42CrMo4 / 34CrNiMo6 mining & hydraulic shafts"],
            ["Material Certification", "EN 10204 3.1 / Mill Test Cert", "Chemical & mechanical lot trace", "Available on request for DIN / ISO / ASTM / GOST lots"],
            ["First-Article Inspection (FAI)", "Full ballooned dimensional sheet", "2.5D CMM + air gauge + projector", "Included free before serial production approval"],
            ["Export Protective Packaging", "VCI oil + blister trays + plywood", "Drop & moisture barrier check", "Standard for air express & ocean freight from Shenzhen Port"]
          ]
        }
      },
      flow_eyebrow: "SEC.07B // TRANSPARENT ORDER WORKFLOW",
      flow_h2: 'From CAD upload to <span class="serif gold">your dock</span> in 4 clear stages.',
      flow_p: "Zero guesswork after you submit a drawing—every milestone comes with engineering sign-off and real inspection proof.",
      steps: [
        ["01", "0 – 12 HOURS", "Free DFM & Firm Quote", "Upload STEP/PDF (optional mutual NDA signed first). A senior process engineer reviews tolerances, suggests cost cuts, and returns itemized pricing."],
        ["02", "DAYS 5 – 10", "FAI Sample + 2.5D CMM", "We machine prototype / first-article parts with zero MOQ and send a full dimensional report + HD photos/video before batch release."],
        ["03", "DAYS 12 – 25", "100+ Machine Batch Run", "Production runs on dedicated mill-turn, gang-tool, long-shaft, or 500T press lines with 30-minute full-dimension QC patrol."],
        ["04", "GLOBAL DELIVERY", "VCI Pack & Dock Delivery", "Blister-tray or VCI anti-rust export packing shipped via DHL/FedEx, air, or sea (EXW · FOB Shenzhen · DDP). Free remake if out of spec."]
      ],
      sol_bar_lbl: "Need deep engineering specs for your exact part family?",
      sol_bar_btn: "Browse All 6 Dedicated Solution Pages →",
      ind_cta_hint: "Inspect specs & proof →",
      q_pills: ["✓ Free DFM Review", "✓ Mutual NDA Ready", "✓ PDF Sketch Accepted"]
    },
    zh: {
      spec_eyebrow: "SEC.04B // 公差体系 · 表面处理 · 热处理与质检交付标准",
      spec_h2: '欧美总工发图前必核的<span class="serif gold">工艺公差与表面标准</span>。',
      spec_p: "公英制公差与成本对照、Ra 粗糙度范围、热处理及质检报告交付清单——30 秒核清惠州迈达斯 100+ 台设备的真实加工窗口。",
      tabs: [
        { id: "tol", label: "公差等级与成本对照" },
        { id: "fin", label: "表面处理与粗糙度 Ra" },
        { id: "ht",  label: "热处理与质检交付文件" }
      ],
      tables: {
        tol: {
          th: ["公差等级", "公制范围 (mm)", "英制对照 (in)", "匹配产线与成本说明"],
          rows: [
            ["ISO 2768-mK（通用级）", "±0.10 – 0.20 mm", "±0.004\" – 0.008\"", "基准 1.0× · 非配合面、外倒角及 500T 深拉毛坯外壳"],
            ["标准 CNC 车削级", "±0.025 – 0.05 mm", "±0.001\" – 0.002\"", "1.15× · 常规法兰、六角阀体、安装台阶与外壳"],
            ["迈达斯精密级（常规）", "±0.01 mm (H7/h7)", "±0.0004\"", "1.5× · 20 台四轴车铣复合 & 53 台排刀机 · 液压滑阀/轴承配合位"],
            ["重型大件 / 长轴车削", "±0.02 mm（最长 1.5m）", "±0.0008\"", "10 台长轴/重型数控车 · 最大外径 Ø500 mm × 长度 1,500 mm"],
            ["双端面精密磨削", "±0.005 – 0.01 mm", "±0.0002\" – 0.0004\"", "厂内 2 台双端面磨床 · 轴承环/垫圈双面平行度一次达标"]
          ]
        },
        fin: {
          th: ["表面处理 / 工艺", "粗糙度 / 膜厚指标", "适用材料", "典型工业场景"],
          rows: [
            ["精密车削原色", "Ra 1.6 – 3.2 μm", "全系钢/不锈钢/黄铜/铝", "高性价比功能配合面与非密封结构面"],
            ["精镗 / 镜面内孔", "Ra 0.4 – 0.8 μm", "316L、304、42CrMo4、黄铜", "O 型圈密封槽、液压阀芯、食饮灌装缸与屏蔽泵薄壁套"],
            ["钝化与电解抛光", "ASTM A967 · Ra ≤ 0.4 μm", "304 / 316L / 17-4PH 不锈钢", "食品灌装阀嘴、船用海水防点蚀不锈钢液压件"],
            ["阳极氧化（普通/硬质）", "10–50 μm · 本色/黑色", "6061-T6、7075-T6 铝合金", "耐磨防腐蚀外壳、自动化与气动精密部件"],
            ["镀硬铬 / 发黑 / 锌镍合金", "镀铬 HRC 65+ · 5–25 μm", "42CrMo4、45#、ST52、20CrNiMo", "液压活塞杆、矿山潜孔锤耐磨套及重型农机件"]
          ]
        },
        ht: {
          th: ["热处理 / 质检交付", "受控技术指标", "检验方式", "交付说明"],
          rows: [
            ["渗碳淬火 / 高频感应淬火", "HRC 58–62 · 渗层 0.8–1.8 mm", "硬度计 + 热后精磨", "广东合规热处理协作厂全流程托管，热后厂内精车/精磨"],
            ["调质处理（Q&T）", "HRC 28–38 强韧芯部", "洛氏硬度检测 + 探伤", "42CrMo4 / 34CrNiMo6 矿山钻具与高强传动轴标配"],
            ["原厂材质证明书", "EN 10204 3.1 / 材质单", "化学成分与力学批次追溯", "DIN / ISO / ASTM / GOST 均支持按炉批随货提供"],
            ["首件全检报告（FAI）", "气泡图标注全尺寸实测表", "2.5D 二次元 + 气动量仪 + 投影仪", "大货开机前免费提供首件确认报告与高清实拍"],
            ["出口防锈与防磕包装", "VCI 气相防锈 + 吸塑托盘 + 出口木箱", "海空运防潮防碰撞标准", "距深圳港 60 分钟，支持 EXW / FOB / DDP 全球交付"]
          ]
        }
      },
      flow_eyebrow: "SEC.07B // 全透明 4 步接单交付流程",
      flow_h2: '从上传图纸到<span class="serif gold">送达您工厂码头</span>，每一步清晰可控。',
      flow_p: "告别发完询盘石沉大海的焦虑——从 NDA 签收到首件 CMM 报告，每个节点由真实工艺工程师亲自把关。",
      steps: [
        ["01", "0 – 12 小时", "免费 DFM 评审与核价", "上传 STEP/PDF 图纸（可先签双向 NDA）。资深工艺师逐项核查公差并给出降本建议，12 小时内出分项报价。"],
        ["02", "第 5 – 10 天", "首件打样 + 2.5D 报告", "打样 0 起订量，首件完工即附 2.5D 影像仪/气动量仪实测数据表与高清视频，客户确认后再开大货。"],
        ["03", "第 12 – 25 天", "100+ 台设备稳定量产", "按零件匹配四轴车铣复合、排刀机、1.5m 长轴车床或 500T 液压机，每 30 分钟全尺寸巡检防流出。"],
        ["04", "全球直达", "防锈精装与跨境交付", "黄铜吸塑托盘或钢件 VCI 防锈箱装，支持 DHL/空运/海运（EXW·FOB 深圳·DDP）。超差我厂免费重做。"]
      ],
      sol_bar_lbl: "想直接看您所在行业的同款零件实拍、工艺对比表与 DFM 指南？",
      sol_bar_btn: "查看 6 大细分行业工程方案页 →",
      ind_cta_hint: "查看工艺与实拍 →",
      q_pills: ["✓ 免费 DFM 评审", "✓ 可签双向 NDA", "✓ 无 3D 图可传 PDF 草图"]
    },
    ru: {
      spec_eyebrow: "SEC.04B // ДОПУСКИ, ШЕРОХОВАТОСТЬ И ТЕРМООБРАБОТКА",
      spec_h2: 'Инженерные нормы, которые <span class="serif gold">технологи</span> проверяют до RFQ.',
      spec_p: "Метрические и дюймовые допуски, классы шероховатости Ra, термообработка и комплект документации качества — проверка возможностей завода за 30 секунд.",
      tabs: [
        { id: "tol", label: "Допуски и стоимость" },
        { id: "fin", label: "Покрытия и Ra" },
        { id: "ht",  label: "Термообработка и ОТК" }
      ],
      tables: {
        tol: {
          th: ["Класс точности", "Метрика (мм)", "Дюймы (in)", "Линия и влияние на цену"],
          rows: [
            ["ISO 2768-mK (общий)", "±0.10 – 0.20 мм", "±0.004\" – 0.008\"", "База 1.0× · Несопрягаемые поверхности и корпуса после 500T вытяжки"],
            ["Стандартная ЧПУ токарка", "±0.025 – 0.05 мм", "±0.001\" – 0.002\"", "1.15× · Фланцы, шестигранные клапаны, установочные торцы"],
            ["Прецизионный MIDAS", "±0.01 мм (H7/h7)", "±0.0004\"", "1.5× · 20× 4-ос. токарно-фрезерных и 53 автомата · Золотники, посадки"],
            ["Длинные валы / Ø500×1.5м", "±0.02 мм (до 1 500 мм)", "±0.0008\"", "10 тяжёлых/длинноходовых станков · Гильзы цилиндров и валы"],
            ["Двухстороннее шлифование", "±0.005 – 0.01 мм", "±0.0002\" – 0.0004\"", "2 станка в цехе · Параллельность колец подшипников и шайб"]
          ]
        },
        fin: {
          th: ["Финиш / Покрытие", "Шероховатость / слой", "Материалы", "Типовое применение"],
          rows: [
            ["После чистового точения", "Ra 1.6 – 3.2 мкм", "Стали, нерж., латунь, Al", "Экономичный стандарт для конструкционных поверхностей"],
            ["Тонкая расточка / зеркало", "Ra 0.4 – 0.8 мкм", "316L, 304, 42CrMo4, ЛС59-1", "Канавки O-ring, золотники, гильзы насосов и форсунки"],
            ["Пассивация / электрополировка", "ASTM A967 · Ra ≤ 0.4 мкм", "12Х18Н10Т / 316L / 17-4PH", "Пищевые дозаторы, морская гидравлика без коррозии"],
            ["Анодирование (Type II / III)", "10–50 мкм · светл./чёрн.", "АД33 (6061), В95 (7075)", "Износостойкость и антикоррозионная защита корпусов"],
            ["Твёрдый хром / оксид / Zn-Ni", "HRC 65+ хром · 5–25 мкм", "40Х, 42CrMo4, Ст45, 20CrNiMo", "Штоки гидроцилиндров, буровые пневмоударники и узлы"]
          ]
        },
        ht: {
          th: ["Операция / Документ", "Контролируемые нормы", "Метод проверки", "Условия поставки"],
          rows: [
            ["Цементация / ТВЧ закалка", "HRC 58–62 · слой 0.8–1.8 мм", "Твердомер + чистовая шлиф.", "Выполняется с сертифицированными партнёрами под нашим ОТК"],
            ["Улучшение (закалка+отпуск)", "HRC 28–38 вязкая сердцевина", "Роквелл + УЗК по запросу", "Стандарт для буровых гильз и силовых валов 42CrMo4 / 40Х"],
            ["Сертификат на металл", "EN 10204 3.1 / сертификат плавки", "Химия и механика партии", "Поддержка аналогов ГОСТ / DIN / ISO / AISI с прослеживаемостью"],
            ["Протокол первого образца (FAI)", "Карта замеров всех размеров", "2.5D КИМ + пневмокалибр + проектор", "Бесплатно перед запуском серийной партии"],
            ["Экспортная упаковка", "VCI антикор + блистер-лотки + фанера", "Защита от влаги и ударов", "Отгрузка авто/ЖД/авиа/море (EXW, FCA, FOB, DDP)"]
          ]
        }
      },
      flow_eyebrow: "SEC.07B // ПРОЗРАЧНЫЙ ЦИКЛ ЗАКАЗА",
      flow_h2: 'От загрузки чертежа до <span class="serif gold">вашего склада</span> за 4 этапа.',
      flow_p: "Полная предсказуемость после отправки заявки — каждый этап подтверждается инженером и реальными протоколами замеров.",
      steps: [
        ["01", "0 – 12 ЧАСОВ", "DFM-анализ и расчёт", "Отправьте STEP/PDF/КОМПАС-3D (подпишем NDA до передачи). Технолог проверит допуски и пришлёт смету за 12 часов."],
        ["02", "ДНИ 5 – 10", "Образец FAI + 2.5D отчёт", "Без МОQ на прототипы. Изготовим первый образец и вышлем протокол 2.5D КИМ + фото/видео перед серией."],
        ["03", "ДНИ 12 – 25", "Серия на 100+ станках", "Запуск на 4-осевых центрах, автоматах, 1.5м станках или прессе 500T с патрульным контролем каждые 30 минут."],
        ["04", "МИРОВАЯ ДОСТАВКА", "VCI-упаковка и логистика", "Блистер-лотки или VCI-антикор, доставка авиа/авто/ЖД/морем (EXW, FOB, DDP). Бесплатный перевыпуск при браке."]
      ],
      sol_bar_lbl: "Нужны подробные допуски, фото и DFM под вашу отрасль?",
      sol_bar_btn: "Открыть 6 отраслевых страниц решений →",
      ind_cta_hint: "Допуски и реальные фото →",
      q_pills: ["✓ Бесплатный DFM", "✓ Подпишем NDA", "✓ Можно PDF-эскиз без 3D"]
    }
  };

  let activeTab = "tol";
  function lang(){
    const l = document.documentElement.lang || "en";
    if(l.startsWith("ru")) return "ru";
    if(l.startsWith("zh")) return "zh";
    return "en";
  }

  function render(){
    const d = DATA[lang()] || DATA.en;
    document.querySelectorAll("[data-cro]").forEach(el => {
      const k = el.dataset.cro;
      if(d[k] !== undefined) el.innerHTML = d[k];
    });

    const tabsEl = document.getElementById("specTabs");
    if(tabsEl){
      tabsEl.innerHTML = d.tabs.map(t =>
        `<button type="button" class="mat-tab${t.id===activeTab?' active':''}" data-spec-tab="${t.id}">${t.label}</button>`
      ).join("");
      tabsEl.querySelectorAll("[data-spec-tab]").forEach(btn => {
        btn.addEventListener("click", () => { activeTab = btn.dataset.specTab; render(); });
      });
    }

    const tbl = d.tables[activeTab] || d.tables.tol;
    const head = document.getElementById("specHead");
    const body = document.getElementById("specBody");
    if(head) head.innerHTML = `<tr>${tbl.th.map(h=>`<th>${h}</th>`).join("")}</tr>`;
    if(body) body.innerHTML = tbl.rows.map(r =>
      `<tr><td><b>${r[0]}</b></td><td class="tol-cell">${r[1]}</td><td class="mono" style="font-size:12.5px;color:var(--muted)">${r[2]}</td><td style="color:var(--muted)">${r[3]}</td></tr>`
    ).join("");

    const flowEl = document.getElementById("orderFlowGrid");
    if(flowEl){
      flowEl.innerHTML = d.steps.map(s => `
        <div class="flow-card">
          <div class="flow-top"><span class="flow-num">${s[0]}</span><span class="flow-time">${s[1]}</span></div>
          <h4>${s[2]}</h4>
          <p>${s[3]}</p>
        </div>
      `).join("");
    }

    document.querySelectorAll(".ind-cta-tag").forEach(el => { el.textContent = d.ind_cta_hint; });
    const qp = document.getElementById("quoteTrustPills");
    if(qp) qp.innerHTML = d.q_pills.map(p => `<span>${p}</span>`).join("");
  }

  document.addEventListener("DOMContentLoaded", render);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();

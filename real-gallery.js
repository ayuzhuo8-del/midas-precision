/* =====================================================================
   IIKUNM / MIDAS — SEC.03B Real Shop-Floor Production Gallery (EN/ZH/RU)
   100% Authentic Factory Photos (5) + Mass-Production Videos (8)
   ===================================================================== */
(function () {
  const COPY = {
    en: {
      nav_gal: "Real Parts",
      eyebrow: "VERIFIED SHOP-FLOOR PROOF (20 REAL ASSETS)",
      h2: 'Real machined parts &amp; <span class="serif gold">mass-production</span> videos.',
      sub: "100% watermark-free workshop panorama, authentic factory photos and batch production videos from our Huizhou base (IIKUNM Industrial / MIDAS Precision) — covering ±0.005 mm mill-turn spools, thin-wall mirror sleeves, 3-jaw couplings, 680 mm hollow shafts, 500T deep-drawn steel housings, and custom blister-packed brass parts.",
      tabs: [
        { id: "all", label: "All Real Proof (20)" },
        { id: "millturn", label: "Workshop, Mill-Turn & Thin-Wall (9)" },
        { id: "turning", label: "680mm Tubes, Liners & Brass (9)" },
        { id: "stamping", label: "500T Deep Drawing + CNC (2)" }
      ],
      photoTag: "REAL PHOTO",
      videoTag: "▶ BATCH VIDEO"
    },
    zh: {
      nav_gal: "实拍样件",
      eyebrow: "惠州实厂真实交付证据（20 项车间、实拍样件与量产视频）",
      h2: '真实精密成品与<span class="serif gold">大批量生产</span>车间实拍',
      sub: "100% 惠州实体车间全景、成品实拍图与量产短视频（IIKUNM Industrial / 迈达斯制造基地）——覆盖 100+ 台 CNC 机台、±0.005mm 车铣复合阀芯、防变形薄壁镜面缸套、双层同心螺纹阀壳、680mm 超长空心筒、500T 深拉伸壳体及吸塑托盘黄铜球阀件。",
      tabs: [
        { id: "all", label: "全部真实样件 (20)" },
        { id: "millturn", label: "车间全景、车铣复合与薄壁件 (9)" },
        { id: "turning", label: "680mm长筒、薄壁套与黄铜批量 (9)" },
        { id: "stamping", label: "500T重型深拉伸+精车 (2)" }
      ],
      photoTag: "实拍成品",
      videoTag: "▶ 量产实拍视频"
    },
    ru: {
      nav_gal: "Реальные детали",
      eyebrow: "РЕАЛЬНЫЕ ФОТО ЦЕХА И ВИДЕО СЕРИЙНЫХ ПАРТИЙ (20 МАТЕРИАЛОВ)",
      h2: 'Реальные детали и <span class="serif gold">серийные партии</span> из цеха.',
      sub: "Панорама цеха, подлинные фото и видео серийного производства нашего завода в Хуэйчжоу (IIKUNM Industrial / MIDAS) — от золотников ±0,005 мм, тонкостенных гильз и кулачковых муфт до глубокой вытяжки 500Т и латунных шаровых деталей в блистерных лотках.",
      tabs: [
        { id: "all", label: "Все образцы (20)" },
        { id: "millturn", label: "Цех, токарно-фрезерные и тонкостенные (9)" },
        { id: "turning", label: "Трубы 680 мм, гильзы и латунь (9)" },
        { id: "stamping", label: "Вытяжка 500Т + ЧПУ (2)" }
      ],
      photoTag: "ФОТО ИЗ ЦЕХА",
      videoTag: "▶ ВИДЕО ПАРТИИ"
    }
  };

  const ITEMS = [
    {
      cat: "millturn", type: "photo", src: "assets/real/workshop-panorama-clean.jpg",
      spec: "4,000 m² FLOOR · 100+ CNC & PRESS MACHINES",
      en: ["Huizhou Precision CNC Workshop Panorama", "Clean, organized 4,000 m² CNC floor running 20 live-tool mill-turn centers and 53 gang-tool lathes in parallel."],
      zh: ["惠州 4,000㎡ 精密 CNC 生产车间全景", "整齐排列的 100+ 台数控车铣复合与排刀机产线，支持 15 分钟视频实时连线云验厂。"],
      ru: ["Панорама цеха ЧПУ в Хуэйчжоу (4 000 м²)", "Более 100 станков ЧПУ в едином цеху; доступна 15-минутная видео-экскурсия в прямом эфире."]
    },
    {
      cat: "millturn", type: "photo", src: "assets/real/part-spool-valve.jpg",
      spec: "±0.005 mm · LIVE-TOOL MILL-TURN",
      en: ["Hydraulic Cartridge Valve Spool & Sleeve", "Multi-groove hydraulic spool with milled radial ports and concentric O-ring lands finished in one setup."],
      zh: ["精密车铣复合液压滑阀 / 阀芯", "动力刀塔一次装夹完成多道油槽、侧铣腰孔与阶梯外圆精加工，同心度极高。"],
      ru: ["Прецизионный золотник гидроклапана", "Многоканавочный золотник с боковыми окнами за один установ на токарно-фрезерном ЧПУ."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-01-3jaw-clutch.mp4", poster: "assets/real/vid-01-3jaw-clutch.jpg",
      spec: "3-JAW DOG CLUTCH · MILL-TURN",
      en: ["3-Jaw Dog Clutch & Drive Coupling Hubs", "Precision milled face dogs, tapped mounting holes, and stepped inner bore for gearboxes and drives."],
      zh: ["三爪联轴器 / 离合器结合齿套", "端面三爪凸台铣削 + 端面攻丝 + 阶梯精密内孔，专供联轴器与减速机传动 OEM。"],
      ru: ["Кулачковая муфта / ступица сцепления", "Фрезерованные кулачки, резьбовые отверстия и ступенчатое отверстие для редукторов."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-05-complex-millturn-shaft.mp4", poster: "assets/real/vid-05-complex-millturn-shaft.jpg",
      spec: "MULTI-AXIS · CROSS-HOLES & FLATS",
      en: ["Complex Mill-Turn Stepped Shafts (Batch Crate)", "High-precision stepped shafts featuring cross-drilled holes, deep milled flats, and tight concentricity."],
      zh: ["复杂车铣复合多横孔阶梯轴（整框量产）", "集多级外圆、大铣扁槽与径向通孔于一体，20 台动力刀塔稳定批量交付。"],
      ru: ["Сложные ступенчатые валы с отверстиями", "Серийная токарно-фрезерная обработка валов с лысками и поперечными отверстиями."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-03-square-drive-hub.mp4", poster: "assets/real/vid-03-square-drive-hub.jpg",
      spec: "CNC TURNING + BROACHED SQUARE BORE",
      en: ["Square-Bore Precision Drive Hubs", "Mirror-turned outer profile combined with sharp broached internal square drive sockets."],
      zh: ["精密内方孔拉削驱动轮毂 / 连接盘", "高光同心外圆结合精密拉削内方孔，适用于液压马达传动、气动工具与执行器。"],
      ru: ["Приводные ступицы с квадратным отверстием", "Чистовая токарная обработка с протяжкой точного внутреннего квадрата."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-04-forged-retainer.mp4", poster: "assets/real/vid-04-forged-retainer.jpg",
      spec: "FORGING / CASTING POST-MACHINING",
      en: ["Post-Machined Forged & Cast Bearing Flanges", "Precision CNC boring, face-slotting and bolt-hole drilling on heavy forged/cast blanks."],
      zh: ["锻件/铸件毛坯二次 CNC 精密法兰环", "承接重型锻件/铸铁毛坯精密镗孔、定位槽铣削与螺栓孔加工，供农机与商用车。"],
      ru: ["ЧПУ-доработка поковок и отливок (фланцы)", "Точная расточка, фрезеровка пазов и сверление отверстий по кованым заготовкам."]
    },
    {
      cat: "turning", type: "photo", src: "assets/real/part-long-hollow-shaft.jpg",
      spec: "~680 mm LENGTH · EPE FOAM BATCH PACK",
      en: ["680 mm Precision Hollow Cylinder Tubes (Mass Production)", "Hundreds of precision hollow shafts/tubes individually sleeved in EPE foam for shock absorbers & cylinders."],
      zh: ["680mm 超长精密空心筒 / 缸筒（百支珍珠棉护套量产）", "端面内螺纹+横孔+高亮外圆，独立珍珠棉保护，适合避震器外筒、油气缸与推杆。"],
      ru: ["Прецизионные полые трубы 680 мм (серия)", "Сотни прецизионных труб для амортизаторов и гидроцилиндров в индивидуальной упаковке."]
    },
    {
      cat: "turning", type: "photo", src: "assets/real/part-long-shaft-measure.jpg",
      spec: "LENGTH VERIFICATION · 680 mm",
      en: ["Long-Tube Length & Cross-Hole Verification", "Real shop-floor measurement check on 680 mm precision turned hollow tubes prior to packing."],
      zh: ["680mm 长筒实尺尺寸复核实拍", "车间发货前实尺抽检长轴与横孔位置，搭配 2.5 次元出厂检验报告。"],
      ru: ["Контроль длины труб 680 мм в цехе", "Фактический замер длинных прецизионных труб и поперечных отверстий перед упаковкой."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-08-brass-nozzles.mp4", poster: "assets/real/vid-08-brass-nozzles.jpg",
      spec: "53 GANG-TOOL LATHES · HIGH VOLUME BRASS",
      en: ["High-Volume Brass CNC Nozzles & Fittings", "Thousands of bright-finished brass nozzles/connectors turned continuously on our 53 gang-tool lathes."],
      zh: ["53 台排刀机超大规模黄铜喷嘴 / 接头阵", "成百上千颗亮金黄铜喷嘴与流体接头整齐码放，专供 HVAC、工业清洗与燃气系统。"],
      ru: ["Крупносерийные латунные форсунки и фитинги", "Тысячи латунных штуцеров и форсунок на 53 токарных автоматах с линейным инструментом."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-02-bearing-rings.mp4", poster: "assets/real/vid-02-bearing-rings.jpg",
      spec: "BATCH TURNING · ±0.005 mm",
      en: ["Precision Turned Steel Bearing Rings & Sleeves", "Uniform chamfered heavy-wall rings and precision bushings with mirror-grade inner bore finish."],
      zh: ["大批量精密钢制轴承环 / 厚壁衬套", "镜面内孔与统一 45° 倒角，批次一致性极高，专供轴承与工程机械底盘件。"],
      ru: ["Серийные стальные кольца и втулки", "Высокоточные толстостенные втулки с зеркальной чистотой внутреннего диаметра."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-07-threaded-endcaps.mp4", poster: "assets/real/vid-07-threaded-endcaps.jpg",
      spec: "CNC TURNING · INTERNAL THREADS",
      en: ["Batch Precision Threaded End Caps & Covers", "Concentric stepped covers and cylinder end caps with clean internal threading ready for assembly."],
      zh: ["大批量高精度内螺纹端盖 / 油缸盖", "整箱整齐码放的高同心度内螺纹端盖，适配液压油缸、气缸与工业执行器。"],
      ru: ["Серийные крышки с внутренней резьбой", "Крышки гидро- и пневмоцилиндров с точной внутренней резьбой и чистой торцовкой."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-06-spherical-seat.mp4", poster: "assets/real/vid-06-spherical-seat.jpg",
      spec: "SPHERICAL CONTOUR · MIRROR FINISH",
      en: ["Precision Spherical Cup & Valve Seat Parts", "Smooth spherical internal contour turning for ball valves, check seats, and joint housings."],
      zh: ["高光精密球碗 / 锥面阀座异形精车件", "高光洁度球面内腔成型车削，专供高压球阀、止回阀座与万向球头座。"],
      ru: ["Сферические чашки и седла клапанов", "Токарная обработка внутренних сферических поверхностей для клапанов и шарниров."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-12-doublewall-threaded-housing.mp4", poster: "assets/real/vid-12-doublewall-threaded-housing.jpg",
      spec: "CONCENTRIC DOUBLE-WALL · LIVE-TOOL MILL-TURN",
      en: ["Complex Concentric Double-Wall Threaded Housings", "Deep annular pocket, fine external thread, face wrench notches & bottom flow ports machined concentrically."],
      zh: ["双层同心薄壁外螺纹复杂车铣复合阀壳", "深环形双层薄壁腔体 + 精密外螺纹 + 端面卡槽与底孔，典型高难度高毛利复杂阀壳。"],
      ru: ["Сложные двустенные резьбовые корпуса", "Глубокая кольцевая полость, наружная резьба, пазы и перепускные отверстия за один установ."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-09-brass-hex-valve-body.mp4", poster: "assets/real/vid-09-brass-hex-valve-body.jpg",
      spec: "BRASS MILL-TURN · HEX + MULTI-PORT ORIFICES",
      en: ["Brass Hex-Flange Multi-Port Valve Bodies", "Precision internal threading, machined hex wrench flats, and multi-hole circular orifice pattern in brass."],
      zh: ["精密黄铜六角法兰多微孔内螺纹阀体", "一体成型六角扳手面 + 精密内螺纹 + 底部圆周多微孔，专供雾化/燃气/暖通阀与流体控制。"],
      ru: ["Латунные шестигранные корпуса клапанов", "Внутренняя резьба, грани под ключ и кольцевая перфорация отверстий из латуни."]
    },
    {
      cat: "millturn", type: "video", src: "assets/real/vid-10-slotted-thinwall-sleeve.mp4", poster: "assets/real/vid-10-slotted-thinwall-sleeve.jpg",
      spec: "THIN-WALL STAINLESS · CROSS-SLOTTED TAIL",
      en: ["Thin-Wall Stainless Sleeves with Cross-Slotted Drive", "Deformation-free thin-wall bore turning combined with milled cross-slotted tail for solenoid & valve actuators."],
      zh: ["薄壁精密不锈钢套筒（尾部十字铣槽）", "防变形薄壁精车结合尾部十字驱动铣槽，专供电磁阀套、喷油/流体执行器与传感器壳体。"],
      ru: ["Тонкостенные гильзы из нержавейки с пазами", "Точение тонкой стенки без деформации + фрезеровка крестообразных пазов для соленоидов."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-11-thinwall-mirror-liners.mp4", poster: "assets/real/vid-11-thinwall-mirror-liners.jpg",
      spec: "ULTRA THIN-WALL · ZERO-OVALITY MIRROR BORE",
      en: ["Ultra Thin-Wall Mirror-Bore Sleeves & Motor Liners", "Batch thin-wall stainless/steel sleeves held concentric with mirror bore finish and zero chuck deformation."],
      zh: ["超薄壁镜面内孔精密缸套 / 电机转子护套", "整框量产零椭圆变形薄壁护套，高光洁度内孔，专供精密微电机、气缸衬套与医疗/仪表外壳。"],
      ru: ["Ультратонкостенные зеркальные гильзы", "Серийные тонкостенные гильзы без овальности для электродвигателей, датчиков и пневмоцилиндров."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-13-brass-spherical-blister.mp4", poster: "assets/real/vid-13-brass-spherical-blister.jpg",
      spec: "MIRROR BRASS SPHERES · BLISTER-TRAY EXPORT PACK",
      en: ["Mirror-Finish Brass Valve Spheres (Blister Tray Packed)", "Precision turned brass spherical valve/bearing components packed individually in custom anti-scratch export blister trays."],
      zh: ["镜面亮金黄铜球阀芯 / 球套（定制防碰吸塑托盘包装）", "高光精密球面车削黄铜阀芯与球形套，逐颗独立卡入定制透明吸塑托盘，零磕碰出口包装。"],
      ru: ["Зеркальные латунные шаровые детали (блистер)", "Прецизионные латунные сферические детали в индивидуальных антиударных экспортных лотках."]
    },
    {
      cat: "stamping", type: "photo", src: "assets/real/part-500t-flanged-housing.jpg",
      spec: "500T HYDRAULIC PRESS + CNC BORE & DRILL",
      en: ["500T Deep-Drawn Flanged Cylindrical Steel Housing", "Heavy-wall deep drawing combined in-house with CNC precision bore turning and bolt-circle drilling."],
      zh: ["500T 重型厚壁深拉伸法兰筒体 + 内孔精车钻孔", "先经 500T 油压机厚壁深拉伸，再厂内 CNC 精车大内孔与法兰孔系，专供电机/泵壳/农机桥壳。"],
      ru: ["Глубокая вытяжка 500Т + расточка корпуса", "Толстостенный фланцевый стальной корпус с последующей ЧПУ-расточкой и сверлением."]
    },
    {
      cat: "stamping", type: "photo", src: "assets/real/part-500t-conical-housing.jpg",
      spec: "500T HEAVY CONICAL DEEP DRAWING",
      en: ["500T Heavy-Wall Conical Flanged Steel Housings", "Deep-drawn conical steel reducers/bell cones with punched mounting flanges for ag & heavy machinery."],
      zh: ["500T 重型厚壁锥形深拉伸法兰罩", "大吨位一次成型厚壁锥壳与法兰切边冲孔，专供农机减速箱罩、工程机械与工业风机。"],
      ru: ["Конические стальные кожухи (пресс 500Т)", "Толстостенная глубокая вытяжка конических фланцевых кожухов для сельхоз- и спецтехники."]
    },
    {
      cat: "turning", type: "video", src: "assets/real/vid-20-cross-drilled-stainless-sleeves.mp4", poster: "assets/real/vid-20-cross-drilled-stainless-sleeves.jpg",
      spec: "±0.005 mm · CROSS-DRILLED THIN-WALL TUBES",
      en: ["Cross-Drilled Thin-Wall Stainless Cylinder Tubes", "Racks of mirror-ground thin-wall stainless pneumatic/hydraulic barrels with clean deburred radial cross-holes held to ±0.005 mm."],
      zh: ["径向精密打孔薄壁镜面不锈钢缸筒（整架实拍）", "数百支精磨不锈钢薄壁缸筒整架排产，端部径向横孔无毛刺钻铰成型，尺寸公差 ±0.005 mm。"],
      ru: ["Тонкостенные гильзы из нержавейки с радиальными отверстиями", "Стеллажи прецизионных тонкостенных труб с чистыми поперечными отверстиями и допуском ±0,005 мм."]
    }
  ];

  let activeCat = "all";

  function getLang() {
    const l = (document.documentElement.lang || "en").toLowerCase().slice(0, 2);
    return COPY[l] ? l : "en";
  }

  // Lightbox for high-res photo zoom
  const lb = document.createElement("div");
  lb.className = "rg-lb";
  lb.innerHTML = '<img alt="Zoomed part photo">';
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.body.appendChild(lb);

  function renderGallery() {
    const lang = getLang();
    const t = COPY[lang];

    document.querySelectorAll("[data-rg]").forEach((el) => {
      const k = el.getAttribute("data-rg");
      if (t[k]) el.innerHTML = t[k];
    });

    const tabsEl = document.getElementById("rgTabs");
    const gridEl = document.getElementById("rgGrid");
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = t.tabs
      .map(
        (tb) =>
          `<button type="button" class="mat-tab${tb.id === activeCat ? " active" : ""}" data-rg-cat="${tb.id}">${tb.label}</button>`
      )
      .join("");
    tabsEl.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-rg-cat");
        renderGallery();
      });
    });

    const filtered = activeCat === "all" ? ITEMS : ITEMS.filter((x) => x.cat === activeCat);
    gridEl.innerHTML = filtered
      .map((item) => {
        const [title, desc] = item[lang] || item.en;
        const mediaHtml =
          item.type === "video"
            ? `<video controls muted playsinline preload="none" poster="${item.poster}"><source src="${item.src}" type="video/mp4"></video><span class="rg-badge vid">${t.videoTag}</span>`
            : `<img src="${item.src}" alt="${title}" loading="lazy" data-rg-zoom="${item.src}"><span class="rg-badge">${t.photoTag}</span>`;
        return `
          <article class="rg-card cad-frame">
            <div class="rg-media">${mediaHtml}</div>
            <div class="rg-body">
              <div class="rg-spec">${item.spec}</div>
              <h3 class="rg-title">${title}</h3>
              <p class="rg-desc">${desc}</p>
            </div>
          </article>
        `;
      })
      .join("");

    gridEl.querySelectorAll("[data-rg-zoom]").forEach((img) => {
      img.addEventListener("click", () => {
        lb.querySelector("img").src = img.getAttribute("data-rg-zoom");
        lb.classList.add("open");
      });
    });
  }

  const obs = new MutationObserver(() => renderGallery());
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderGallery);
  } else {
    renderGallery();
  }
})();

/* ==========================================================================
   IIK × HUIZHOU MIDAS — UNIFIED TRILINGUAL APPLICATION (EN / ZH / RU)
   Clean single-file data + gallery lightbox + specs hub + FormSubmit CAD RFQ
   ========================================================================== */
(function () {
  const FORMSUBMIT_TOKEN = "26c63ee6065c0d53ed9a8b6587c6db0b";
  const STD_URL = "https://formsubmit.co/" + FORMSUBMIT_TOKEN;
  const AJAX_URL = "https://formsubmit.co/ajax/" + FORMSUBMIT_TOKEN;
  const MAX_BYTES = 8 * 1024 * 1024;

  /* ---------- 37 REAL SHOP-FLOOR ASSETS (UNRETOUCHED, MUSEUM SHOWROOM ORDER) ---------- */
  const GALLERY = [
    { cat: "fluid", type: "img", img: "assets/real/part-qdc-stainless-family-19pcs.jpg", tag: "316L QDC & VALVE FAMILY · 19 PCS",
      en: ["316L Stainless Quick-Disconnect & Cartridge Valve Family", "Complete 19-piece stainless fluid-control family: non-spill poppet stems, monoblock 90° elbows, slotted cages, and threaded QDC bodies (±0.005 mm)."],
      zh: ["316L 不锈钢快插接头与插装阀全系家族实拍（19 件矩阵）", "涵盖无泄漏液冷/液压快插接头公母体、整体棒料 90° 弯头、多流道伞形阀芯与径向腰型孔阀笼，精度 ±0.005 mm。"],
      ru: ["Семейство быстроразъёмных муфт и клапанов из 316L (19 деталей)", "Полный комплект из нержавейки 316L: тарельчатые клапаны, монолитные угольники 90°, гильзы с пазами и корпуса БРС (±0,005 мм)."] },
    { cat: "mill", type: "img", img: "assets/real/part-qdc-poppet-valve-stem.jpg", tag: "SIMPLE 5-AXIS · 4-AXIS MILL-TURN",
      en: ["4-Port Sculpted Stainless Poppet Valve Stem", "One-piece non-spill check-valve poppet with slender mirror stem, conical seat, and 4 sculpted crown flow ports finished in one mill-turn setup."],
      zh: ["多流道伞形不锈钢菌阀芯 / 无泄漏止回阀芯", "细长镜面阀杆配锥面密封座与顶部 4 孔异形流道窗一体车铣成型，适配高端液压快换与服务器液冷 UQD 接头。"],
      ru: ["Тарельчатый шток обратного клапана с 4 окнами (316L)", "Цельноточеный шток с коническим седлом и 4 фрезерованными проточными окнами за один установ."] },
    { cat: "fluid", type: "img", img: "assets/real/part-qdc-90deg-elbow-front.jpg", tag: "MONOBLOCK 90° ELBOW · ZERO WELD",
      en: ["Monoblock 90° Stainless Fluid & Liquid-Cooling Elbow", "Machined from solid stainless bar with perpendicular O-ring spigot, external male thread, and female bottom port—zero weld joints for leak-proof high pressure."],
      zh: ["整体棒料一体加工 90° 直角不锈钢流体/液冷弯头", "无任何焊缝，集外螺纹、垂直 O 型圈密封插口与底端内螺纹口于一体，专供高压液压、AI 液冷歧管与洁净流体管路。"],
      ru: ["Монолитный угольник 90° из нерж. стали (без сварки)", "Цельнофрезерованный корпус с наружной резьбой, штуцером под O-ring и нижней резьбой для систем высокого давления и жидкостного охлаждения."] },
    { cat: "mill", type: "video", img: "assets/real/vid-05-complex-millturn-shaft.jpg", vid: "assets/real/vid-05-complex-millturn-shaft.mp4", tag: "BATCH VIDEO · 4-AXIS",
      en: ["Complex Mill-Turn Drive Shafts", "Batch of stepped alloy shafts with milled flats, cross-drilled oil bores, and tight bearing journals."],
      zh: ["四轴车铣复合多特征传动轴（批量实拍）", "外圆台阶、扁位铣削、径向油孔与退刀槽一次装夹完工，适配变速箱与工业传动。"],
      ru: ["Сложные приводные валы (4-осевая ЧПУ)", "Серийный выпуск ступенчатых валов с лысками, радиальными отверстиями и резьбой."] },
    { cat: "thin", type: "video", img: "assets/real/vid-11-thinwall-mirror-liners.jpg", vid: "assets/real/vid-11-thinwall-mirror-liners.mp4", tag: "BATCH VIDEO · THIN-WALL",
      en: ["Zero-Ovality Thin-Wall Mirror Liners", "Distortion-free thin-wall stainless liners machined with full-wrap soft jaws to Ra 0.4–0.8 μm."],
      zh: ["零椭圆超薄壁镜面不锈钢缸套（批量实拍）", "采用整圆软爪与低切削力精镗工艺，内孔镜面 Ra 0.4–0.8 μm，专供屏蔽泵与电机定子套。"],
      ru: ["Тонкостенные зеркальные гильзы без овальности", "Чистовая расточка тонкостенной нержавейки до Ra 0,4–0,8 мкм для герметичных насосов."] },
    { cat: "thin", type: "video", img: "assets/real/vid-20-cross-drilled-stainless-sleeves.jpg", vid: "assets/real/vid-20-cross-drilled-stainless-sleeves.mp4", tag: "NEW VIDEO · CROSS-DRILLED SLEEVES",
      en: ["Cross-Drilled Thin-Wall Stainless Cylinder Tubes", "Racks of ground thin-wall stainless cylinder tubes with burr-free cross-drilled radial ports held to ±0.005 mm."],
      zh: ["径向精密打孔薄壁镜面不锈钢缸筒（整架实拍）", "数百支精磨不锈钢薄壁气/液压缸筒整架排产，端部径向横孔无毛刺钻铰成型，尺寸公差 ±0.005 mm。"],
      ru: ["Тонкостенные гильзы из нержавейки с радиальными отверстиями", "Стеллажи прецизионных тонкостенных цилиндровых труб с чистыми поперечными отверстиями и допуском ±0,005 мм."] },
    { cat: "500t", type: "img", img: "assets/real/part-500t-flanged-housing.jpg", tag: "500T PRESS + CNC",
      en: ["500T Deep-Drawn Flanged Pump Housing", "Multi-stage 500-ton hydraulic deep drawing followed by in-house CNC flange facing and bolt-circle drilling."],
      zh: ["500T 液压深拉伸法兰泵壳", "厂内 500 吨液压机多道拉伸成型，直接转入 CNC 车床精车法兰密封面与钻孔攻牙。"],
      ru: ["Фланцевый корпус насоса (пресс 500Т + ЧПУ)", "Глубокая гидравлическая вытяжка 500Т с последующей чистовой ЧПУ-обработкой фланца на том же заводе."] },
    { cat: "fluid", type: "video", img: "assets/real/vid-09-brass-hex-valve-body.jpg", vid: "assets/real/vid-09-brass-hex-valve-body.mp4", tag: "BATCH VIDEO · FLUID CONTROL",
      en: ["Hex Brass Multi-Port Valve Bodies", "High-volume CW614N/C3604 brass valve bodies with crisp BSPP/NPT threads and burr-free cross ports."],
      zh: ["六角黄铜多孔液压/气动阀体（批量实拍）", "六角棒料直接上机车铣复合，内交叉流道无毛刺，100% 螺纹通止规全检。"],
      ru: ["Шестигранные латунные корпуса клапанов", "Серийная обработка из шестигранника с чистыми каналами и контролем резьбы калибрами."] },
    { cat: "hyd", type: "img", img: "assets/real/part-long-hollow-shaft.jpg", tag: "Ø500×1,500mm · HYDRAULICS",
      en: ["Long Hollow Cylinder Barrel (680–1,500 mm)", "Precision bored alloy steel hollow tube with stepped internal threads and protective EPE sleeve packing."],
      zh: ["680–1,500 mm 超长精密空心缸筒", "合金钢深孔精镗与端面内螺纹加工，出厂逐支珍珠棉套管保护，适配液压油缸与重型避震。"],
      ru: ["Длинная полая гильза цилиндра (680–1 500 мм)", "Прецизионная расточка легированной трубы с резьбой и защитной упаковкой из вспененного полиэтилена."] },
    { cat: "thin", type: "video", img: "assets/real/vid-02-bearing-rings.jpg", vid: "assets/real/vid-02-bearing-rings.mp4", tag: "BATCH VIDEO · DOUBLE-DISC GRIND",
      en: ["Ground Steel Bearing Rings & Bushings", "Turned on turret lathes and finish-ground on double-disc grinders to ±0.005 mm parallelism."],
      zh: ["精密轴承环与双端面精磨套圈（批量实拍）", "刀塔车削配厂内双端面磨床一次双面精磨，厚度与平行度稳定达 ±0.005 mm。"],
      ru: ["Прецизионные кольца подшипников", "Токарная обработка и двухстороннее шлифование с параллельностью ±0,005 мм."] },
    { cat: "mill", type: "video", img: "assets/real/vid-01-3jaw-clutch.jpg", vid: "assets/real/vid-01-3jaw-clutch.mp4", tag: "BATCH VIDEO · TRANSMISSION",
      en: ["3-Jaw Dog Clutch Couplings", "Symmetric jaw teeth milled via C-axis live tooling for agricultural PTO and industrial gearboxes."],
      zh: ["三爪牙嵌式离合器齿套（批量实拍）", "C 轴动力头等分精铣端面三爪，齿面平滑对称，用于农机 PTO 与工业减速箱。"],
      ru: ["Трёхкулачковые муфты сцепления", "Точное фрезерование кулачков приводным инструментом по оси C для редукторов и ВОМ."] },
    { cat: "500t", type: "img", img: "assets/real/part-500t-conical-housing.jpg", tag: "500T DEEP DRAWING",
      en: ["Heavy-Gauge Conical Drawn Shells", "Deep-drawn conical steel enclosures formed without cracking or flange wrinkling on our 500T press."],
      zh: ["500T 重型锥形深拉伸金属罩壳", "厚板一次可控压边深拉伸成型，过渡圆角无起皱开裂，后续可直接厂内车削法兰面。"],
      ru: ["Конические корпуса глубокой вытяжки 500Т", "Штамповка толстолистовой стали без трещин и складок на собственном прессе 500Т."] },
    { cat: "fluid", type: "video", img: "assets/real/vid-08-brass-nozzles.jpg", vid: "assets/real/vid-08-brass-nozzles.mp4", tag: "BATCH VIDEO · 53 GANG LATHES",
      en: ["High-Volume Brass Mist & Spray Nozzles", "Precision micro-orifice nozzles turned on 53 gang-tool CNC lathes for water-mist, burner, and HVAC OEMs."],
      zh: ["53 台排刀机量产精密黄铜喷嘴（批量实拍）", "微孔内腔与外螺纹高速全自动加工，服务高压细水雾消防、燃烧器与流体控制客户。"],
      ru: ["Серийные латунные форсунки (53 автомата)", "Высокоскоростное точение прецизионных распылителей для систем пожаротушения и горелок."] },
    { cat: "mill", type: "video", img: "assets/real/vid-03-square-drive-hub.jpg", vid: "assets/real/vid-03-square-drive-hub.mp4", tag: "BATCH VIDEO · TORQUE TOOLS",
      en: ["Alloy Steel Square-Drive Torque Hubs", "High-strength 42CrMo4 drive hubs engineered for hydraulic torque wrenches and heavy power transmission."],
      zh: ["高强合金钢内方孔扭矩驱动毂（批量实拍）", "42CrMo4 合金钢车铣+精密内方加工，适配液压扭矩扳手与高载荷传动机构。"],
      ru: ["Силовые ступицы с квадратным приводом", "Легированная сталь 42CrMo4 для гидравлических гайковёртов и тяжёлых приводов."] },
    { cat: "hyd", type: "video", img: "assets/real/vid-07-threaded-endcaps.jpg", vid: "assets/real/vid-07-threaded-endcaps.mp4", tag: "BATCH VIDEO · THREADING",
      en: ["Heavy Precision Threaded End Caps", "Concentric multi-start and fine-pitch internal threads checked via profile projector and Go/No-Go gauges."],
      zh: ["高同心度内螺纹油缸端盖/矿山接头（批量实拍）", "端面密封槽与精密内螺纹一次加工完成，投影仪与螺纹规双重检验。"],
      ru: ["Прецизионные резьбовые крышки цилиндров", "Высокая соосность и контроль профиля резьбы на оптическом проекторе."] },
    { cat: "mill", type: "img", img: "assets/real/part-spool-valve.jpg", tag: "4-AXIS MILL-TURN · ±0.005mm",
      en: ["Multi-Land Hydraulic Spool Valve", "Sharp metering lands and O-ring seal grooves finished in one chucking on our 4-axis mill-turn line."],
      zh: ["多台肩高精度液压滑阀芯（±0.005 mm）", "四轴动力刀塔一次装夹车铣成型，保证各密封台肩同轴度 ≤0.005 mm 与清晰节流棱边。"],
      ru: ["Многопоясковый золотник гидроклапана (±0,005 мм)", "Токарно-фрезерная обработка за один установ с жёсткой соосностью и острыми кромками."] },
    { cat: "hyd", type: "img", img: "assets/real/part-long-shaft-measure.jpg", tag: "IN-PROCESS QC",
      en: ["Long-Shaft Dimensional Verification", "Every 30 minutes our QC patrol verifies overall length, cross-hole position, and OD runout at the machine."],
      zh: ["长轴车间现场尺寸复核实拍", "每 30 分钟巡检实测总长、外径跳动与横孔位置，出货随附 2.5D 影像仪检测单。"],
      ru: ["Контроль длинных валов у станка", "Патрульный контроль длины, биения и отверстий каждые 30 минут с протоколом 2.5D КИМ."] },
    { cat: "thin", type: "video", img: "assets/real/vid-10-slotted-thinwall-sleeve.jpg", vid: "assets/real/vid-10-slotted-thinwall-sleeve.mp4", tag: "BATCH VIDEO · SLOTTED SLEEVE",
      en: ["Slotted Thin-Wall Clamping Sleeves", "Precision turned and radially C-axis slotted with controlled spring-back and clean internal deburring."],
      zh: ["精密开槽薄壁夹紧衬套（批量实拍）", "车削与径向铣槽协同控制弹性变形，倒角去毛刺干净无划痕。"],
      ru: ["Тонкостенные разрезные втулки", "Токарная обработка и радиальная прорезка паза с контролем упругой деформации."] },
    { cat: "fluid", type: "video", img: "assets/real/vid-13-brass-spherical-blister.jpg", vid: "assets/real/vid-13-brass-spherical-blister.mp4", tag: "BATCH VIDEO · EXPORT PACKING",
      en: ["Blister-Tray Packed Spherical Brass Fittings", "Individual thermoformed blister trays protect soft brass sealing faces and fine threads in ocean/air transit."],
      zh: ["独立吸塑托盘包装黄铜球面密封件（批量实拍）", "软质黄铜件逐件独立卡槽装箱，彻底杜绝跨境空海运螺纹磕碰。"],
      ru: ["Латунные фитинги в защитных блистерах", "Индивидуальная блистерная укладка защищает резьбу и зеркальные сферы при доставке."] },
    { cat: "500t", type: "video", img: "assets/real/vid-12-doublewall-threaded-housing.jpg", vid: "assets/real/vid-12-doublewall-threaded-housing.mp4", tag: "BATCH VIDEO · HYBRID CNC",
      en: ["Double-Wall Threaded Metal Housings", "Deep internal concentric recess and fine external threading completed on our turret CNC line."],
      zh: ["双层深腔外螺纹金属壳体（批量实拍）", "深环槽车削与精密外螺纹一次定型，适配工业过滤与高压传感器外壳。"],
      ru: ["Двухстенные резьбовые корпуса", "Глубокая кольцевая расточка и чистовая наружная резьба за один технологический цикл."] },
    { cat: "mill", type: "video", img: "assets/real/vid-04-forged-retainer.jpg", vid: "assets/real/vid-04-forged-retainer.mp4", tag: "BATCH VIDEO · FORGING + CNC",
      en: ["Finish-Turned Alloy Forged Retainers", "Near-net steel forgings finish-turned and slotted for high-impact mining, rail, and agricultural assemblies."],
      zh: ["合金钢锻坯二次精车保持架/法兰（批量实拍）", "毛坯锻件厂内精车基准面与开槽，兼顾锻造纤维强度与 ±0.005 mm 装配精度。"],
      ru: ["Чистовая обработка кованых фланцев", "Сочетание прочности поковки с точностью посадочных поверхностей ±0,005 мм."] },
    { cat: "fluid", type: "video", img: "assets/real/vid-06-spherical-seat.jpg", vid: "assets/real/vid-06-spherical-seat.mp4", tag: "BATCH VIDEO · MIRROR SEAT",
      en: ["Mirror-Finish Spherical Valve Seats", "Precision contoured spherical sealing seats for high-pressure check valves and sanitary dosing heads."],
      zh: ["高光洁度球面/锥面止回阀座（批量实拍）", "内球面仿形精车保气密性，专供高压止回阀与食品灌装计量头。"],
      ru: ["Зеркальные сферические сёдла клапанов", "Контурное точение герметичных сферических сёдел для клапанов высокого давления."] },
    { cat: "fluid", type: "img", img: "assets/real/part-qdc-radial-slotted-cage.jpg", tag: "316L CARTRIDGE CAGE · ZERO BURR",
      en: ["Radial Oblong-Port Stainless Cartridge Valve Cage", "Thin-wall stainless valve sleeve with symmetric C-axis milled oblong flow windows, chamfered seat, and crisp fine threads—zero internal burrs."],
      zh: ["径向腰型孔不锈钢插装阀套 / 阀笼", "C 轴动力头精铣对称腰型流道窗，配合内部台阶精镗与精细外螺纹，内腔交叉口 100% 无毛刺。"],
      ru: ["Гильза картриджного клапана с радиальными окнами", "Тонкостенная втулка с симметричными пазами по оси C, прецизионной расточкой и резьбой без внутренних заусенцев."] },
    { cat: "mill", type: "img", img: "assets/real/part-qdc-contoured-window-sleeve.jpg", tag: "4-AXIS LIVE-TOOL · CONTOURED",
      en: ["Contoured Window-Slotted Stainless Locking Sleeve", "Complex double-radius stainless housing combining rectangular C-axis through-window, radial cross-bore, and multi-groove retaining tail."],
      zh: ["复杂曲面开方窗 4 轴车铣不锈钢锁定阀套", "集顶部矩形通窗、侧向通孔、双圆弧曲面腰身与尾部多道卡簧槽于一体，4 轴动力刀塔一次高精度完工。"],
      ru: ["Контурная втулка с прямоугольным окном (4-осевая ЧПУ)", "Сложный профиль с прямоугольным окном, радиальным отверстием и стопорными канавками за один установ."] },
    { cat: "mill", type: "img", img: "assets/real/part-qdc-helical-cam-body.jpg", tag: "4-AXIS CAM SLOT · FINE THREAD",
      en: ["Helical-Cam Slot Fine-Threaded Stainless Valve Body", "Precision fine-pitch external thread, anti-rotation notched collar, and angled cam slot intersecting radial pin holes on our 4-axis mill-turn line."],
      zh: ["细牙外螺纹 + 斜向凸轮槽不锈钢精密阀体", "细牙外螺纹、定位缺口法兰、镜面外圆与底端斜向凸轮槽/横孔一次车铣成型，公差 ±0.005 mm。"],
      ru: ["Корпус клапана с мелкой резьбой и наклонным кулачковым пазом", "Мелкошаговая резьба, антиротационный фланец и наклонный паз, пересекающий радиальные отверстия."] },
    { cat: "fluid", type: "img", img: "assets/real/part-qdc-hex-multiport-body.jpg", tag: "4-AXIS MILL-TURN · QDC BODY",
      en: ["Multi-Port Hex Threaded Stainless Quick-Coupling Body", "Hex wrench flats, radial perimeter flow holes, external mounting threads, and stepped bayonet cam groove finished in one clamping."],
      zh: ["外六角多孔外螺纹不锈钢快换阀体", "头部圆周均匀钻削多孔流道、外螺纹、铣六角扳手面与底座卡槽一体车铣成型。"],
      ru: ["Шестигранный резьбовой корпус БРС с радиальными отверстиями", "Шестигранник под ключ, кольцевой ряд радиальных отверстий, резьба и замковая канавка за один цикл."] },
    { cat: "fluid", type: "img", img: "assets/real/part-qdc-male-plug-nipple.jpg", tag: "316L QUICK-DISCONNECT PLUG",
      en: ["Stainless Steel Quick-Disconnect Male Plug Nipple", "Mirror-turned sealing nose, tapered ball-lock collar, crisp milled hex flats, and clean BSPP/NPT external threads for zero-drip couplings."],
      zh: ["不锈钢快插接头公头插芯（镜面密封段）", "精密锥面锁紧环、高光洁度密封插头、锐利六角扁位与高精度外螺纹，专供无滴漏液压/液冷快插接头。"],
      ru: ["Ниппель (штекер) быстроразъёмной муфты из нержавейки", "Зеркальная уплотнительная часть, конус фиксации, шестигранник и прецизионная наружная резьба."] },
    { cat: "fluid", type: "img", img: "assets/real/part-qdc-90deg-elbow-side.jpg", tag: "MONOBLOCK 90° ELBOW · PORT VIEW",
      en: ["Monoblock 90° Elbow Manifold (Side & Female Port View)", "CNC-turned and indexed from solid stainless stock showing perpendicular male thread, O-ring spigot, and internal female sealing port."],
      zh: ["整体棒料 90° 不锈钢弯头（侧面与内螺纹口视图）", "棒料一体切削成型，清晰呈现直角三通流道结构与底部精密内螺纹密封座，耐高压零渗漏。"],
      ru: ["Монолитный угольник 90° (вид сбоку и внутренняя резьба)", "Показаны перпендикулярная наружная резьба, штуцер и нижнее внутреннее резьбовое посадочное отверстие."] },
    { cat: "thin", type: "img", img: "assets/real/part-qdc-doublewall-cap.jpg", tag: "THIN-WALL · WRENCH FLATS",
      en: ["Double-Wall Concentric Thin-Wall Stainless Adapter Cap", "Mirror-turned concentric stepped OD with recessed annular groove and precision milled wrench flats—zero distortion."],
      zh: ["双层同心薄壁铣扁不锈钢密封阀帽", "同心薄壁深环槽精密车削配侧向对称铣扁位，防变形软爪加工保证圆度 ≤0.005 mm。"],
      ru: ["Двухстенная тонкостенная втулка с лысками под ключ", "Концентричная кольцевая проточка и фрезерованные лыски без деформации тонкой стенки."] },
    { cat: "hyd", type: "img", img: "assets/real/part-qdc-heavy-thread-body.jpg", tag: "HIGH-PRESSURE COUPLING BODY",
      en: ["Heavy-Thread Stainless High-Pressure Bulkhead Body", "Deep crisp external threads, chamfered internal bore, stepped sealing shoulder, and symmetric milled hex flats checked 100% via Go/No-Go gauges."],
      zh: ["重型外螺纹铣扁不锈钢高压穿板接头体", "深牙高精度外螺纹、内孔光滑倒角与对称六角扳手面一次成型，100% 通止规全检。"],
      ru: ["Усиленный резьбовой корпус высокого давления (316L)", "Глубокая наружная резьба, фаска внутреннего канала и грани под ключ с 100% контролем калибрами."] },
    { cat: "hyd", type: "video", img: "assets/real/vid-16-long-threaded-hydraulic-tubes.jpg", vid: "assets/real/vid-16-long-threaded-hydraulic-tubes.mp4", tag: "NEW VIDEO · LONG THREADED TUBES",
      en: ["Long Internally-Threaded Hydraulic Cylinder Tubes (Batch)", "Racks of precision-turned long hollow steel hydraulic tubes with crisp internal end threads and chamfered sealing faces."],
      zh: ["超长内螺纹精密液压缸筒（大批量实拍）", "成排精车空心合金钢液压缸筒与高压套管，端面精密内螺纹与倒角一次同轴成型。"],
      ru: ["Длинные гидравлические трубы с внутренней резьбой (серия)", "Партия прецизионных полых гидроцилиндровых труб с чистой внутренней резьбой и фасками."] },
    { cat: "fluid", type: "video", img: "assets/real/vid-17-stainless-conical-nozzle-cups.jpg", vid: "assets/real/vid-17-stainless-conical-nozzle-cups.mp4", tag: "NEW VIDEO · MIRROR 316L NOZZLES",
      en: ["Mirror-Finish Stainless Conical Nozzle Cups", "Rows of precision-turned stainless conical fluid nozzles with Ra 0.4–0.8 μm bore finish and concentric flange shoulders."],
      zh: ["镜面不锈钢锥形流体喷嘴罩杯（批量实拍）", "精密走刀机批量车削不锈钢锥形流体喷嘴，高光 Ra 0.4–0.8 μm 内锥面与同心法兰止口。"],
      ru: ["Зеркальные конические форсунки из нерж. стали", "Серийные конические сопла из нержавейки с чистотой Ra 0,4–0,8 мкм и точным посадочным буртиком."] },
    { cat: "mill", type: "video", img: "assets/real/vid-18-4axis-slotted-clutch-housings.jpg", vid: "assets/real/vid-18-4axis-slotted-clutch-housings.mp4", tag: "NEW VIDEO · 4-AXIS DRIVE HOUSINGS",
      en: ["4-Axis Mill-Turned Slotted Drive & Clutch Housings", "Heavy steel hollow housings with deep bored cavities, cross-holes, and symmetric C-axis milled drive lugs in ultrasonic baskets."],
      zh: ["四轴车铣复合重型开槽离合器/驱动壳体（批量实拍）", "深内腔精镗、径向横孔与端面对称 C 轴动力铣削驱动爪一次完工，清洗筐整批待检。"],
      ru: ["4-осевые шлицевые корпуса муфт и приводов", "Серийные стальные корпуса с глубокой расточкой, поперечными отверстиями и фрезерованными кулачками."] },
    { cat: "fluid", type: "video", img: "assets/real/vid-14-brass-hex-flanged-valves.jpg", vid: "assets/real/vid-14-brass-hex-flanged-valves.mp4", tag: "NEW VIDEO · SERIAL BRASS VALVES",
      en: ["Crates of Heavy Brass Hex Flanged Valve Adapters", "High-volume yellow production crates packed with stepped brass hex valve housings featuring radial index holes and precision bores."],
      zh: ["整筐量产重型六角法兰黄铜阀体接头（批量实拍）", "满筐精密车铣黄铜六角法兰阀体，带台阶内腔与端面均布定位孔，53 台排刀机高速直供。"],
      ru: ["Ящики серийных латунных фланцевых корпусов клапанов", "Крупносерийное производство латунных шестигранных клапанных адаптеров с радиальными отверстиями."] },
    { cat: "hyd", type: "video", img: "assets/real/vid-19-precision-grooved-hollow-shafts.jpg", vid: "assets/real/vid-19-precision-grooved-hollow-shafts.mp4", tag: "NEW VIDEO · GROOVED HOLLOW SHAFTS",
      en: ["Precision-Grooved Hollow Shafts in Ultrasonic Baskets", "Wire-mesh wash baskets packed with bright-turned hollow hydraulic shafts featuring precision stepped O-ring and retaining grooves."],
      zh: ["带精密密封槽空心液压长轴（清洗筐实拍）", "高光精车空心长轴配外圆精密卡簧/O 型圈环槽，超声波清洗框整齐码放待 2.5D 抽检。"],
      ru: ["Полые гидроцилиндровые валы с канавками под уплотнения", "Прецизионные полые валы с проточками под O-ring в корзинах ультразвуковой мойки."] },
    { cat: "hyd", type: "video", img: "assets/real/vid-15-export-wood-crates-warehouse.jpg", vid: "assets/real/vid-15-export-wood-crates-warehouse.mp4", tag: "NEW VIDEO · EXPORT WAREHOUSE",
      en: ["Huizhou Export Shipping Warehouse & ISPM-15 Plywood Crates", "Strapped export plywood crates and stretch-wrapped pallets staged at our Huizhou plant (60 min from Shenzhen Port) for global sea/air freight."],
      zh: ["惠州工厂出口免熏蒸胶合板木箱发货仓（实拍）", "打包绑带与缠绕膜加固的出口木箱整齐待发（距深圳港 60 分钟），保障海运/空运零磕碰交付。"],
      ru: ["Склад экспортной отгрузки в фанерных ящиках ISPM-15", "Прочные экспортные ящики и паллеты готовы к отправке через порт Шэньчжэнь (60 мин от завода)."] },
    { cat: "hyd", type: "img", img: "assets/real/workshop-panorama-clean.jpg", tag: "HUIZHOU FACILITY · 4,000 m²",
      en: ["Huizhou Midas 4,000 m² CNC Hall", "100+ active CNC turning, mill-turn, long-shaft, and hydraulic press lines open for live video or on-site audits."],
      zh: ["惠州迈达斯 4,000 m² 现代化精密车间全景", "100+ 台自有设备整齐排产，支持随时 15 分钟 WhatsApp 实时视频云验厂或亲临考察。"],
      ru: ["Цех Huizhou Midas площадью 4 000 м²", "Более 100 станков ЧПУ и прессов; доступен 15-минутный видеоаудит в реальном времени."] },
  ];

  /* ---------- TRILINGUAL CONTENT DICTIONARY ---------- */
  const I18N = {
    en: {
      page_title: "IIK × Midas | CNC Turning & 500T Stamping Factory (±0.005mm)",
      brand_sub: "Export Division · Huizhou Plant",
      nav_cap: "Capabilities", nav_gal: "Real Parts", nav_spec: "Specs", nav_qc: "Quality", nav_sol: "Solutions", nav_fac: "Factory",
      nav_deck: "Capability Deck", nav_quote: "Request Quote",
      hero_kicker: "Huizhou, China · Est. 2009 · IIK Commercial Division",
      hero_h1: "Custom CNC Turning, 4-Axis Mill-Turn & 500T Deep Drawing.",
      hero_lead: "Direct from our 17-year Huizhou factory: <strong>100+ in-house machines</strong> handling parts up to <strong>Ø500 × 1,500 mm</strong> at <strong>±0.005 mm</strong>, backed by 2.5D CMM metrology and 12-hour engineer DFM quoting.",
      hero_cta1: "Upload CAD Drawing", hero_cta2: "Download 6-Page Machine Deck (PDF)",
      m1: "Direct OEM Plant", m2: "In-House Machines", m3: "Standard Tolerance", m4: "Engineer DFM Quote", m5: "Max Machining Envelope",
      fb_k: "Single-Facility Vertical Integration",
      fb_h: "From 500T Deep-Drawn Blank to ±0.005 mm Finished Assembly.",
      fb_p: "Eliminate multi-vendor handoffs and tolerance stack-ups. Heavy stamping, CNC turning, 4-axis milling, thread rolling, double-disc grinding, and 2.5D CMM inspection run under one roof in Huizhou.",
      fb_s1_l: "Standard", fb_s2_l: "Material Certs", fb_s3_l: "Facility", fb_s4_l: "Export Port",
      fac_bar_l: "HUIZHOU MIDAS INDUSTRIAL CO., LTD. · 4,000 M² PRODUCTION HALL",
      fac_bar_r: "100+ ACTIVE MACHINES · 67 STAFF · 60 MIN TO SHENZHEN PORT",
      hero_cap_main: "Huizhou Midas Plant · 4,000 m² Shop Floor",
      hero_cap_meta: "67 Staff · 60 min to Shenzhen Port",
      hero_cap_1: "500T Deep Drawing + Secondary CNC", hero_cap_2: "4-Axis Mill-Turn Spools (±0.005 mm)",
      cap_kicker: "Manufacturing Scope", cap_h2: "Core Machining & Forming Capabilities",
      cap_p: "Turning, 4-axis mill-turning, heavy long-shaft machining, 500T hydraulic deep drawing, thread rolling, and double-disc grinding operated in one Huizhou facility.",
      cap_all_sol: "View All 8 Solution Pages →",
      caps: [
        ["01 · 20 MACHINES", "4-Axis Live-Tool Mill-Turn", "Complex turned-milled and simple 5-axis indexed parts (valve spools, 3-jaw clutches, torque hubs) finished in one setup.", "Tolerance", "±0.005 mm"],
        ["02 · 53 MACHINES", "High-Volume Gang-Tool Lathes", "25 turn-mill + 28 precision lathes for high-volume 316L nozzles, bushings, pins, and zero-ovality thin-wall sleeves.", "Batch Range", "100 – 200k pcs"],
        ["03 · 10 MACHINES", "Long-Shaft & Heavy Turning", "500L tailstock turret, dual-channel CNC, and 6150 heavy flat-bed lathes for hydraulic barrels and mining DTH sleeves.", "Max Envelope", "Ø500 × 1,500 mm"],
        ["04 · 11 MACHINES", "500T Deep Draw & Grinding", "500T/250T hydraulic presses + 125T presses + 4 thread rollers + 2 double-disc grinders for hybrid housings and bearing rings.", "Flatness", "±0.005 mm"],
      ],
      park_h3: "Complete In-House Equipment Registry (100+ Machines)",
      btn_deck: "6-Page Capability Deck (PDF)", btn_nda: "1-Page Mutual NDA (PDF)",
      park_th: ["#", "Equipment Category", "Qty", "Tolerance", "Envelope & Typical OEM Parts"],
      park_rows: [
        ["01", "4-Axis Live-Tool Turret Mill-Turn", "20", "±0.005 mm", "Simple 5-axis indexed capable · Spools, 3-jaw clutches, hex valve bodies, hubs"],
        ["02", "Gang-Tool CNC Turn-Mill Lathes", "25", "±0.005 mm", "High-speed Ø3–Ø42 mm · Slotted sleeves, sanitary nozzles, micro-orifice parts"],
        ["03", "Gang-Tool Precision CNC Lathes", "28", "±0.005 mm", "Unattended serial runs · Thin-wall liners, brass nozzles, precision pins"],
        ["04", "Precision Turret CNC Lathes", "5", "±0.005 mm", "Chucked discs, bearing rings, forged retainers, threaded hydraulic end caps"],
        ["05", "500L Long-Bed Tailstock Turret", "4", "±0.02 mm", "Long shafts & hollow hydraulic cylinder tubes (680 mm – 1,500 mm)"],
        ["06", "Dual-Channel Precision CNC", "2", "±0.02 mm", "Simultaneous multi-step shafts, shock barrels & stepped piston rods"],
        ["07", "6150 Heavy Flat-Bed CNC Lathes", "4", "±0.03 mm", "Heavy turning up to Ø500 mm OD × 1,500 mm · Mining DTH sleeves & flanges"],
        ["08", "500T & 250T Hydraulic Presses", "2", "±0.02* mm", "Heavy deep drawing (pump bell housings, filter shells) + CNC flange facing*"],
        ["09", "125T Pneumatic Stamping Presses", "3", "±0.05 mm", "Sheet metal brackets, flanged cups & progressive stamped rings"],
        ["10", "Hydraulic Thread-Rolling Machines", "4", "6g / 2A", "Cold-rolled high-fatigue threads on hydraulic rods and mining studs"],
        ["11", "Double-Disc Surface Grinders", "2", "±0.005", "Simultaneous dual-face flatness & parallelism on bearing rings and washers"],
      ],
      gal_kicker: "Shop-Floor Proof · 37 Real Assets", gal_h2: "Unretouched Parts & Batch Production Videos",
      gal_p: "Every photograph and video below was filmed inside Huizhou Midas Industrial Co., Ltd. — 17 macro part photos (including our 316L quick-disconnect & poppet valve family) plus 20 batch production & export warehouse videos.",
      gal_tabs: [["all", "All (37)"], ["hyd", "Hydraulics & Long Shafts"], ["500t", "500T Deep Drawing"], ["mill", "4-Axis Mill-Turn"], ["fluid", "316L QDC & Brass Valves"], ["thin", "Thin-Wall & Rings"]],
      spec_kicker: "Engineering Reference", spec_h2: "Tolerances, Finishes, Materials & Heat Treatment",
      spec_p: "Metric and inch capability windows, achievable surface roughness, certified alloy equivalents across DIN/ISO/ASTM/GOST, and post-machining treatments.",
      btn_dfm: "8-Page DFM Cost Guide (PDF)",
      spec_tabs: [["tol", "Tolerances & Cost"], ["fin", "Surface Finish & Ra"], ["mat", "Materials (DIN / ISO / GOST)"], ["ht", "Heat Treat & QA Docs"]],
      specs: {
        tol: {
          th: ["Tolerance Tier", "Metric (mm)", "Inch (in)", "Machine Line & Cost Basis"],
          rows: [
            ["ISO 2768-mK (General)", "±0.10 – 0.20 mm", "±0.004\" – 0.008\"", "1.0× baseline · Non-mating walls, external chamfers & as-drawn 500T shells"],
            ["Standard CNC Turned", "±0.025 – 0.05 mm", "±0.001\" – 0.002\"", "1.15× · General flanges, hex valve bodies & mounting shoulders"],
            ["Midas Precision (Standard)", "±0.005 mm (H7/h7)", "±0.0002\"", "1.5× · 20× 4-axis mill-turn & 53× gang lathes · Spool lands & bearing fits"],
            ["Long-Shaft / Heavy Turning", "±0.02 mm (≤1.5 m)", "±0.0008\"", "10× heavy/long-shaft lathes · Up to Ø500 mm OD × 1,500 mm length"],
            ["Double-Disc Grinding", "±0.005 mm", "±0.0002\"", "2× in-house double-disc grinders · Dual-face flatness & parallelism"],
          ]
        },
        fin: {
          th: ["Finish / Coating", "Roughness / Layer", "Materials", "Industrial Application"],
          rows: [
            ["As-Turned Precision", "Ra 1.6 – 3.2 μm", "All steels, SS, brass, Al", "Standard functional faces & structural mounting surfaces"],
            ["Fine-Turned / Mirror Bore", "Ra 0.4 – 0.8 μm", "316L, 304, 42CrMo4, brass", "O-ring grooves, hydraulic spools, sanitary nozzles & motor liners"],
            ["Passivation / Electropolish", "ASTM A967 · Ra ≤0.4", "304 / 316L / 17-4PH", "Food/beverage filling heads & marine salt-spray corrosion resistance"],
            ["Anodizing (Type II / III)", "10 – 50 μm", "6061-T6, 7075-T6", "Wear resistance, electrical isolation & clean housing aesthetics"],
            ["Hard Chrome / Black Oxide / Zn-Ni", "HRC 65+ · 5–25 μm", "42CrMo4, C45, ST52", "Hydraulic piston rods, mining DTH sleeves & heavy ag hardware"],
          ]
        },
        mat: {
          th: ["Alloy Family", "DIN / ISO / ASTM", "GOST Equivalent", "Common OEM Applications"],
          rows: [
            ["Stainless Steel", "AISI 304 (1.4301) · 316L (1.4404) · 17-4PH", "12Х18Н10Т · 10Х17Н13М2Т", "Sanitary filling nozzles, marine hydraulics, canned-motor thin-wall liners"],
            ["Alloy & Carbon Steel", "42CrMo4 (4140) · 20CrNiMo · ST52 · C45", "40Х · 35ХМ · Сталь 45", "Hydraulic cylinder barrels, DTH hammer sleeves, 3-jaw clutches, torque hubs"],
            ["Deep-Draw Sheet", "DC04 · DD11 · SPCC · SUS304", "08Ю · 08кп", "500T hydraulic deep-drawn pump bell housings, filter bowls & conical shells"],
            ["Brass & Bronze", "CW614N · C3604 · C95400 Al-Bronze", "ЛС59-1 · БрАЖ9-4", "Hex valve bodies, water-mist spray nozzles, marine subsea penetrators"],
            ["Aluminum, Ti & Plastics", "6061-T6 · 7075-T6 · Ti-6Al-4V · POM · PTFE", "АД33 · В95 · ВТ6 · Ф-4", "ROV pressure enclosures, lightweight manifolds & wear seals"],
          ]
        },
        ht: {
          th: ["Process / Document", "Controlled Spec", "Verification", "Availability"],
          rows: [
            ["Case Carburizing / Induction", "HRC 58–62 · 0.8–1.8 mm", "Rockwell + post-grind", "Managed with audited Guangdong heat-treat partners"],
            ["Quench & Temper (Q&T)", "HRC 28–38 tough core", "Hardness & UT option", "Standard for 42CrMo4 / 34CrNiMo6 shafts and DTH sleeves"],
            ["Material Mill Cert", "EN 10204 3.1", "Heat-lot traceability", "Provided on request for DIN / ISO / ASTM / GOST lots"],
            ["First-Article Report (FAI)", "Ballooned CTQ table", "2.5D CMM + air gauge", "Included free before serial production sign-off"],
            ["Export Packing", "VCI oil + blister trays", "Transit moisture check", "DHL/FedEx air express & ocean plywood crates (FOB Shenzhen)"],
          ]
        }
      },
      qc_kicker: "Quality Assurance", qc_h2: "6-Step Inspection Protocol & Metrology Lab",
      qc_p: "Dedicated 6-inspector QC team enforcing first-article sign-off, 30-minute in-process patrols, and full quarantine on any dimensional drift.",
      qc_lab_h3: "In-House Metrology Instruments",
      qc_chips: ["2.5D Optical CMM", "Optical Profile Projector", "Pneumatic Air Gauges", "Rockwell Hardness Tester", "Mitutoyo Ra Roughness", "API/BSPP/Metric Thread Gauges"],
      btn_fai: "Inspect Sample FAI & 2.5D CMM Report (PDF)",
      qc_steps: [
        ["01", "Incoming Material Verification", "Every bar, tube, and sheet lot is measured for diameter, alloy grade, and hardness against EN 10204 3.1 mill certificates."],
        ["02", "Engineered Setup & First-Article (FAI)", "Senior process technicians program tooling; independent QC lab signs off full ballooned FAI measurements before launch."],
        ["03", "1-Hour Supervised Launch", "Process engineer oversees operators for the first hour with 100% key-dimension verification."],
        ["04", "30-Minute In-Process Patrol", "Inspectors audit all features every 30 minutes. Any drift triggers immediate full-day lot quarantine and 100% sorting."],
        ["05", "Final QC Lab Audit", "Critical tolerances verified on 2.5D optical CMM, pneumatic air gauges, roughness tester, and thread gauges."],
        ["06", "Anti-Rust & Protective Packing", "VCI oil, individual thermoformed blister trays for brass/threads, and export plywood crates from Shenzhen Port."],
      ],
      sol_kicker: "Dedicated Technical Pages", sol_h2: "Industry Solutions & Engineering Tools",
      sol_p: "Detailed tolerance tables, material comparisons, DFM guidance, and our interactive 500T deep drawing vs. CNC break-even calculator.",
      sol_hub_btn: "Open Solutions Directory →",
      sols: [
        ["NEW · AI COOLING", "316L QDC & UQD Elbows", "Zero-weld 90° elbows, 4-port poppets & liquid cooling.", "/solutions/316l-quick-disconnect-uqd-liquid-cooling/"],
        ["HYDRAULICS", "Hydraulic Barrels & Spools", "Hollow tubes up to Ø500×1,500 mm & ±0.005 mm spool valves.", "/solutions/hydraulic-cylinder-barrels-machining/"],
        ["500T PRESS + CNC", "500T Deep Drawn Housings", "Pump bell housings & filter shells with secondary CNC.", "/solutions/500t-deep-drawn-pump-housings/"],
        ["4-AXIS MILL-TURN", "Mill-Turn Shafts & Clutches", "Single-setup 3-jaw clutches, torque hubs & simple 5-axis.", "/solutions/4-axis-mill-turn-shafts-manifolds/"],
        ["MINING · ALLOY", "Mining DTH Hammer Parts", "42CrMo4 wear sleeves, pistons & API threaded subs.", "/solutions/mining-dth-hammer-cnc-parts/"],
        ["FLUID & MARINE", "316L Valves & Brass Nozzles", "Ra 0.8 filling nozzles, marine hydraulics & hex valves.", "/solutions/316l-stainless-valves-food-marine/"],
        ["THIN-WALL · GRIND", "Thin-Wall Liners & Rings", "0.5 mm distortion-free liners & double-disc ground rings.", "/solutions/thin-wall-sleeves-bearing-rings/"],
        ["INTERACTIVE TOOL", "500T vs. CNC Cost Calculator", "Model die NRE break-even and unit savings in 15 seconds.", "/solutions/500t-deep-drawing-vs-cnc-turning-cost/"],
        ["SOURCING GUIDE", "Direct Factory vs. Brokers", "Honest comparison on pricing, repeatability & NDA control.", "/solutions/china-direct-cnc-vs-online-brokers/"],
      ],
      sol_go: "View specs →",
      fac_kicker: "Organization & Process", fac_h2: "Huizhou Midas Plant & IIK Export Division",
      fac_p: "One unified manufacturing group: Huizhou Midas produces and inspects your parts; IIK manages international engineering quotes, NDA execution, and global export logistics.",
      btn_audit: "Book 15-Min Live Video Floor Audit",
      corp: [
        { cls: "featured", k: "COMMERCIAL & EXPORT DIVISION", h: "IIK (IIKUNM Industrial Co., Ltd.)", sub: "Portal: www.iikunm.online · Lead: Aaronz",
          li: ["12-hour engineer quotes & DFM cost reviews in English, Chinese, and Russian", "Direct Mutual NDA execution, EN 10204 3.1 certs & commercial export docs (PI/CI/PL)", "Flexible global incoterms: EXW, FOB Shenzhen (60 min from plant), CIF, DDP", "Live 15-minute WhatsApp video factory audits directly on our shop floor"] },
        { cls: "", k: "MANUFACTURING PLANT (EST. 2009)", h: "Huizhou Midas Industrial Co., Ltd.", sub: "Huizhou, Guangdong, China · 4,000 m² · 67 Staff",
          li: ["100+ in-house machines: 20 mill-turn, 53 gang lathes, 10 heavy/long lathes, 500T/250T presses", "67 full-time specialists: 4 senior managers, 4 process engineers, 6 QC inspectors, 45 operators", "In-house metrology lab: 2.5D CMM, profile projector, custom air gauges & hardness/Ra testers", "Free remake at our cost if any shipment misses drawing specification"] }
      ],
      wf_title: "Order & Delivery Workflow",
      wf: [
        ["01", "0 – 12 HOURS", "DFM Review & Quote", "Send STEP/PDF (optional pre-signed NDA). Process engineer checks tolerances and returns itemized pricing."],
        ["02", "DAYS 5 – 10", "FAI Prototype", "Zero prototype MOQ. Full ballooned 2.5D CMM report and HD part video approved before batch start."],
        ["03", "DAYS 12 – 25", "Serial Production", "Dedicated CNC or 500T lines with 30-minute patrol inspection and raw-material lot traceability."],
        ["04", "GLOBAL DOCK", "VCI Pack & Export", "Blister-tray or VCI rust-proof packing shipped via DHL/FedEx, air, or sea freight from Shenzhen."],
      ],
      faq_kicker: "Buyer Reference", faq_h2: "Frequently Asked Questions",
      faqs: [
        ["What is your minimum order quantity?", "No MOQ for prototypes and first-article samples. Serial production on our 53 gang-tool lathes and 20 mill-turn centers scales from 100 to 100,000+ pieces."],
        ["What machining tolerances can you hold?", "±0.005 mm standard on our 4-axis mill-turn, gang-tool and turret lathes; ±0.02 mm on heavy/long-shaft lathes up to Ø500 × 1,500 mm; ±0.005 mm flatness on double-disc grinders."],
        ["Which material standards do you support?", "DIN, ISO, ASTM, and GOST steels, stainless (304, 316L, 17-4PH), alloy steel (42CrMo4, 20CrNiMo, ST52, C45), brass (CW614N/C3604), C95400 bronze, aluminum (6061, 7075), titanium, and POM/PTFE with EN 10204 3.1 certificates."],
        ["How are CAD drawings protected?", "We provide a pre-signed 1-page Mutual NDA prior to file transfer. Drawings remain strictly within our Huizhou engineering and QC personnel with zero unauthorized sub-contracting."],
        ["What is your typical lead time?", "Engineer quotes with DFM notes return within 12 hours. Prototypes ship in 7–12 business days; repeat production orders run 18–28 days depending on heat treatment or plating."],
        ["How do you handle shipping and payment?", "Worldwide DHL/FedEx express, air freight, or sea freight (EXW, FOB Shenzhen, CIF, DDP). Standard T/T wire transfer with flexible repeat-OEM terms."],
      ],
      rfq_kicker: "Direct Commercial Desk", rfq_h2: "Upload a Drawing for a 12-Hour Engineer Quote.",
      rfq_p: "Every RFQ is reviewed by a Huizhou process engineer with tolerance and DFM cost-reduction feedback. Free remake at our cost if any shipment misses drawing specification.",
      c_lead: "Export Desk Contact", c_email: "Direct RFQ Email", c_wa: "WhatsApp / Video Audit", c_loc: "Manufacturing Plant", c_loc_v: "Huizhou, Guangdong, China",
      doc1: "Factory Capability Deck", doc2: "Pre-Signed Mutual NDA", doc3: "Sample FAI / 2.5D CMM", doc4: "CNC DFM Cost Guide",
      f_h3: "Request a Quote & DFM Review", f_sub: "STEP, IGES, DWG, KOMPAS-3D, PDF or ZIP (up to 8 MB direct upload)", f_sla: "12h Reply",
      f_drop_b: "Select or drop CAD / PDF drawing", f_drop_s: "Optional if you only have dimensions or a PDF sketch",
      f_btn: "Submit RFQ for 12-Hour Quote", f_note: "Confidential CAD handling · Mutual NDA signed prior to transfer on request",
      ph: { name: "Full Name *", email: "Work Email *", comp: "Company", country: "Country", qty: "Quantity (e.g. 500 pcs)", msg: "Material grade, critical tolerances, finish, target lead time, or NDA request..." },
      ft_about: "IIK (IIKUNM Industrial Co., Ltd.) is the official international commercial division of Huizhou Midas Industrial Co., Ltd. — 17 years of precision CNC machining and 500T hydraulic deep drawing in Huizhou, China.",
      ft_h1: "Engineering Solutions", ft_h2: "Verticals & Tools", ft_h3: "Documentation", ft_legal: "Privacy Policy · GDPR & NDA Terms",
      f_proc_ph: "Process (Optional)",
      hero_live: "Huizhou Engineering Desk · 12h Quote SLA · Direct OEM Plant",
      hcad_tag: "INSTANT CAD DROP · ZERO LOGIN", hcad_b: "Drop STEP / IGES / PDF / DWG Drawing",
      hcad_s: "or click to attach file — pre-fills your 12h engineer quote",
      hcad_p1: "<span>01</span>Pre-Signed Mutual NDA Before Transfer",
      hcad_p2: "<span>02</span>Zero Prototype MOQ · 3–7 Day FAI Samples",
      hcad_p3: "<span>03</span>EN 10204 3.1 Certs + 2.5D CMM Report",
      hcad_nda: "Download Mutual NDA →", hcad_wa: "Live Video Audit →",
      qdc_badge: "NEW FLAGSHIP · 19-PC 316L FLUID & QDC FAMILY",
      qdc_k: "316L QDC · AI Liquid Cooling · Hydraulic Valves",
      qdc_h: "Zero-Weld 90° Elbows, 4-Port Poppet Stems & Cartridge Cages.",
      qdc_p: "Machined from solid 316L bar on our 20 four-axis mill-turn centers and 53 gang-tool lathes. Built for non-spill hydraulic quick-disconnects, server liquid-cooling manifolds (UQD), and high-pressure fluid OEMs.",
      qdc_s1_l: "Alloys", qdc_s2_l: "Accuracy", qdc_s3_l: "Integrity", qdc_s4_l: "Inspection",
      qdc_t1: "4-Port Poppet Stem", qdc_t2: "Monoblock 90° Elbow", qdc_t3: "Radial-Slotted Cage",
      qdc_cta1: "Quote 316L QDC Drawings →", qdc_cta2: "316L Engineering Spec Page",
      est_k: "Interactive Feasibility & Lead-Time Estimator", est_h: "Match Your Part to the Exact Huizhou Machine Line",
      est_badge: "LIVE ROUTING", est_l1: "Part Family / Process", est_l2: "Primary Material",
      est_l3: "Tightest Tolerance", est_l4: "Order Volume", est_r1: "Recommended Line",
      est_r2: "Typical Lead Time", est_r3: "Included QC Package", est_btn: "Pre-Fill RFQ With These Specs →",
      mob_cad: "Upload CAD (12h Quote)",
      stg_t1: "01 · 316L QDC", stg_t2: "02 · CNC Hall", stg_t3: "03 · 500T Press",
      pb1_h: "Solid-Bar Monoblock 90° Elbows & Poppets",
      pb1_p: "4-axis mill-turning from solid 316L bar eliminates brazed micro-pinholes and HAZ corrosion in AI server liquid cooling & 350-bar manifolds.",
      pb2_h: "Deep-Drawn + CNC Flanged Pump Housings",
      pb2_p: "In-house 500T hydraulic deep drawing followed by CNC flange facing & bore turning eliminates 75% billet chip waste at 1,000+ pcs/yr.",
      pb3_h: "Zero-Ovality 0.5 mm Liners & Ground Rings",
      pb3_p: "Full-wrap soft jaws on 53 gang-tool lathes plus 2 double-disc grinders prevent 3-jaw chuck distortion on canned-motor cans & bearing rings."
    },
    zh: {
      page_title: "IIK × 惠州迈达斯精密 | 精密CNC车铣加工与500T液压深拉源头工厂",
      brand_sub: "国际商务部 · 惠州实体工厂",
      nav_cap: "加工能力", nav_gal: "实拍样件", nav_spec: "公差与材料", nav_qc: "品控体系", nav_sol: "行业方案", nav_fac: "工厂架构",
      nav_deck: "设备能力手册", nav_quote: "获取报价",
      hero_kicker: "广东惠州 · 2009年建厂 · IIK 国际商务部",
      hero_h1: "精密数控车铣、四轴复合与 500T 液压深拉伸源头工厂",
      hero_lead: "惠州 17 年实厂直产：自有 <strong>100+ 台精密设备</strong>，覆盖最大 <strong>Ø500 × 1,500 mm</strong> 重型长轴与 <strong>±0.005 mm</strong> 精密件，配备 2.5D 影像仪全检，12 小时出工程师 DFM 报价。",
      hero_cta1: "上传图纸获取报价", hero_cta2: "下载 6 页工厂与设备手册 (PDF)",
      m1: "实体源头工厂", m2: "自有 CNC 与压机", m3: "常规稳定精度", m4: "工程师 DFM 核价", m5: "最大加工包络",
      fb_k: "全工序厂内闭环制造",
      fb_h: "从 500T 深拉毛坯到 ±0.005 mm 精加工成品，零外协周转。",
      fb_p: "彻底省去冲压厂、机加厂、磨床厂之间的多次转运与基准误差。惠州 4,000 m² 单一厂区内一站式完成深拉伸、数控车铣、滚丝、双端面精磨与 2.5D 影像仪终检。",
      fb_s1_l: "执行标准", fb_s2_l: "材质证明", fb_s3_l: "实厂规模", fb_s4_l: "出口口岸",
      fac_bar_l: "惠州市迈达斯有限公司 · 4,000 m² 现代化精密生产车间",
      fac_bar_r: "100+ 台自有设备 · 67 名员工 · 距深圳港 60 分钟车程",
      hero_cap_main: "惠州迈达斯实景 · 4,000 m² 现代化车间",
      hero_cap_meta: "67 名员工 · 距深圳港 60 分钟",
      hero_cap_1: "500T 液压深拉 + 厂内 CNC 二次精车", hero_cap_2: "四轴车铣复合液压滑阀 (±0.005 mm)",
      cap_kicker: "制造能力", cap_h2: "核心机加工与成型产线",
      cap_p: "集排刀数控车削、四轴动力刀塔车铣复合（可做简易五轴）、1.5m 长轴重车、500T 液压深拉、液压滚丝与双端面精磨于同一惠州厂区。",
      cap_all_sol: "查看全部 8 个细分行业方案页 →",
      caps: [
        ["01 · 20 台设备", "四轴动力刀塔车铣复合", "可加工简易五轴多面特征（液压滑阀、三爪离合器、扭矩毂、六角阀体），一次装夹完工。", "稳定精度", "±0.005 mm"],
        ["02 · 53 台设备", "大批量排刀数控车床", "25 台排刀车铣 + 28 台精密排刀机，高效交付 316L 喷嘴、销轴、衬套及零椭圆薄壁套。", "适用批量", "100 – 20 万件"],
        ["03 · 10 台设备", "重型与长轴精密车削", "500L 刀塔尾顶、双通道数控与 6150 重型平轨车，专攻液压油缸筒与矿山潜孔锤长套。", "最大范围", "Ø500 × 1,500 mm"],
        ["04 · 11 台设备", "500T 液压深拉与双面磨", "500T/250T 液压机、125T 冲床、4 台滚丝机与 2 台双端面磨床，深拉壳体+精车无缝衔接。", "平行度", "±0.005 mm"],
      ],
      park_h3: "厂内全量设备资产清单（100+ 台自有设备）",
      btn_deck: "6 页能力与设备手册 (PDF)", btn_nda: "1 页双向 NDA 模板 (PDF)",
      park_th: ["序号", "设备类别", "数量", "常规精度", "加工范围与典型配套零件"],
      park_rows: [
        ["01", "四轴动力刀塔车铣复合中心", "20", "±0.005 mm", "支持简易五轴分度 · 液压滑阀、三爪离合器、六角阀体、驱动毂"],
        ["02", "精密排刀车铣复合机", "25", "±0.005 mm", "高速棒料 Ø3–Ø42 mm · 开槽套筒、食饮灌装嘴、微孔流体件"],
        ["03", "高速精密排刀数控车床", "28", "±0.005 mm", "大批量连续量产 · 屏蔽泵薄壁缸套、细水雾黄铜喷嘴、精密销轴"],
        ["04", "精密刀塔数控车床", "5", "±0.005 mm", "盘类、法兰、轴承环、合金锻坯精车及内螺纹油缸端盖"],
        ["05", "500L 长导轨尾顶刀塔机", "4", "±0.02 mm", "680 mm – 1,500 mm 超长空心油缸筒、传动轴与液压活塞杆"],
        ["06", "精密双通道数控车床", "2", "±0.02 mm", "多台阶同步车削长轴、避震器缸筒与高效率阶梯杆"],
        ["07", "6150 重型平轨数控车床", "4", "±0.03 mm", "最大外径 Ø500 mm × 长度 1,500 mm · 矿山潜孔锤筒体与大法兰"],
        ["08", "500T / 250T 液压深拉伸压机", "2", "±0.02* mm", "重型泵钟罩、高压滤筒与锥壳拉伸 + 厂内 CNC 二次精车*"],
        ["09", "125T 气动冲压机床", "3", "±0.05 mm", "工业金属冲压支架、法兰杯壳与连续模精密环件"],
        ["10", "液压滚丝机", "4", "6g / 2A", "高疲劳强度冷滚压外螺纹，适配液压拉杆与矿山重载螺杆"],
        ["11", "双端面精密平面磨床", "2", "±0.005", "轴承环、推力垫圈与阀板双端面同步精磨，高平行度无烧伤"],
      ],
      gal_kicker: "车间实拍 · 37 项无修原图与视频", gal_h2: "真实成品实拍与量产视频",
      gal_p: "以下 17 张微距成品实拍（含全新 316L 不锈钢快插接头/整体 90° 弯头/多流道阀芯全系）与 20 段批量生产及出口木箱发货仓视频均摄自惠州迈达斯车间。点击任意卡片即可查看大图或播放视频。",
      gal_tabs: [["all", "全部 (37)"], ["hyd", "液压与长轴"], ["500t", "500T 深拉伸"], ["mill", "四轴车铣复合"], ["fluid", "316L 快插与黄铜阀嘴"], ["thin", "薄壁与轴承环"]],
      spec_kicker: "工程技术参数", spec_h2: "公差等级、表面处理、材料牌号与热处理",
      spec_p: "公英制加工窗口、Ra 表面粗糙度标准、DIN / ISO / ASTM / GOST 国际材料对照及热处理与质检随货文件清单。",
      btn_dfm: "8 页 DFM 降本白皮书 (PDF)",
      spec_tabs: [["tol", "公差与成本对照"], ["fin", "表面处理与 Ra"], ["mat", "常用材料 (DIN/ISO/GOST)"], ["ht", "热处理与随货文件"]],
      specs: {
        tol: {
          th: ["公差等级", "公制范围 (mm)", "英制对照 (in)", "匹配产线与成本说明"],
          rows: [
            ["ISO 2768-mK（通用级）", "±0.10 – 0.20 mm", "±0.004\" – 0.008\"", "基准 1.0× · 非配合面、外倒角及 500T 深拉毛坯外壳"],
            ["标准 CNC 车削级", "±0.025 – 0.05 mm", "±0.001\" – 0.002\"", "1.15× · 常规法兰、六角阀体、安装台阶与外壳"],
            ["迈达斯精密级（常规）", "±0.005 mm (H7/h7)", "±0.0002\"", "1.5× · 20 台四轴车铣 & 53 台排刀机 · 液压滑阀与轴承配合位"],
            ["重型长轴车削", "±0.02 mm（≤1.5 m）", "±0.0008\"", "10 台长轴/重型数控车 · 最大外径 Ø500 mm × 长度 1,500 mm"],
            ["双端面精密磨削", "±0.005 mm", "±0.0002\"", "厂内 2 台双端面磨床 · 轴承环/阀板双面平行度一次达标"],
          ]
        },
        fin: {
          th: ["表面处理 / 工艺", "粗糙度 / 膜厚", "适用材料", "典型应用场景"],
          rows: [
            ["精密车削原色", "Ra 1.6 – 3.2 μm", "钢/不锈钢/黄铜/铝", "高性价比功能面与非密封结构面"],
            ["精镗 / 镜面内孔", "Ra 0.4 – 0.8 μm", "316L、304、42CrMo4、黄铜", "O 型圈密封槽、液压滑阀、食饮灌装缸与屏蔽泵薄壁套"],
            ["钝化与电解抛光", "ASTM A967 · Ra ≤0.4", "304 / 316L / 17-4PH", "食品灌装阀嘴、船用海水防点蚀耐压件"],
            ["阳极氧化（II / III 级）", "10 – 50 μm", "6061-T6、7075-T6", "耐磨防腐外壳、水下耐压壳体与气动精密件"],
            ["镀硬铬 / 发黑 / 锌镍", "HRC 65+ · 5–25 μm", "42CrMo4、45#、ST52", "液压活塞杆、矿山潜孔锤耐磨套及重型农机紧固件"],
          ]
        },
        mat: {
          th: ["材料大类", "DIN / ISO / ASTM", "俄标 GOST 对照", "典型 OEM 零件"],
          rows: [
            ["不锈钢系列", "AISI 304 (1.4301) · 316L (1.4404) · 17-4PH", "12Х18Н10Т · 10Х17Н13М2Т", "食饮灌装嘴、船用耐蚀阀件、屏蔽泵零椭圆薄壁护套"],
            ["合金钢与碳钢", "42CrMo4 (4140) · 20CrNiMo · ST52 · C45", "40Х · 35ХМ · Сталь 45", "液压油缸筒、矿山潜孔锤筒体、三爪离合器、高强扭矩毂"],
            ["深拉伸钢板", "DC04 · DD11 · SPCC · SUS304", "08Ю · 08кп", "500T 液压深拉泵钟罩、高压滤筒及重型锥形外壳"],
            ["黄铜与铝青铜", "CW614N · C3604 · C95400", "ЛС59-1 · БрАЖ9-4", "六角多孔阀体、细水雾消防喷嘴、海工水密穿舱件"],
            ["铝合金、钛及塑胶", "6061-T6 · 7075-T6 · Ti-6Al-4V · POM · PTFE", "АД33 · В95 · ВТ6 · Ф-4", "ROV 水下耐压筒、轻量化阀块及耐磨密封件"],
          ]
        },
        ht: {
          th: ["热处理 / 随货文件", "受控指标", "检验手段", "交付说明"],
          rows: [
            ["渗碳淬火 / 感应淬火", "HRC 58–62 · 渗层 0.8–1.8 mm", "硬度计 + 热后精磨", "广东合规协作热处理厂全流程托管，热后厂内精车/磨"],
            ["调质处理（Q&T）", "HRC 28–38 强韧芯部", "洛氏硬度 / 超声探伤", "42CrMo4 / 34CrNiMo6 矿山钻具与重型液压轴标配"],
            ["原厂材质单", "EN 10204 3.1", "炉批号化学力学追溯", "DIN / ISO / ASTM / GOST 批次均可按需随货附带"],
            ["首件全检报告（FAI）", "气泡图全尺寸实测表", "2.5D 影像仪 + 气动量仪", "大货开机前免费提交确认"],
            ["出口防护包装", "VCI 防锈油 + 独立吸塑盘", "跨境防潮防磕标准", "距深圳港 60 分钟，支持 DHL/空运/海运木箱出口"],
          ]
        }
      },
      qc_kicker: "品质管控", qc_h2: "六道出厂检验流程与计量实验室",
      qc_p: "6 名专职品检员独立执行首件签字放行、每 30 分钟全尺寸巡检与异常整日隔离机制，防止不良品流出。",
      qc_lab_h3: "实验室自有检测仪器",
      qc_chips: ["2.5D 二次元影像仪", "光学投影仪", "定制气动量仪", "洛氏硬度计", "三丰粗糙度仪", "API/英美公制螺纹规"],
      btn_fai: "查看样板 FAI 与 2.5D CMM 报告模板 (PDF)",
      qc_steps: [
        ["01", "原材料入库检验", "每批棒材、管材与板料均核对牌号、尺寸与硬度，支持随货提供 EN 10204 3.1 材质证明。"],
        ["02", "工艺设定与首件签字（FAI）", "资深工艺师制定刀具与装夹方案，品检室完成首件全尺寸实测签字后方可开班量产。"],
        ["03", "开班首小时重点监控", "技术人员现场跟班 1 小时，关键配合尺寸执行 100% 逐件测量。"],
        ["04", "每 30 分钟全尺寸巡检", "巡检员每半小时复测全尺寸；一旦发现偏差，立即隔离当日全部工件并执行 100% 全检。"],
        ["05", "成品品检室最终审核", "高要求零件转入独立品检室，通过 2.5D 影像仪、气动量仪与粗糙度仪出具出厂实测单。"],
        ["06", "防锈防磕出口包装", "钢件采用 VCI 防锈油与气相防锈膜，黄铜与精密螺纹件采用独立吸塑托盘装出口免熏蒸木箱。"],
      ],
      sol_kicker: "细分行业工程页", sol_h2: "九大行业方案与成本测算工具",
      sol_p: "按欧美采购实际需求整理的独立技术页，包含工艺对比、材料选型、DFM 建议及 500T 深拉 vs 棒料车削在线计算器。",
      sol_hub_btn: "打开方案总目录 →",
      sols: [
        ["全新 · AI 液冷", "316L 快插与 UQD 弯头", "整体棒料无焊缝 90° 弯头、4 孔菌形阀芯与液冷快插。", "/solutions/316l-quick-disconnect-uqd-liquid-cooling/"],
        ["液压系统", "液压油缸筒与滑阀芯", "最大 Ø500×1,500 mm 空心缸筒与 ±0.005 mm 滑阀。", "/solutions/hydraulic-cylinder-barrels-machining/"],
        ["500T 液压机", "500T 深拉泵壳与滤筒", "厂内 500T 深拉伸加 CNC 二次精车法兰面。", "/solutions/500t-deep-drawn-pump-housings/"],
        ["四轴车铣复合", "复杂传动轴与三爪离合器", "一次装夹完工，覆盖简易五轴与高强扭矩毂。", "/solutions/4-axis-mill-turn-shafts-manifolds/"],
        ["矿山钻具", "潜孔锤缸套与重型合金件", "42CrMo4 耐磨外筒、活塞及 API 重型螺纹接头。", "/solutions/mining-dth-hammer-cnc-parts/"],
        ["食饮与船用", "316L 灌装嘴与船用阀体", "Ra 0.8 卫生级喷嘴、海水耐蚀件与六角黄铜阀。", "/solutions/316l-stainless-valves-food-marine/"],
        ["薄壁与磨削", "零椭圆薄壁缸套与轴承环", "0.5 mm 超薄壁精镗与双端面磨床平行度精磨。", "/solutions/thin-wall-sleeves-bearing-rings/"],
        ["交互计算器", "500T 深拉 vs 车削回本测算", "15 秒测算模具费回本数量与单件降本幅度。", "/solutions/500t-deep-drawing-vs-cnc-turning-cost/"],
        ["采购对比指南", "直供工厂 vs 在线代工平台", "价格加价、复购一致性与图纸保密机制客观对比。", "/solutions/china-direct-cnc-vs-online-brokers/"],
      ],
      sol_go: "查看技术页 →",
      fac_kicker: "组织与流程", fac_h2: "惠州迈达斯工厂与 IIK 国际商务部",
      fac_p: "厂部一体直营模式：惠州迈达斯专注 100+ 台设备生产与质检，IIK 国际商务部专责海外工程核价、NDA 签署与全球合规出口交付。",
      btn_audit: "预约 15 分钟 WhatsApp 实时视频验厂",
      corp: [
        { cls: "featured", k: "工厂直属国际商务部", h: "IIK（IIKUNM Industrial Co., Ltd.）", sub: "官方门户：www.iikunm.online · 负责人：Aaronz",
          li: ["12 小时内提供中/英/俄三语工程师 DFM 评审与出厂直供报价", "负责双向 NDA 签署、EN 10204 3.1 资料包及 PI / CI / PL 出口单证", "支持 EXW、FOB 深圳（距厂 60 分钟）、CIF 及 DDP 门到门交付", "支持随时连线 15 分钟 WhatsApp 实时车间与实验室视频验厂"] },
        { cls: "", k: "17 年实体制造基地（2009 年建厂）", h: "惠州市迈达斯有限公司", sub: "广东惠州 · 4,000 m² 厂区 · 67 名在职员工",
          li: ["100+ 台自有设备：20 台四轴车铣、53 台排刀机、10 台重型长轴车、500T/250T 液压机", "67 人稳定团队：4 名资深管理、4 名工艺技师、6 名专职品检、45 名熟练技工", "独立计量实验室：2.5D 影像仪、投影仪、定制气动量仪、硬度与粗糙度仪", "质量承诺：凡实测超出图纸公差范围，我厂承担全部成本免费重做"] }
      ],
      wf_title: "接单与交付标准流程",
      wf: [
        ["01", "0 – 12 小时", "DFM 评审与报价", "上传 STEP/PDF（可先签双向 NDA），工艺师核查公差并给出分项报价与降本建议。"],
        ["02", "第 5 – 10 天", "首件打样确认", "打样 0 起订量，完工附 2.5D 影像仪全尺寸报告与实拍视频，确认后再开大货。"],
        ["03", "第 12 – 25 天", "百台设备量产", "专机专线排产，每 30 分钟全尺寸巡检并保留原材料炉批追溯记录。"],
        ["04", "全球交付", "防锈包装出运", "吸塑托盘或 VCI 防锈出口箱装，深圳港/DHL/空海运直达欧美澳俄客户仓库。"],
      ],
      faq_kicker: "采购常见问题", faq_h2: "常见工程与合作问题",
      faqs: [
        ["最小起订量（MOQ）是多少？", "首件打样与样板验证 0 起订量。批量生产依托 53 台排刀机与 20 台车铣复合，从 100 件到 10 万件以上均可稳定承接。"],
        ["你们常规能稳定控制到什么公差？", "四轴车铣复合、排刀机与刀塔车常规稳定 ±0.005 mm；最大 Ø500 × 1,500 mm 重型长轴车削 ±0.02 mm；双端面精磨平行度 ±0.005 mm。"],
        ["支持哪些国家的材料牌号与材质证明？", "支持 DIN、ISO、ASTM 与俄标 GOST 全系不锈钢（304/316L/17-4PH）、合金钢（42CrMo4/20CrNiMo/ST52）、黄铜、铝青铜、铝合金及工程塑胶，可提供 EN 10204 3.1 材质单。"],
        ["发给你们的 3D 图纸如何保证不泄密？", "网站可直接下载已预签的 1 页双向 NDA，发图前即可生效。图纸仅限内部报价与工艺人员调阅，未经书面同意绝不外发转包。"],
        ["打样和大货交期分别是多久？", "12 小时内出报价与 DFM 评审；首件打样 7–12 个工作日；批量订单按表面/热处理要求一般为 18–28 天。"],
        ["如何发货及结算？", "支持 DHL/FedEx 国际快递、空运及深圳港海运（EXW / FOB / CIF / DDP）。支持多币种 T/T 结算，老客户长期框架单可谈账期。"],
      ],
      rfq_kicker: "工厂直连询价台", rfq_h2: "上传零件图纸，12 小时获取源头实价",
      rfq_p: "惠州资深工艺师亲自审图，同步提供公差优化与 DFM 降本建议。凡交付产品超出图纸公差，我厂免费重做。",
      c_lead: "国际商务负责人", c_email: "直连报价邮箱", c_wa: "WhatsApp / 视频验厂", c_loc: "实体工厂地址", c_loc_v: "中国广东省惠州市",
      doc1: "6 页工厂能力手册", doc2: "1 页预签双向 NDA", doc3: "样板 FAI / CMM 报告", doc4: "8 页 DFM 降本指南",
      f_h3: "提交询盘与图纸", f_sub: "支持 STEP、IGES、DWG、KOMPAS-3D、PDF、ZIP（最大 8 MB 直传）", f_sla: "12 小时回复",
      f_drop_b: "点击选择或拖入 CAD / PDF 图纸", f_drop_s: "暂无 3D 图也可直接传 PDF 草图或填写尺寸说明",
      f_btn: "提交图纸获取 12 小时正式报价", f_note: "图纸严格保密 · 可先签署 1 页双向 NDA 保密协议",
      ph: { name: "您的姓名 *", email: "工作邮箱 *", comp: "公司名称", country: "所在国家 / 城市", qty: "需求数量（如 500 件）", msg: "请补充材质牌号、关键公差、表面处理、目标交期或 NDA 需求..." },
      ft_about: "IIK（IIKUNM Industrial Co., Ltd.）为惠州市迈达斯有限公司直属国际商务部，17 年专注精密 CNC 车铣加工与 500T 液压深拉伸出口制造。",
      ft_h1: "核心工程方案", ft_h2: "细分行业与工具", ft_h3: "下载文档", ft_legal: "隐私声明 · GDPR 与 NDA 保密条款",
      f_proc_ph: "选择加工工艺（选填）",
      hero_live: "惠州工程核价台在线 · 12 小时出价 + DFM · 源头实厂直供",
      hcad_tag: "免注册极速传图 · 12 小时出价", hcad_b: "拖放或点击上传 STEP / IGES / PDF / DWG 图纸",
      hcad_s: "上传后自动带入下方 12 小时工程师核价单",
      hcad_p1: "<span>01</span>发图前可下载预签 1 页双向 NDA 保密协议",
      hcad_p2: "<span>02</span>打样 0 起订量 · 3–7 天极速 FAI 首件交付",
      hcad_p3: "<span>03</span>出厂随附 EN 10204 3.1 材质单 + 2.5D CMM 全检",
      hcad_nda: "下载双向 NDA →", hcad_wa: "15 分钟视频云验厂 →",
      qdc_badge: "全新旗舰实拍 · 316L 快插与插装阀 19 件全系",
      qdc_k: "316L 快插接头 · AI 液冷 UQD · 高压液压阀",
      qdc_h: "整体棒料无焊缝 90° 弯头、4 孔伞形菌阀芯与腰型孔阀笼。",
      qdc_p: "由厂内 20 台四轴车铣复合与 53 台排刀机整料一体加工，专供无泄漏液压快插接头（QDC）、AI 服务器液冷歧管（UQD）及欧美高端流体控制 OEM。",
      qdc_s1_l: "常用材料", qdc_s2_l: "精度与光洁度", qdc_s3_l: "结构可靠性", qdc_s4_l: "出货检测",
      qdc_t1: "4 孔伞形菌阀芯", qdc_t2: "整体 90° 无焊缝弯头", qdc_t3: "径向腰型孔阀笼",
      qdc_cta1: "上传 316L 快插/阀件图纸报价 →", qdc_cta2: "查看 316L 专属技术页",
      est_k: "交互式工艺匹配与交期评估器", est_h: "10 秒匹配您的零件对应的惠州产线与交期",
      est_badge: "实时工艺路由", est_l1: "零件类型 / 工艺", est_l2: "主要材质",
      est_l3: "最严公差要求", est_l4: "预计订单批量", est_r1: "推荐匹配产线",
      est_r2: "参考交付周期", est_r3: "随货标配质检包", est_btn: "一键带入下方询价单 →",
      mob_cad: "上传图纸 (12h 报价)",
      stg_t1: "01 · 316L 快插", stg_t2: "02 · 百台车间", stg_t3: "03 · 500T 深拉",
      pb1_h: "316L 整体棒料无焊缝 90° 弯头与菌形阀芯",
      pb1_p: "20 台四轴车铣整料一体成型，彻底消除焊接微漏孔与热影响区腐蚀，直供 AI 液冷 UQD 与 350 bar 液压歧管。",
      pb2_h: "500T 液压深拉伸 + 厂内 CNC 精车泵壳/滤壳",
      pb2_p: "厂内 500T 深拉近净成型加 CNC 精车法兰与止口，年采 1,000 件以上比纯棒料车削直省 75% 废屑与 40%–65% 单价。",
      pb3_h: "0.5 mm 零椭圆薄壁镜面缸套与双端面磨轴承环",
      pb3_p: "53 台排刀机配整圆软爪加 2 台双端面磨床，彻底杜绝三爪卡盘夹持变形，2.5D 影像仪非接触全检。"
    },
    ru: {
      page_title: "IIK × Huizhou Midas | Токарно-фрезерная ЧПУ и вытяжка 500Т",
      brand_sub: "Отдел экспорта · Завод в Хуэйчжоу",
      nav_cap: "Мощности", nav_gal: "Примеры деталей", nav_spec: "Допуски и ГОСТ", nav_qc: "Контроль ОТК", nav_sol: "Решения", nav_fac: "О заводе",
      nav_deck: "Каталог станков", nav_quote: "Запросить расчёт",
      hero_kicker: "Хуэйчжоу, Китай · Осн. 2009 · Отдел экспорта IIK",
      hero_h1: "Токарно-фрезерная ЧПУ-обработка и гидравлическая вытяжка 500Т.",
      hero_lead: "Напрямую с 17-летнего завода в Хуэйчжоу: <strong>100+ собственных станков</strong> для деталей до <strong>Ø500 × 1 500 мм</strong> с допуском <strong>±0,005 мм</strong>, контролем 2.5D КИМ и расчётом с DFM за 12 часов.",
      hero_cta1: "Загрузить чертёж", hero_cta2: "Скачать презентацию завода (PDF)",
      m1: "Прямой завод OEM", m2: "Собственных станков", m3: "Стандартный допуск", m4: "Расчёт и DFM", m5: "Макс. габарит",
      fb_k: "Полный цикл на одном заводе",
      fb_h: "От заготовки пресса 500Т до чистовой детали ±0,005 мм.",
      fb_p: "Без потерь на переброску между подрядчиками: глубокая вытяжка 500Т, ЧПУ-токарка, 4-осевое фрезерование, накатка резьбы, шлифование и контроль 2.5D КИМ под одной крышей в Хуэйчжоу.",
      fb_s1_l: "Стандарты", fb_s2_l: "Сертификаты", fb_s3_l: "Площадь", fb_s4_l: "Порт отгрузки",
      fac_bar_l: "HUIZHOU MIDAS INDUSTRIAL CO., LTD. · ЦЕХ 4 000 М²",
      fac_bar_r: "100+ СТАНКОВ · 67 СОТРУДНИКОВ · 60 МИН ДО ПОРТА ШЭНЬЧЖЭНЬ",
      hero_cap_main: "Цех Huizhou Midas · 4 000 м²",
      hero_cap_meta: "67 сотрудников · 60 мин до порта Шэньчжэнь",
      hero_cap_1: "Глубокая вытяжка 500Т + ЧПУ", hero_cap_2: "4-осевые золотники (±0,005 мм)",
      cap_kicker: "Производственная база", cap_h2: "Основные процессы и станочный парк",
      cap_p: "Токарные автоматы, 4-осевые токарно-фрезерные центры (простая 5-осевая индексация), длинные валы до 1,5 м, пресс 500Т и двухстороннее шлифование на одной площадке.",
      cap_all_sol: "Все 8 отраслевых страниц →",
      caps: [
        ["01 · 20 СТАНКОВ", "4-осевые токарно-фрезерные", "Сложные детали с лысками, радиальными отверстиями и 5-осевой индексацией за один установ.", "Допуск", "±0,005 мм"],
        ["02 · 53 СТАНКА", "Скоростные автоматы ЧПУ", "25 токарно-фрезерных и 28 токарных автоматов для серийных форсунок 316L, штифтов и втулок.", "Партии", "100 – 200 тыс. шт"],
        ["03 · 10 СТАНКОВ", "Длинные валы и тяжёлая токарка", "Токарные центры с задней бабкой и тяжёлые станки 6150 для гильз гидроцилиндров и буровых труб.", "Макс. габарит", "Ø500 × 1 500 мм"],
        ["04 · 11 СТАНКОВ", "Пресс 500Т и шлифование", "Гидравлические прессы 500Т/250Т, резьбонакатные и 2 двухсторонних шлифовальных станка.", "Параллельность", "±0,005 мм"],
      ],
      park_h3: "Полный реестр оборудования в цехе (100+ единиц)",
      btn_deck: "Презентация завода (PDF)", btn_nda: "Соглашение NDA (PDF)",
      park_th: ["№", "Категория оборудования", "Кол-во", "Допуск", "Диапазон и типовые детали"],
      park_rows: [
        ["01", "4-осевые токарно-фрезерные центры", "20", "±0,005 мм", "Простая 5-осевая обработка · Золотники, 3-кулачковые муфты, клапаны"],
        ["02", "Токарно-фрезерные автоматы", "25", "±0,005 мм", "Пруток Ø3–Ø42 мм · Разрезные втулки, пищевые форсунки, штуцеры"],
        ["03", "Прецизионные токарные автоматы", "28", "±0,005 мм", "Крупные серии · Тонкостенные гильзы, латунные форсунки, штифты"],
        ["04", "Револьверные токарные ЧПУ", "5", "±0,005 мм", "Фланцы, кольца подшипников, кованые корпуса, резьбовые крышки"],
        ["05", "Длинноходовые револьверные 500L", "4", "±0,02 мм", "Полые гильзы цилиндров и приводные валы длиной 680 – 1 500 мм"],
        ["06", "Двухканальные станки ЧПУ", "2", "±0,02 мм", "Ступенчатые штоки амортизаторов и высокопроизводительные валы"],
        ["07", "Тяжёлые токарные ЧПУ 6150", "4", "±0,03 мм", "Обработка до Ø500 мм × 1 500 мм · Буровые пневмоударники и фланцы"],
        ["08", "Гидропрессы 500Т и 250Т", "2", "±0,02* мм", "Глубокая вытяжка корпусов насосов и фильтров + чистовая ЧПУ*"],
        ["09", "Пневмопрессы 125Т", "3", "±0,05 мм", "Штампованные кронштейны, фланцевые стаканы и кольца"],
        ["10", "Гидравлические резьбонакатные", "4", "6g / 2A", "Упрочнённая накатная резьба для штоков и буровых шпилек"],
        ["11", "Двухсторонние плоскошлифовальные", "2", "±0,005", "Одновременное шлифование торцов колец подшипников и шайб"],
      ],
      gal_kicker: "Реальное производство · 37 фото и видео", gal_h2: "Готовые детали и видео серийного выпуска",
      gal_p: "17 макрофотографий (включая линейку быстроразъёмных муфт 316L, монолитных угольников 90° и клапанов) и 20 видео серийного выпуска и экспортного склада — снято напрямую в цехе Huizhou Midas.",
      gal_tabs: [["all", "Все (37)"], ["hyd", "Гидравлика и валы"], ["500t", "Вытяжка 500Т"], ["mill", "4-осевая ЧПУ"], ["fluid", "316L БРС и латунь"], ["thin", "Тонкостенные"]],
      spec_kicker: "Инженерный справочник", spec_h2: "Допуски, покрытия, аналоги ГОСТ и термообработка",
      spec_p: "Метрические и дюймовые классы точности, шероховатость Ra, соответствие марок ГОСТ/DIN/ISO/ASTM и комплект документации качества.",
      btn_dfm: "Гид DFM по снижению цены (PDF)",
      spec_tabs: [["tol", "Допуски и цена"], ["fin", "Покрытия и Ra"], ["mat", "Материалы (ГОСТ/DIN)"], ["ht", "Термообработка и ОТК"]],
      specs: {
        tol: {
          th: ["Класс точности", "Метрика (мм)", "Дюймы (in)", "Линия и влияние на цену"],
          rows: [
            ["ISO 2768-mK (общий)", "±0,10 – 0,20 мм", "±0.004\" – 0.008\"", "База 1,0× · Несопрягаемые стенки и вытяжка 500Т без расточки"],
            ["Стандартная ЧПУ токарка", "±0,025 – 0,05 мм", "±0.001\" – 0.002\"", "1,15× · Фланцы, шестигранные корпуса клапанов, буртики"],
            ["Прецизионный MIDAS", "±0,005 мм (H7/h7)", "±0.0002\"", "1,5× · 20 4-осевых центров и 53 автомата · Золотники и посадки"],
            ["Длинные валы / тяжёлая", "±0,02 мм (≤1,5 м)", "±0.0008\"", "10 тяжёлых/длинноходовых станков · До Ø500 × 1 500 мм"],
            ["Двухстороннее шлифование", "±0,005 мм", "±0.0002\"", "2 собственных станка · Параллельность торцов за один проход"],
          ]
        },
        fin: {
          th: ["Финиш / Покрытие", "Ra / Слой", "Материалы", "Назначение"],
          rows: [
            ["Чистовое точение", "Ra 1,6 – 3,2 мкм", "Стали, нерж., латунь, Al", "Базовая чистота конструкционных и монтажных поверхностей"],
            ["Зеркальная расточка", "Ra 0,4 – 0,8 мкм", "316L, 304, 42CrMo4, ЛС59-1", "Канавки O-ring, золотники, пищевые форсунки и гильзы насосов"],
            ["Пассивация / электрополир.", "ASTM A967 · Ra ≤0,4", "12Х18Н10Т / 316L / 17-4PH", "Пищевые дозаторы и морская коррозионная стойкость"],
            ["Анодирование (Type II/III)", "10 – 50 мкм", "АД33 (6061), В95 (7075)", "Износостойкость и антикоррозионная защита корпусов"],
            ["Твёрдый хром / оксид / Zn-Ni", "HRC 65+ · 5–25 мкм", "40Х, 42CrMo4, Ст45", "Штоки гидроцилиндров, буровые гильзы и сельхозузлы"],
          ]
        },
        mat: {
          th: ["Группа сплавов", "DIN / ISO / ASTM", "Аналоги ГОСТ", "Типовые детали"],
          rows: [
            ["Нержавеющие стали", "AISI 304 (1.4301) · 316L (1.4404) · 17-4PH", "12Х18Н10Т · 10Х17Н13М2Т", "Пищевые форсунки, морская гидравлика, тонкостенные стаканы"],
            ["Легированные и углерод.", "42CrMo4 (4140) · 20CrNiMo · ST52 · C45", "40Х · 35ХМ · Сталь 45", "Гильзы гидроцилиндров, пневмоударники, кулачковые муфты"],
            ["Лист для вытяжки", "DC04 · DD11 · SPCC · SUS304", "08Ю · 08кп", "Глубоковытянутые корпуса насосов 500Т и фильтродержатели"],
            ["Латунь и бронза", "CW614N · C3604 · C95400", "ЛС59-1 · БрАЖ9-4", "Шестигранные клапаны, форсунки тонкораспылённой воды"],
            ["Алюминий, титан, полим.", "6061-T6 · 7075-T6 · Ti-6Al-4V · POM · PTFE", "АД33 · В95 · ВТ6 · Ф-4", "Корпуса ROV, коллекторы и уплотнительные кольца"],
          ]
        },
        ht: {
          th: ["Операция / Документ", "Норма", "Контроль", "Условия"],
          rows: [
            ["Цементация / ТВЧ", "HRC 58–62 · 0,8–1,8 мм", "Роквелл + шлифовка", "Сертифицированные партнёры под нашим входным ОТК"],
            ["Улучшение (Q&T)", "HRC 28–38", "Твёрдость + УЗК", "Стандарт для силовых валов и буровых гильз 40Х / 42CrMo4"],
            ["Сертификат на металл", "EN 10204 3.1", "Прослеживаемость плавки", "Предоставляется по запросу для партий ГОСТ/DIN/ISO"],
            ["Протокол FAI", "Карта замеров CTQ", "2.5D КИМ + пневмокалибр", "Бесплатно перед согласованием серийного запуска"],
            ["Экспортная упаковка", "VCI антикор + блистеры", "Контроль влажности", "Авто/ЖД/авиа/море (EXW, FCA, FOB, DDP)"],
          ]
        }
      },
      qc_kicker: "Контроль качества", qc_h2: "6 этапов ОТК и метрологическая лаборатория",
      qc_p: "6 штатных контролёров ОТК обеспечивают приёмку первого образца (FAI), патрульный контроль каждые 30 минут и карантин партии при любом отклонении.",
      qc_lab_h3: "Приборы собственной лаборатории",
      qc_chips: ["2.5D оптический КИМ", "Оптический проектор", "Пневмокалибры", "Твердомер Роквелла", "Профилометр Mitutoyo Ra", "Резьбовые калибры"],
      btn_fai: "Образец протокола FAI и 2.5D КИМ (PDF)",
      qc_steps: [
        ["01", "Входной контроль металла", "Проверка диаметра, марки сплава и твёрдости каждой партии по сертификату EN 10204 3.1."],
        ["02", "Наладка и приёмка первого образца (FAI)", "Технологи настраивают инструмент; ОТК подписывает карту замеров первого образца до запуска серии."],
        ["03", "Контроль первого часа запуска", "Технолог контролирует первый час работы со 100% замером критических размеров."],
        ["04", "Патрульный контроль каждые 30 минут", "Полная проверка размеров раз в полчаса. При отклонении вся дневная партия переводится на 100% разбраковку."],
        ["05", "Финальная проверка в лаборатории ОТК", "Замеры на 2.5D КИМ, пневмокалибрах, профилометре и калибрах резьбы с выдачей протокола."],
        ["06", "Антикоррозийная и защитная упаковка", "Масло VCI, индивидуальные блистерные лотки для латуни и экспортные фанерные ящики."],
      ],
      sol_kicker: "Отраслевые страницы", sol_h2: "Технические решения и калькулятор",
      sol_p: "Подробные допуски, сравнение сплавов, советы DFM и интерактивный калькулятор окупаемости вытяжки 500Т против токарки из прутка.",
      sol_hub_btn: "Открыть каталог решений →",
      sols: [
        ["НОВИНКА · UQD", "БРС 316L и угольники 90°", "Цельные угольники без сварки, 4-портовые клапаны и ЦОД.", "/solutions/316l-quick-disconnect-uqd-liquid-cooling/"],
        ["ГИДРАВЛИКА", "Гильзы цилиндров и золотники", "Полые трубы до Ø500×1 500 мм и золотники ±0,005 мм.", "/solutions/hydraulic-cylinder-barrels-machining/"],
        ["ПРЕСС 500Т", "Вытяжка корпусов насосов", "Глубокая вытяжка 500Т + чистовая ЧПУ фланцев.", "/solutions/500t-deep-drawn-pump-housings/"],
        ["4-ОСЕВАЯ ЧПУ", "Сложные валы и муфты", "3-кулачковые муфты, ступицы и простая 5-осевая.", "/solutions/4-axis-mill-turn-shafts-manifolds/"],
        ["ГОРНАЯ ДОБЫЧА", "Детали пневмоударников DTH", "Гильзы 42CrMo4, поршни и тяжёлые резьбы API.", "/solutions/mining-dth-hammer-cnc-parts/"],
        ["ПИЩЁВКА И МОРЕ", "Клапаны 316L и форсунки", "Санитарные форсунки Ra 0,8 и морская арматура.", "/solutions/316l-stainless-valves-food-marine/"],
        ["ТОНКОСТЕННЫЕ", "Гильзы и кольца подшипников", "Стенка от 0,5 мм без овальности и 2-сторонняя шлифовка.", "/solutions/thin-wall-sleeves-bearing-rings/"],
        ["КАЛЬКУЛЯТОР", "Вытяжка 500Т vs Токарка ЧПУ", "Расчёт окупаемости штампа и экономии за 15 секунд.", "/solutions/500t-deep-drawing-vs-cnc-turning-cost/"],
        ["СРАВНЕНИЕ", "Прямой завод vs Брокеры", "Честный разбор наценок, повторяемости и NDA.", "/solutions/china-direct-cnc-vs-online-brokers/"],
      ],
      sol_go: "Подробнее →",
      fac_kicker: "Структура и цикл", fac_h2: "Завод Huizhou Midas и экспортный отдел IIK",
      fac_p: "Единая производственная группа: завод в Хуэйчжоу изготавливает и контролирует детали, а отдел IIK ведёт расчёты, NDA и международную логистику.",
      btn_audit: "Записаться на 15-мин видеоаудит цеха",
      corp: [
        { cls: "featured", k: "ЭКСПОРТНЫЙ ДЕПАРТАМЕНТ", h: "IIK (IIKUNM Industrial Co., Ltd.)", sub: "Портал: www.iikunm.online · Менеджер: Aaronz",
          li: ["Инженерный расчёт и DFM-анализ за 12 часов на английском, русском и китайском", "Подписание взаимного NDA, сертификаты EN 10204 3.1 и экспортные документы PI/CI/PL", "Гибкие поставки: EXW, FCA, FOB Шэньчжэнь, DDP (авто/ЖД/авиа/море)", "Онлайн видеоэкскурсия по цеху в WhatsApp за 15 минут"] },
        { cls: "", k: "ЗАВОД-ПРОИЗВОДИТЕЛЬ (ОСН. 2009)", h: "Huizhou Midas Industrial Co., Ltd.", sub: "Хуэйчжоу, Гуандун, Китай · 4 000 м² · 67 сотрудников",
          li: ["100+ собственных станков: 20 4-осевых, 53 автомата, 10 длинноходовых, прессы 500Т/250Т", "67 штатных специалистов: 4 технолога, 6 контролёров ОТК, 45 операторов ЧПУ", "Собственная лаборатория: 2.5D КИМ, проектор, пневмокалибры, твердомер и профилометр", "Бесплатный перевыпуск за наш счёт при любом выходе за пределы допуска"] }
      ],
      wf_title: "Этапы выполнения заказа",
      wf: [
        ["01", "0 – 12 ЧАСОВ", "DFM и расчёт", "Отправьте STEP/PDF/КОМПАС-3D (NDA до передачи). Технолог проверит допуски и пришлёт смету."],
        ["02", "ДНИ 5 – 10", "Первый образец FAI", "Прототипы без MOQ. Полный протокол 2.5D КИМ и видео детали перед запуском серии."],
        ["03", "ДНИ 12 – 25", "Серийный выпуск", "Запуск на выделенной линии с патрульным контролем каждые 30 минут."],
        ["04", "ДОСТАВКА", "VCI-упаковка и отгрузка", "Блистеры или антикор VCI, доставка DHL/авиа/ЖД/морем с полным пакетом документов."],
      ],
      faq_kicker: "Вопросы и ответы", faq_h2: "Частые вопросы инженеров и закупщиков",
      faqs: [
        ["Какой минимальный объём заказа (MOQ)?", "На прототипы и первые образцы MOQ нет. Серийное производство на 53 автоматах и 20 центрах масштабируется от 100 до 100 000+ штук."],
        ["Какие допуски вы стабильно выдерживаете?", "±0,005 мм стандартно на 4-осевых центрах и автоматах; ±0,02 мм на длинных валах до Ø500 × 1 500 мм; ±0,005 мм на двухсторонней шлифовке."],
        ["Работаете ли вы с марками сталей ГОСТ?", "Да. Подбираем сертифицированные аналоги ГОСТ/DIN/ISO/ASTM (12Х18Н10Т, 40Х, Сталь 45, ЛС59-1, АД33, ВТ6) с сертификатами EN 10204 3.1."],
        ["Как защищена конфиденциальность чертежей?", "Вы можете скачать предварительно подписанное 1-страничное NDA прямо с сайта. Файлы доступны только технологам и ОТК завода без передачи третьим лицам."],
        ["Какие стандартные сроки изготовления?", "Расчёт и DFM за 12 часов. Первые образцы 7–12 рабочих дней; серийные заказы 18–28 дней в зависимости от термообработки и покрытий."],
        ["Какие форматы чертежей и способы доставки доступны?", "Принимаем STEP, IGES, DWG, КОМПАС-3D (.m3d/.cdw) и PDF. Отгрузка авто, ЖД, авиа и морем (EXW, FCA, FOB, DDP)."],
      ],
      rfq_kicker: "Отдел расчёта и экспорта", rfq_h2: "Загрузите чертёж — расчёт и DFM за 12 часов.",
      rfq_p: "Каждый запрос проверяет ведущий технолог в Хуэйчжоу. Бесплатный перевыпуск при любом несоответствии чертежу.",
      c_lead: "Контакт отдела экспорта", c_email: "Почта для заявок", c_wa: "WhatsApp / Видеоаудит", c_loc: "Адрес завода", c_loc_v: "Хуэйчжоу, Гуандун, Китай",
      doc1: "Презентация завода (6 стр)", doc2: "Взаимное NDA (1 стр)", doc3: "Образец отчёта FAI / КИМ", doc4: "Гид DFM (8 стр)",
      f_h3: "Запросить расчёт и DFM", f_sub: "STEP, IGES, DWG, КОМПАС-3D, PDF или ZIP (до 8 МБ напрямую)", f_sla: "Ответ за 12 ч",
      f_drop_b: "Выберите или перетащите чертёж CAD / PDF", f_drop_s: "Можно отправить PDF-эскиз или описание размеров",
      f_btn: "Отправить запрос на расчёт", f_note: "Строгая конфиденциальность · Взаимное NDA по запросу",
      ph: { name: "Ваше имя *", email: "Рабочий email *", comp: "Компания", country: "Страна / город", qty: "Количество (напр. 500 шт)", msg: "Марка стали (ГОСТ/DIN), допуски, покрытие, сроки..." },
      ft_about: "IIK (IIKUNM Industrial Co., Ltd.) — официальный международный экспортный отдел завода Huizhou Midas Industrial Co., Ltd. (17 лет ЧПУ и вытяжки 500Т).",
      ft_h1: "Инженерные решения", ft_h2: "Отрасли и инструменты", ft_h3: "Документация", ft_legal: "Конфиденциальность · GDPR и NDA",
      f_proc_ph: "Процесс (необязательно)",
      hero_live: "Инженерный отдел в Хуэйчжоу · Расчёт за 12 ч · Прямой завод",
      hcad_tag: "БЫСТРАЯ ЗАГРУЗКА CAD · БЕЗ РЕГИСТРАЦИИ", hcad_b: "Перетащите STEP / IGES / PDF / КОМПАС-3D",
      hcad_s: "файл автоматически прикрепится к заявке на расчёт за 12 часов",
      hcad_p1: "<span>01</span>Предподписанное взаимное NDA до передачи файлов",
      hcad_p2: "<span>02</span>Без MOQ на образцы · FAI за 3–7 дней",
      hcad_p3: "<span>03</span>Сертификаты EN 10204 3.1 + протокол 2.5D КИМ",
      hcad_nda: "Скачать NDA →", hcad_wa: "Видеоаудит цеха →",
      qdc_badge: "ФЛАГМАН · 19 ДЕТАЛЕЙ БРС И КЛАПАНОВ 316L",
      qdc_k: "БРС из 316L · Жидкостное охлаждение · Гидроклапаны",
      qdc_h: "Монолитные угольники 90° без сварки, штоки с 4 окнами и гильзы.",
      qdc_p: "Цельная обработка из прутка 316L на 20 четырёхосевых центрах и 53 автоматах ЧПУ для герметичных быстроразъёмных муфт и клапанов высокого давления.",
      qdc_s1_l: "Сплавы", qdc_s2_l: "Точность", qdc_s3_l: "Конструкция", qdc_s4_l: "Контроль",
      qdc_t1: "Шток с 4 окнами", qdc_t2: "Угольник 90° без сварки", qdc_t3: "Гильза с пазами",
      qdc_cta1: "Рассчитать детали 316L →", qdc_cta2: "Техстраница 316L",
      est_k: "Подбор линии и сроков производства", est_h: "Подберите станочную линию под вашу деталь за 10 секунд",
      est_badge: "ПОДБОР ЛИНИИ", est_l1: "Тип детали / процесс", est_l2: "Материал",
      est_l3: "Жёсткий допуск", est_l4: "Объём партии", est_r1: "Рекомендуемая линия",
      est_r2: "Ориентировочный срок", est_r3: "Комплект ОТК", est_btn: "Подставить в заявку на расчёт →",
      mob_cad: "Загрузить CAD (12ч)",
      stg_t1: "01 · БРС 316L", stg_t2: "02 · Цех ЧПУ", stg_t3: "03 · Пресс 500Т",
      pb1_h: "Цельные угольники 90° 316L без сварки и клапаны",
      pb1_p: "4-осевая обработка из цельного прутка 316L исключает микроутечки пайки в контурах жидкостного охлаждения UQD и гидросистемах 350 бар.",
      pb2_h: "Глубокая вытяжка 500Т + ЧПУ корпусов насосов",
      pb2_p: "Вытяжка на прессе 500Т и финишная проточка фланцев на одном заводе снижают цену на 40%–65% при объёме от 1 000 шт./год.",
      pb3_h: "Тонкостенные гильзы 0,5 мм и шлифованные кольца",
      pb3_p: "Спецоснастка на 53 автоматах и 2 двухсторонних шлифстанка исключают овальность гильз герметичных насосов и колец."
    }
  };

  let curLang = "en";
  let galCat = "all";
  let specTab = "tol";

  function detectLang() {
    const q = new URLSearchParams(window.location.search).get("lang");
    if (q && I18N[q]) return q;
    const nav = (navigator.language || "en").toLowerCase();
    if (nav.startsWith("zh")) return "zh";
    if (nav.startsWith("ru")) return "ru";
    return "en";
  }

  function render() {
    const d = I18N[curLang] || I18N.en;
    document.documentElement.lang = curLang === "zh" ? "zh-CN" : curLang;
    document.title = d.page_title;

    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === curLang));
    document.querySelectorAll("[data-t]").forEach(el => {
      const k = el.dataset.t;
      if (d[k] !== undefined) el.innerHTML = d[k];
    });

    // Language-aware Capability Deck PDF links (ZH / EN / RU)
    const deckHref = curLang === "zh"
      ? "/assets/IIK-Midas-Factory-Capability-Deck-ZH.pdf"
      : curLang === "ru"
        ? "/assets/IIK-Midas-Factory-Capability-Deck-RU.pdf"
        : "/assets/IIK-Midas-Factory-Capability-Deck.pdf";
    document.querySelectorAll('a[href*="IIK-Midas-Factory-Capability-Deck"]').forEach(a => {
      a.setAttribute("href", deckHref);
    });

    // Placeholders
    const setPh = (id, v) => { const e = document.getElementById(id); if (e && v) e.placeholder = v; };
    setPh("fName", d.ph.name); setPh("fEmail", d.ph.email); setPh("fComp", d.ph.comp);
    setPh("fCountry", d.ph.country); setPh("fQty", d.ph.qty); setPh("fMsg", d.ph.msg);

    // Capabilities 4-pillar architectural hairline grid
    const cg = document.getElementById("capGrid");
    const capCounts = ["20", "53", "10", "11"];
    if (cg) cg.innerHTML = d.caps.map((c, idx) => `
      <article class="cap-item">
        <div>
          <span class="cap-num">${c[0]}</span>
          <span class="cap-big">${capCounts[idx] || ""}</span>
          <h3>${c[1]}</h3>
          <p>${c[2]}</p>
        </div>
        <div class="cap-stat"><span>${c[3]}</span><strong>${c[4]}</strong></div>
      </article>
    `).join("");

    // 11-Row Equipment Table
    const ph = document.getElementById("parkHead");
    const pb = document.getElementById("parkBody");
    if (ph) ph.innerHTML = `<tr>${d.park_th.map(h => `<th>${h}</th>`).join("")}</tr>`;
    if (pb) pb.innerHTML = d.park_rows.map(r => `
      <tr>
        <td class="mono">${r[0]}</td>
        <td><strong>${r[1]}</strong></td>
        <td class="val">${r[2]}</td>
        <td class="val">${r[3]}</td>
        <td>${r[4]}</td>
      </tr>
    `).join("");

    // Gallery tabs & cards
    const gt = document.getElementById("galTabs");
    if (gt) {
      gt.innerHTML = d.gal_tabs.map(([id, lbl]) =>
        `<button type="button" class="tab-btn${id === galCat ? " active" : ""}" data-gcat="${id}">${lbl}</button>`
      ).join("");
      gt.querySelectorAll("[data-gcat]").forEach(b => b.addEventListener("click", () => { galCat = b.dataset.gcat; render(); }));
    }
    const gg = document.getElementById("galGrid");
    if (gg) {
      const items = GALLERY.filter(x => galCat === "all" || x.cat === galCat);
      gg.innerHTML = items.map((item) => {
        const idx = GALLERY.indexOf(item);
        const [title, desc] = item[curLang] || item.en;
        const badge = item.type === "video" ? (curLang === "zh" ? "量产视频" : curLang === "ru" ? "ВИДЕО" : "VIDEO") : (curLang === "zh" ? "车间实拍" : curLang === "ru" ? "ФОТО" : "PHOTO");
        return `
          <article class="gal-card" data-gal-idx="${idx}" tabindex="0" role="button">
            <div class="gal-thumb">
              <img src="${item.img}" alt="${title}" loading="lazy" width="600" height="450">
              <span class="gal-pill">${badge}</span>
              ${item.type === "video" ? '<span class="gal-play" aria-hidden="true">▶</span>' : ''}
            </div>
            <div class="gal-body">
              <span class="gal-meta">${item.tag}</span>
              <h3>${title}</h3>
              <p>${desc}</p>
            </div>
          </article>
        `;
      }).join("");
      gg.querySelectorAll("[data-gal-idx]").forEach(card => {
        const open = () => openLightbox(+card.dataset.galIdx);
        card.addEventListener("click", open);
        card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      });
    }

    // Engineering Specifications Tabs & Table
    const st = document.getElementById("specTabs");
    if (st) {
      st.innerHTML = d.spec_tabs.map(([id, lbl]) =>
        `<button type="button" class="tab-btn${id === specTab ? " active" : ""}" data-stab="${id}">${lbl}</button>`
      ).join("");
      st.querySelectorAll("[data-stab]").forEach(b => b.addEventListener("click", () => { specTab = b.dataset.stab; render(); }));
    }
    const sp = d.specs[specTab] || d.specs.tol;
    const sh = document.getElementById("specHead");
    const sb = document.getElementById("specBody");
    if (sh) sh.innerHTML = `<tr>${sp.th.map(h => `<th>${h}</th>`).join("")}</tr>`;
    if (sb) sb.innerHTML = sp.rows.map(r => `
      <tr>
        <td><strong>${r[0]}</strong></td>
        <td class="val">${r[1]}</td>
        <td class="mono" style="font-size:12.5px">${r[2]}</td>
        <td>${r[3]}</td>
      </tr>
    `).join("");

    // QC Chips & Steps
    const qcC = document.getElementById("qcChips");
    if (qcC) qcC.innerHTML = d.qc_chips.map(x => `<span>${x}</span>`).join("");
    const qcS = document.getElementById("qcSteps");
    if (qcS) qcS.innerHTML = d.qc_steps.map(s => `
      <li><span class="qc-step-no">${s[0]}</span><div><h4>${s[1]}</h4><p>${s[2]}</p></div></li>
    `).join("");

    // Solutions Hub Grid
    const sg = document.getElementById("solGrid");
    if (sg) sg.innerHTML = d.sols.map(s => `
      <a class="sol-card" href="${s[3]}">
        <div>
          <small>${s[0]}</small>
          <h3>${s[1]}</h3>
          <p>${s[2]}</p>
        </div>
        <span class="sol-go">${d.sol_go}</span>
      </a>
    `).join("");

    // Corporate Grid & Workflow
    const crp = document.getElementById("corpGrid");
    if (crp) crp.innerHTML = d.corp.map(c => `
      <div class="corp-card ${c.cls}">
        <span class="kicker" style="margin-bottom:4px">${c.k}</span>
        <h3>${c.h}</h3>
        <span class="corp-sub">${c.sub}</span>
        <ul>${c.li.map(x => `<li>${x}</li>`).join("")}</ul>
      </div>
    `).join("");

    const wf = document.getElementById("wfGrid");
    if (wf) wf.innerHTML = d.wf.map(w => `
      <div class="wf-card">
        <div class="wf-head"><span class="wf-no">${w[0]}</span><span class="wf-time">${w[1]}</span></div>
        <h4>${w[2]}</h4>
        <p>${w[3]}</p>
      </div>
    `).join("");

    // FAQs
    const fg = document.getElementById("faqGrid");
    if (fg) fg.innerHTML = d.faqs.map((f, i) => `
      <details class="faq-item"${i === 0 ? " open" : ""}><summary>${f[0]}</summary><p>${f[1]}</p></details>
    `).join("");
  }

  /* ---------- LIGHTBOX & ACCESSIBLE DIALOG FOCUS MANAGEMENT ---------- */
  let lastTriggerEl = null;
  function openLightbox(idx) {
    const item = GALLERY[idx]; if (!item) return;
    lastTriggerEl = document.activeElement;
    const [title, desc] = item[curLang] || item.en;
    const m = document.getElementById("lightbox");
    const media = document.getElementById("lbMedia");
    const tagEl = document.getElementById("lbTag");
    if (!m || !media) return;
    if (tagEl) tagEl.textContent = item.tag;
    const tEl = document.getElementById("lbTitle");
    const dEl = document.getElementById("lbDesc");
    if (tEl) tEl.textContent = title;
    if (dEl) dEl.textContent = desc;
    if (item.type === "video" && item.vid) {
      media.innerHTML = `<video src="${item.vid}" poster="${item.img}" controls autoplay playsinline></video>`;
    } else {
      media.innerHTML = `<img src="${item.img}" alt="${title}">`;
    }
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    document.getElementById("lbClose")?.focus();
  }
  function closeLightbox() {
    const m = document.getElementById("lightbox");
    if (!m || !m.classList.contains("open")) return;
    m.classList.remove("open");
    m.setAttribute("aria-hidden", "true");
    const media = document.getElementById("lbMedia");
    if (media) media.innerHTML = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  /* ---------- INTERACTIVE FEASIBILITY & LEAD-TIME ESTIMATOR ---------- */
  const EST_LINES = {
    qdc: {
      en: ["20× 4-Axis Mill-Turn + 53 Gang Lathes", "3–7 d FAI / 12–18 d Serial", "EN 10204 3.1 + 100% Thread Gauge + 2.5D CMM"],
      zh: ["20 台 4 轴车铣复合 + 53 台高速排刀机", "3–7 天打样 / 12–18 天大货", "EN 10204 3.1 + 100% 螺纹通止规 + 2.5D 影像仪"],
      ru: ["20× 4-осевых + 53 автомата ЧПУ", "3–7 дн. образец / 12–18 дн. серия", "EN 10204 3.1 + калибры + 2.5D КИМ"],
      proc: "4-Axis CNC Mill-Turn",
    },
    mill: {
      en: ["20× 4-Axis Live-Tool Mill-Turn (Simple 5-Axis)", "4–7 d FAI / 14–20 d Serial", "2.5D CMM + Optical Profile Projector + EN 3.1"],
      zh: ["20 台 4 轴动力刀塔车铣复合（可做简易 5 轴）", "4–7 天打样 / 14–20 天大货", "2.5D 影像仪 + 光学投影仪 + EN 10204 3.1"],
      ru: ["20× 4-осевых токарно-фрезерных центров", "4–7 дн. образец / 14–20 дн. серия", "2.5D КИМ + проектор + EN 10204 3.1"],
      proc: "4-Axis CNC Mill-Turn",
    },
    hyd: {
      en: ["10× Long-Shaft & Heavy Lathes (Ø500×1,500mm)", "5–8 d FAI / 15–22 d Serial", "Runout / Concentricity Check + EPE Sleeve Pack"],
      zh: ["10 台超长轴/重型数控车床（Ø500×1,500mm）", "5–8 天打样 / 15–22 天大货", "同轴度/跳动全检 + 独立珍珠棉护套包装"],
      ru: ["10× тяжёлых длинномерных станков (Ø500×1,5 м)", "5–8 дн. образец / 15–22 дн. серия", "Контроль биения + защита EPE"],
      proc: "Long-Shaft Turning (up to Ø500×1.5m)",
    },
    "500t": {
      en: ["500T / 250T Hydraulic Press + In-House CNC", "15–22 d Tooling+FAI / 10–15 d Repeat", "Wall-Thickness + ±0.02mm Bore CMM + 100% Client Die"],
      zh: ["500T/250T 液压深拉伸机 + 厂内 CNC 精车", "15–22 天开模试样 / 10–15 天返单", "壁厚与 ±0.02mm 内孔 CMM 检测 + 模具 100% 归属客户"],
      ru: ["Пресс 500Т/250Т + собственная ЧПУ-доработка", "15–22 дн. штамп+FAI / 10–15 дн. повтор", "Контроль толщины + КИМ ±0,02 мм + штамп клиента"],
      proc: "500T Hydraulic Deep Drawing + CNC",
    },
    thin: {
      en: ["53 Gang Lathes (Full-Wrap Jaws) + 2 Double-Disc Grinders", "4–7 d FAI / 12–16 d Serial", "Custom Air Gauges + ±0.005mm Parallelism"],
      zh: ["53 台排刀机（整圆软爪）+ 2 台双端面磨床", "4–7 天打样 / 12–16 天大货", "专用气动量仪 + ±0.005mm 平行度全检"],
      ru: ["53 автомата + 2 двухсторонних шлифстанка", "4–7 дн. образец / 12–16 дн. серия", "Пневмокалибры + параллельность ±0,005 мм"],
      proc: "Double-Disc Surface Grinding",
    },
  };

  function updateEstimator() {
    const p = document.getElementById("estProc")?.value || "qdc";
    const tol = document.getElementById("estTol")?.value || "prec";
    const qty = document.getElementById("estQty")?.value || "pilot";
    const cfg = EST_LINES[p] || EST_LINES.qdc;
    const [line, lead, qc] = cfg[curLang] || cfg.en;
    const elL = document.getElementById("estLine");
    const elT = document.getElementById("estLead");
    const elQ = document.getElementById("estQc");
    if (elL) elL.textContent = line;
    if (elT) elT.textContent = lead + (tol === "tight" ? " (+2d QC)" : "");
    if (elQ) elQ.textContent = qc + (qty === "serial" ? " · 30m Patrol" : "");
  }

  /* ---------- INIT EVENTS ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    curLang = detectLang();
    render();
    updateEstimator();

    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        curLang = btn.dataset.lang;
        render();
        updateEstimator();
      });
    });

    // Hero 3-Tab Real Shop-Floor Visual Stage
    const stageImg = document.getElementById("heroStageImg");
    const stageCap = document.getElementById("heroStageCap");
    document.querySelectorAll(".stage-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".stage-tab").forEach(t => {
          const on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", on ? "true" : "false");
        });
        if (stageImg && tab.dataset.stageSrc) stageImg.src = tab.dataset.stageSrc;
        if (stageCap && tab.dataset.stageCap) stageCap.textContent = tab.dataset.stageCap;
      });
    });

    // Fixed Lightbox & Legal Modal IDs with Focus Restore
    document.getElementById("lbClose")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox")?.addEventListener("click", e => { if (e.target.id === "lightbox") closeLightbox(); });

    const lm = document.getElementById("legalModal");
    let legalTrigger = null;
    const closeLegal = () => {
      if (!lm || !lm.classList.contains("open")) return;
      lm.classList.remove("open");
      lm.setAttribute("aria-hidden", "true");
      if (legalTrigger && typeof legalTrigger.focus === "function") legalTrigger.focus();
    };
    document.getElementById("openLegal")?.addEventListener("click", e => {
      legalTrigger = e.currentTarget;
      lm?.classList.add("open");
      lm?.setAttribute("aria-hidden", "false");
      document.getElementById("legalClose")?.focus();
    });
    document.getElementById("legalClose")?.addEventListener("click", closeLegal);
    lm?.addEventListener("click", e => { if (e.target === lm) closeLegal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closeLightbox(); closeLegal(); } });

    // Featured 316L QDC Showcase -> Open Lightbox directly by image path
    document.querySelectorAll("[data-open-img]").forEach(el => {
      const openByImg = () => {
        const targetImg = el.getAttribute("data-open-img");
        const idx = GALLERY.findIndex(g => g.img === targetImg);
        if (idx >= 0) openLightbox(idx);
      };
      el.addEventListener("click", openByImg);
      el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openByImg(); } });
    });

    // Estimator live updates & 1-click RFQ pre-fill
    ["estProc", "estMat", "estTol", "estQty"].forEach(id => {
      document.getElementById(id)?.addEventListener("change", updateEstimator);
    });
    document.getElementById("estApply")?.addEventListener("click", () => {
      const pKey = document.getElementById("estProc")?.value || "qdc";
      const matSel = document.getElementById("estMat");
      const tolSel = document.getElementById("estTol");
      const qtySel = document.getElementById("estQty");
      const fProc = document.getElementById("fProc");
      const fQty = document.getElementById("fQty");
      const fMsg = document.getElementById("fMsg");
      if (fProc && EST_LINES[pKey]) fProc.value = EST_LINES[pKey].proc;
      if (fQty && qtySel) fQty.value = qtySel.options[qtySel.selectedIndex].text;
      if (fMsg && matSel && tolSel) {
        fMsg.value = `Estimator Pre-Fill:\n- Material: ${matSel.options[matSel.selectedIndex].text}\n- Tolerance: ${tolSel.options[tolSel.selectedIndex].text}\n- Line: ${document.getElementById("estLine")?.textContent || ""}\n`;
      }
      document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => document.getElementById("fName")?.focus(), 550);
    });

    // File dropzone indicator (Hero CAD Drop + Main RFQ Dropzone)
    const fileInp = document.getElementById("rfqFile");
    const fileOut = document.getElementById("fileLabel");
    const showFiles = (flist) => {
      if (!fileOut) return;
      if (!flist || !flist.length) { fileOut.textContent = ""; return; }
      fileOut.textContent = Array.from(flist).map(f => `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`).join(" · ");
    };
    fileInp?.addEventListener("change", () => showFiles(fileInp.files));

    const bindDrop = (zoneId, inputEl, jumpToQuote) => {
      const zone = document.getElementById(zoneId);
      if (!zone) return;
      ["dragenter", "dragover"].forEach(ev => zone.addEventListener(ev, e => { e.preventDefault(); zone.classList.add("drag"); }));
      ["dragleave", "drop"].forEach(ev => zone.addEventListener(ev, e => { e.preventDefault(); zone.classList.remove("drag"); }));
      zone.addEventListener("drop", e => {
        const files = e.dataTransfer?.files;
        if (files && files.length && fileInp) {
          const dt = new DataTransfer();
          Array.from(files).forEach(f => dt.items.add(f));
          fileInp.files = dt.files;
          showFiles(fileInp.files);
          if (window.iikTrack) window.iikTrack("ev_cad_drop");
          if (jumpToQuote) {
            document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
            setTimeout(() => document.getElementById("fName")?.focus(), 550);
          }
        }
      });
      if (inputEl && inputEl !== fileInp) {
        inputEl.addEventListener("change", () => {
          if (inputEl.files?.length && fileInp) {
            const dt = new DataTransfer();
            Array.from(inputEl.files).forEach(f => dt.items.add(f));
            fileInp.files = dt.files;
            showFiles(fileInp.files);
            document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
            setTimeout(() => document.getElementById("fName")?.focus(), 550);
          }
        });
      }
    };
    bindDrop("dropzone", fileInp, false);
    bindDrop("heroDrop", document.getElementById("heroFile"), true);

    // Live FormSubmit Binary CAD RFQ submission (Fixed #rfqForm binding + QC options)
    const form = document.getElementById("rfqForm");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = document.getElementById("rfqStatus");
      const btn = document.getElementById("rfqSubmit");
      const name = (document.getElementById("fName")?.value || "").trim();
      const email = (document.getElementById("fEmail")?.value || "").trim();
      if (!name || !email || !email.includes("@")) {
        status.className = "form-status err";
        status.textContent = curLang === "zh" ? "请填写您的姓名和有效的工作邮箱。" : "Please enter your name and valid work email.";
        return;
      }

      const files = fileInp?.files ? Array.from(fileInp.files) : [];
      const totalBytes = files.reduce((s, f) => s + f.size, 0);
      const hasAttach = files.length > 0 && totalBytes <= MAX_BYTES;
      const qcChecked = Array.from(form.querySelectorAll('input[name="qc_opt"]:checked')).map(c => c.value);

      btn.disabled = true;
      btn.textContent = curLang === "zh" ? (hasAttach ? "正在上传图纸并提交..." : "正在提交询盘...") : (hasAttach ? "Uploading CAD & sending..." : "Sending RFQ...");
      status.textContent = "";

      const fd = new FormData();
      fd.append("_subject", `[IIK × Midas RFQ] ${name} (${email})`);
      fd.append("_template", "table");
      fd.append("_captcha", "false");
      fd.append("_replyto", email);
      fd.append("source_url", window.location.href);
      fd.append("lang", curLang);
      if (qcChecked.length) fd.append("qc_requirements", qcChecked.join(", "));
      new FormData(form).forEach((v, k) => { if (k !== "drawing" && k !== "qc_opt") fd.append(k, v); });
      if (hasAttach) {
        files.forEach(f => fd.append("attachment", f, f.name));
      } else if (files.length > 0) {
        fd.append("attachment_note", "Files exceed 8MB: " + files.map(f => f.name).join(", "));
      }

      try {
        const res = await fetch(hasAttach ? STD_URL : AJAX_URL, {
          method: "POST",
          headers: hasAttach ? undefined : { Accept: "application/json" },
          body: fd
        });
        if (!res.ok) throw new Error("HTTP " + res.status);
        if (window.iikTrack) window.iikTrack("ev_rfq_ok");
        const comp = (document.getElementById("fComp")?.value || "").trim();
        const proc = (document.getElementById("fProc")?.value || "").trim();
        const qty = (document.getElementById("fQty")?.value || "").trim();
        const waMsg = encodeURIComponent(`Hi Aaronz, I just submitted an RFQ on iikunm.online (${name}${comp ? " / " + comp : ""}${proc ? " · " + proc : ""}${qty ? " · " + qty : ""}). Looking forward to your 12h DFM quote.`);
        status.className = "form-status ok";
        status.innerHTML = (curLang === "zh"
          ? "已收到您的图纸与询盘，惠州工艺师将在 12 小时内回复报价与 DFM 建议。"
          : "RFQ received by Aaronz (IIK × Midas). Expect your engineer DFM review &amp; quote within 12 hours.")
          + `<br><a class="rfq-wa-fast" href="https://wa.me/8613760460848?text=${waMsg}" target="_blank" rel="noopener">${curLang === "zh" ? "加急？点此直连 Aaronz WhatsApp (+86 137 6046 0848) →" : "Urgent project? Fast-track on WhatsApp (+86 137 6046 0848) →"}</a>`;
        form.reset();
        if (fileOut) fileOut.textContent = "";
      } catch (err) {
        try {
          const fb = new FormData();
          fd.forEach((v, k) => { if (k !== "attachment") fb.append(k, v); });
          const res2 = await fetch(AJAX_URL, { method: "POST", headers: { Accept: "application/json" }, body: fb });
          if (!res2.ok) throw new Error("Fallback failed");
          status.className = "form-status ok";
          status.textContent = curLang === "zh"
            ? "询盘信息已送达！如附件较大，请同步发送至 ayuzhuo8@iikunm.online。"
            : "RFQ details sent! For large CAD files, please also email ayuzhuo8@iikunm.online.";
        } catch (err2) {
          status.className = "form-status err";
          status.textContent = curLang === "zh"
            ? "提交失败，请直接发送图纸至 ayuzhuo8@iikunm.online 或 WhatsApp +86 137 6046 0848。"
            : "Submission error. Please email your drawing directly to ayuzhuo8@iikunm.online or WhatsApp +86 137 6046 0848.";
        }
      } finally {
        btn.disabled = false;
        btn.textContent = (I18N[curLang] || I18N.en).f_btn;
      }
    });
  });
})();

import type { Locale } from "@/i18n/config";

export interface LocalizedText {
  tr: string;
  en: string;
}

export interface ColorOption {
  id: string;
  hex: string;
  name: LocalizedText;
}

export interface Category {
  slug: string;
  code: string;
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface Product {
  sku: string;
  slug: string;
  categorySlug: string;
  featuredTabOrder?: number;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  material: LocalizedText;
  applications: LocalizedText;
  packaging: LocalizedText;
  images: string[];
  colors: ColorOption[];
  specs: {
    widthCm: number;
    depthCm: number;
    heightCm: number;
    seatHeightCm?: number;
    dimensionsLabel: string;
    weightKg: string;
    stackQty: string;
    container20Dc: string;
    container40Hc: string;
    truckCapacity: string;
    cbm: string;
    cadProfile: "armchair" | "armless" | "table-square" | "table-rect" | "rattan" | "lounger";
  };
}

export const COLORS: Record<string, ColorOption> = {
  anthracite: {
    id: "anthracite",
    hex: "#28292B",
    name: { tr: "Mat Antrasit", en: "Matte Anthracite" },
  },
  sandBeige: {
    id: "sand-beige",
    hex: "#C8BCA6",
    name: { tr: "Kum Beji", en: "Sand Beige" },
  },
  warmWhite: {
    id: "warm-white",
    hex: "#F1EEE7",
    name: { tr: "Kırık Beyaz", en: "Warm White" },
  },
  oliveGreen: {
    id: "olive-green",
    hex: "#5B6451",
    name: { tr: "Akdeniz Zeytin", en: "Mediterranean Olive" },
  },
  earthTaupe: {
    id: "earth-taupe",
    hex: "#8A7660",
    name: { tr: "Toprak Vizon", en: "Earth Taupe" },
  },
  ochreTeak: {
    id: "ochre-teak",
    hex: "#B5893A",
    name: { tr: "Tik Okr", en: "Teak Ochre" },
  },
};

export const CATEGORIES: Category[] = [
  {
    slug: "chairs",
    code: "01",
    name: {
      tr: "Sandalyeler ve Koltuklar",
      en: "Chairs & Armchairs",
    },
    shortDescription: {
      tr: "Cam elyaf takviyeli, yüksek istiflenebilir monoblok dış mekan koltuk ve sandalyeleri.",
      en: "Fiberglass-reinforced, high-stacking monoblock outdoor armchairs and café seating.",
    },
    description: {
      tr: "Otel, restoran, kafe ve konut terasları için UV-8 katkılı %100 orijinal polipropilen ve cam elyaf takviyesiyle üretilen, ergonomik sırt açısına ve yüksek konteyner istif verimliliğine sahip sandalye koleksiyonu.",
      en: "Engineered with UV-8 stabilized virgin polypropylene and glass-fiber reinforcement for hotels, cafés, and contemporary terraces, combining ergonomic lumbar geometry with high-density export stacking.",
    },
    image: "/images/categories/chairs.webp",
  },
  {
    slug: "rattan-sets",
    code: "02",
    name: {
      tr: "Rattan Oturma Grupları",
      en: "Rattan Lounge Sets",
    },
    shortDescription: {
      tr: "Dış mekan hava koşullarına dayanıklı, modüler bahçe ve teras lounge takımları.",
      en: "All-weather woven-texture polypropylene lounge ensembles for gardens and hospitality patios.",
    },
    description: {
      tr: "Doğal rattan dokusunu enjeksiyon kalıp hassasiyetiyle birleştiren, sökülebilir demonte (KD) ihracat kutulama yapısına ve su itici dış mekan minder opsiyonlarına sahip oturma grupları.",
      en: "Combining organic rattan weave aesthetics with precision injection molding, flat-pack export carton engineering, and water-repellent outdoor cushion comfort.",
    },
    image: "/images/categories/rattan-sets.webp",
  },
  {
    slug: "tables",
    code: "03",
    name: {
      tr: "Masalar",
      en: "Tables",
    },
    shortDescription: {
      tr: "Kare bistro ve dikdörtgen bahçe yemek masalarında yüksek burulma direnci.",
      en: "Square bistro and rectangular outdoor dining tables engineered for torsional stability.",
    },
    description: {
      tr: " Yoğun ticari kullanıma uygun ayarlanabilir zemin pabuçları, güçlendirilmiş alt karkas geometrisi ve kolay depolama sağlayan istiflenebilir veya demonte masa çözümleri.",
      en: "Contract-grade tables featuring reinforced under-frame ribs, leveling floor glides for uneven stone terraces, and space-saving stackable or knock-down logistics.",
    },
    image: "/images/categories/tables.webp",
  },
  {
    slug: "dining-sets",
    code: "04",
    name: {
      tr: "Masa ve Sandalye Takımları",
      en: "Table & Chair Dining Sets",
    },
    shortDescription: {
      tr: "4 ve 6 kişilik tam uyumlu teras, bahçe ve gastronomi yemek grupları.",
      en: "Coordinated 4-seater and 6-seater outdoor dining configurations for terraces and cafés.",
    },
    description: {
      tr: "Renk tonu, oturum yüksekliği ve malzeme dokusu birbiriyle tam eşleşen, perakende zincirleri ve otel/restoran projeleri için palet bazlı sevkiyata hazır dış mekan yemek takımları.",
      en: "Color-matched, ergonomically paired table and armchair sets configured for streamlined palletized distribution to retail chains and hospitality projects.",
    },
    image: "/images/categories/dining-sets.webp",
  },
  {
    slug: "sun-loungers",
    code: "05",
    name: {
      tr: "Şezlonglar",
      en: "Sun Loungers",
    },
    shortDescription: {
      tr: "Havuz başı, plaj ve resort projeleri için kademeli sırt ayarlı istiflenebilir şezlonglar.",
      en: "Multi-position ergonomic poolside and beach sun loungers with recessed transport wheels.",
    },
    description: {
      tr: "Klor, tuzlu su, güneş kremi ve yoğun UV ışınımına karşı yüksek direnç gösteren, hava sirkülasyonlu ızgara sırt yapısına ve gizli tekerlek sistemine sahip profesyonel şezlong serisi.",
      en: "Resistant to chlorine, salt spray, sun oils, and intense solar radiation, featuring breathable slatted backrests, 5-position recline locks, and concealed rear wheels.",
    },
    image: "/images/categories/sun-loungers.webp",
  },
  {
    slug: "event-chairs",
    code: "06",
    name: {
      tr: "Düğün ve Organizasyon Sandalyeleri",
      en: "Event & Banquet Chairs",
    },
    shortDescription: {
      tr: "Davet, kır düğünü ve banket alanları için hafif, yüksek mukavemetli istif çözümleri.",
      en: "High-density resin banquet and outdoor reception seating built for rapid venue turnover.",
    },
    description: {
      tr: "Hızlı kurulum ve toplama gerektiren açık hava davetleri, otel banketleri ve organizasyon firmaları için darbelere dayanıklı, leke tutmayan monoblok organizasyon koltuk ve sandalyeleri.",
      en: "Designed for event rental fleets and outdoor reception venues requiring clean architectural silhouettes, impact resistance, and effortless high-stack transport.",
    },
    image: "/images/categories/banquet-chairs.webp",
  },
];

export const PRODUCTS: Product[] = [
  {
    sku: "ACL-C101",
    slug: "acelya-louvre-armchair",
    categorySlug: "chairs",
    featuredTabOrder: 1,
    name: {
      tr: "Açelya Louvre Koltuk",
      en: "Açelya Louvre Armchair",
    },
    subtitle: {
      tr: "Cam Elyaf Takviyeli Dikey Izgaralı Monoblok Dış Mekan Koltuğu",
      en: "Fiberglass-Reinforced Vertical-Slatted Monoblock Outdoor Armchair",
    },
    description: {
      tr: "Açelya Outdoor tasarım kimliğinin imza modeli olan Louvre Koltuk, dikey ızgaralı sırt ve oturum formuyla sıcak iklimlerde doğal hava sirkülasyonu sağlar. Cam elyaf katkılı UV-8 polipropilen gövdesi, hem sahil otellerinde hem de yoğun şehir içi gastronomi mekanlarında uzun yıllar formunu ve mat yüzey dokusunu korur.",
      en: "The signature silhouette of Açelya Outdoor, the Louvre Armchair pairs continuous vertical slats for warm-climate airflow with sculpted wrap-around armrests. Molded in glass-fiber reinforced UV-8 polypropylene, it delivers lasting structural rigidity and a refined matte finish across coastal resorts and urban cafés.",
    },
    material: {
      tr: "%100 Orijinal Polipropilen + Cam Elyaf Takviyesi + UV-8 Stabilizatör",
      en: "100% Virgin Polypropylene + Glass-Fiber Reinforcement + UV-8 Stabilizer",
    },
    applications: {
      tr: "Otel Terasları, Restoran & Kafeler, Konut Bahçeleri, Havuz Kenarı",
      en: "Resort Terraces, Fine Casual Dining, Residential Patios, Poolside",
    },
    packaging: {
      tr: "24'lü streç film & darbe koruyucu köşe kartonlu ihracat paleti",
      en: "24-unit nested export pallet stacks with protective edge board & shrink wrap",
    },
    images: [
      "/images/categories/chairs.webp",
      "/images/products/armchair-anthracite.webp",
      "/images/hero/hero-terrace.webp",
    ],
    colors: [
      COLORS.sandBeige,
      COLORS.anthracite,
      COLORS.oliveGreen,
      COLORS.warmWhite,
      COLORS.earthTaupe,
    ],
    specs: {
      widthCm: 58,
      depthCm: 57,
      heightCm: 82,
      seatHeightCm: 45,
      dimensionsLabel: "58 × 57 × 82 cm",
      weightKg: "4.20 kg",
      stackQty: "24",
      container20Dc: "560",
      container40Hc: "1,280",
      truckCapacity: "1,480",
      cbm: "0.054 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-C102",
    slug: "zeugma-contract-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Zeugma Monoblok Koltuk",
      en: "Zeugma Contract Armchair",
    },
    subtitle: {
      tr: "Geniş Oturumlu Ticari Proje ve Restoran Dış Mekan Koltuğu",
      en: "Wide-Stance Commercial Hospitality Outdoor Armchair",
    },
    description: {
      tr: "Uzun süreli yemek ve dinlenme oturumları için genişletilmiş kolçak açıklığına sahip Zeugma Monoblok Koltuk, tek parça enjeksiyon kalıp teknolojisi sayesinde vida veya bağlantı elemanı gerektirmeden maksimum yük dayanımı sunar.",
      en: "Engineered with a generous seat pan and gently flared armrests for extended dining comfort, the Zeugma Contract Armchair utilizes single-cavity high-tonnage injection molding to eliminate joints, rust points, and maintenance.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli UV-8 Polipropilen, Kaymaz TPE Ayak Tapaları",
      en: "Fiberglass-Reinforced UV-8 Polypropylene with Non-Slip TPE Foot Caps",
    },
    applications: {
      tr: "Gastronomi İşletmeleri, Kulüp & Sosyal Tesisler, Açık Hava Lobileri",
      en: "Hospitality Dining, Beach Clubs, Commercial Courtyards",
    },
    packaging: {
      tr: "22'li koruyucu polietilen kılıflı paletli istif",
      en: "22-unit palletized stack with protective polyethylene dust sleeves",
    },
    images: [
      "/images/products/armchair-anthracite.webp",
      "/images/categories/chairs.webp",
    ],
    colors: [
      COLORS.anthracite,
      COLORS.sandBeige,
      COLORS.warmWhite,
      COLORS.oliveGreen,
    ],
    specs: {
      widthCm: 59,
      depthCm: 56,
      heightCm: 81,
      seatHeightCm: 45,
      dimensionsLabel: "59 × 56 × 81 cm",
      weightKg: "4.35 kg",
      stackQty: "22",
      container20Dc: "530",
      container40Hc: "1,220",
      truckCapacity: "1,420",
      cbm: "0.056 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-C103",
    slug: "olympos-bistro-chair",
    categorySlug: "chairs",
    name: {
      tr: "Olympos Kafe Sandalyesi",
      en: "Olympos Bistro Side Chair",
    },
    subtitle: {
      tr: "Kolçaksız Kompakt İstiflenebilir Bistro ve Teras Sandalyesi",
      en: "Compact Armless Perforated Stackable Café Chair",
    },
    description: {
      tr: "Dar teras alanlarında masa etrafında maksimum yerleşim esnekliği sağlayan kolçaksız Olympos Kafe Sandalyesi, perfore sırt dokusu ile hem görsel hafiflik hem de rüzgar geçirgenliği kazandırır.",
      en: "Designed for high-turnover bistro terraces where compact table clearance matters, the armless Olympos Side Chair features a finely perforated breathable backrest that reduces wind load and speeds rain drainage.",
    },
    material: {
      tr: "UV-8 Stabilize Cam Elyaf Katkılı Polipropilen",
      en: "UV-8 Stabilized Glass-Fiber Polypropylene Compound",
    },
    applications: {
      tr: "Kafeler, Bistro Terasları, Balkonlar, Eğitim & Kampüs Alanları",
      en: "Street Cafés, Bistro Patios, Urban Balconies, Campus Terraces",
    },
    packaging: {
      tr: "28'li yüksek yoğunluklu konteyner istifi",
      en: "28-unit high-density container stack with inter-seat foam sheets",
    },
    images: [
      "/images/products/cafe-chair-olive.webp",
      "/images/categories/chairs.webp",
    ],
    colors: [
      COLORS.oliveGreen,
      COLORS.anthracite,
      COLORS.sandBeige,
      COLORS.warmWhite,
      COLORS.ochreTeak,
    ],
    specs: {
      widthCm: 49,
      depthCm: 53,
      heightCm: 81,
      seatHeightCm: 45,
      dimensionsLabel: "49 × 53 × 81 cm",
      weightKg: "3.65 kg",
      stackQty: "28",
      container20Dc: "690",
      container40Hc: "1,560",
      truckCapacity: "1,800",
      cbm: "0.044 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-R201",
    slug: "belkis-rattan-lounge-set",
    categorySlug: "rattan-sets",
    featuredTabOrder: 2,
    name: {
      tr: "Belkıs 4'lü Rattan Bahçe Takımı",
      en: "Belkıs 4-Piece Rattan Lounge Set",
    },
    subtitle: {
      tr: "İkili Koltuk, 2 Tekli Koltuk ve Orta Sehpadan Oluşan Dış Mekan Grubu",
      en: "2-Seater Sofa, Pair of Lounge Armchairs & Low Table with Outdoor Cushions",
    },
    description: {
      tr: "Doğal örme rattan estetiğini enjeksiyon kalıp dayanıklılığıyla sunan Belkıs 4'lü Lounge Takımı; açılma, lif kopması veya paslanma yapmayan polipropilen gövdesi ve fermuarlı su itici oturum minderleriyle otel avluları ve villa bahçeleri için tasarlanmıştır. Tek karton kutuda demonte (KD) sevkiyat yapısı navlun maliyetini önemli ölçüde düşürür.",
      en: "Capturing authentic woven rattan texture without unraveling or metal-frame corrosion, the Belkıs 4-Piece Lounge Set includes a 2-seater sofa, two generous armchairs, a slatted coffee table, and zippered water-repellent cushions. Engineered in a single knock-down (KD) export carton for optimal container cube utilization.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen Gövde + 220 gr/m² Su İtici Kumaş Minder",
      en: "UV-8 Rattan-Molded Polypropylene + 220 gsm Water-Repellent Spun-Poly Cushions",
    },
    applications: {
      tr: "Butik Otel Avluları, Villa Bahçeleri, Kış Bahçeleri, Teras Lounge Alanları",
      en: "Boutique Hotel Courtyards, Villa Verandas, Rooftop Lounges",
    },
    packaging: {
      tr: "Tek çift oluklu (BC dalga) ihracat kolisinde tam takım demonte paket",
      en: "Complete 4-piece set flat-packed in single double-wall BC-flute export carton",
    },
    images: [
      "/images/categories/rattan-sets.webp",
      "/images/hero/hero-lounge.webp",
    ],
    colors: [
      COLORS.earthTaupe,
      COLORS.anthracite,
      COLORS.sandBeige,
    ],
    specs: {
      widthCm: 132,
      depthCm: 72,
      heightCm: 79,
      seatHeightCm: 43,
      dimensionsLabel: "132×72×79 / 68×72×79 / 78×55×40 cm",
      weightKg: "36.50 kg",
      stackQty: "KD Box",
      container20Dc: "84",
      container40Hc: "195",
      truckCapacity: "230",
      cbm: "0.350 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-R202",
    slug: "veranda-balcony-set",
    categorySlug: "rattan-sets",
    name: {
      tr: "Veranda 3'lü Balkon Bistro Seti",
      en: "Veranda 3-Piece Balcony Set",
    },
    subtitle: {
      tr: "2 Rattan Dokulu Koltuk ve Kompakt Yan Sehpa Takımı",
      en: "Two Woven-Texture Lounge Chairs & Compact Side Table",
    },
    description: {
      tr: "Şehir balkonları, otel oda terasları ve kompakt dinlenme köşeleri için ölçeklendirilen Veranda 3'lü Set, ergonomik kavisli sırt desteği ve kolay taşınabilir hafif gövdesiyle pratik dış mekan konforu sağlar.",
      en: "Scaled specifically for hotel guestroom balconies and urban terraces, the Veranda 3-Piece Set pairs two contoured rattan-texture armchairs with a compact companion table in a retail-ready single-box format.",
    },
    material: {
      tr: "UV-8 Polipropilen Rattan Kalıp + Opsiyonel Oturum Minderi",
      en: "UV-8 Rattan-Texture Polypropylene with Optional Seat Pads",
    },
    applications: {
      tr: "Otel Oda Balkonları, Konut Terasları, Kafe Köşeleri",
      en: "Hotel Guest Balconies, Apartment Terraces, Resort Alcoves",
    },
    packaging: {
      tr: "Perakende ve e-ticaret sevkiyatına uygun tek kutu ambalaj",
      en: "Drop-tested single corrugated carton for retail & project distribution",
    },
    images: [
      "/images/products/balcony-set-taupe.webp",
      "/images/categories/rattan-sets.webp",
    ],
    colors: [
      COLORS.ochreTeak,
      COLORS.earthTaupe,
      COLORS.anthracite,
      COLORS.sandBeige,
    ],
    specs: {
      widthCm: 64,
      depthCm: 65,
      heightCm: 78,
      seatHeightCm: 42,
      dimensionsLabel: "2× (64×65×78) + 46×46×45 cm",
      weightKg: "17.40 kg",
      stackQty: "KD Box",
      container20Dc: "165",
      container40Hc: "380",
      truckCapacity: "440",
      cbm: "0.180 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-T301",
    slug: "terra-bistro-table-80",
    categorySlug: "tables",
    featuredTabOrder: 3,
    name: {
      tr: "Terra 80×80 Kare Bistro Masa",
      en: "Terra 80×80 Square Bistro Table",
    },
    subtitle: {
      tr: "Güçlendirilmiş Karkaslı Ticari Kafe ve Restoran Dış Mekan Masası",
      en: "Reinforced Fiberglass-Polypropylene Commercial Café Table",
    },
    description: {
      tr: "İnce çizgili su tahliyeli tabla yüzeyi ve burulmaya dirençli kilitli ayak mimarisiyle Terra 80×80 Bistro Masa, bozuk taş zeminlerde denge sağlayan ayarlanabilir vidalı pabuçlara sahiptir. Hem demonte kutulu hem de monte istifli yüklemeye uygundur.",
      en: "Featuring a micro-slatted self-draining tabletop and anti-wobble leg lock geometry, the Terra 80×80 Square Bistro Table includes threaded leveling glides for cobblestone or travertine floors and ships flat-packed for maximum container density.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli UV-8 Polipropilen + Ayarlanabilir Zemin Pabuçları",
      en: "Fiberglass-Reinforced UV-8 Polypropylene + Threaded Leveling Glides",
    },
    applications: {
      tr: "Kafe & Restoranlar, Otel Havuz Barları, Yeme-İçme Avluları",
      en: "Cafés, Restaurant Patios, Pool Bars, Food Courts",
    },
    packaging: {
      tr: "Tekli kraft karton kutu (ayaklar tabla altında klipsli yuvalarda)",
      en: "Individual flat kraft carton with legs clipped neatly under tabletop",
    },
    images: [
      "/images/categories/tables.webp",
      "/images/hero/hero-terrace.webp",
    ],
    colors: [
      COLORS.anthracite,
      COLORS.sandBeige,
      COLORS.warmWhite,
      COLORS.oliveGreen,
    ],
    specs: {
      widthCm: 80,
      depthCm: 80,
      heightCm: 75,
      dimensionsLabel: "80 × 80 × 75 cm",
      weightKg: "7.60 kg",
      stackQty: "20",
      container20Dc: "290",
      container40Hc: "660",
      truckCapacity: "800",
      cbm: "0.105 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-T302",
    slug: "alleben-dining-table-150",
    categorySlug: "tables",
    name: {
      tr: "Alleben 150×90 Bahçe Yemek Masası",
      en: "Alleben 150×90 Outdoor Dining Table",
    },
    subtitle: {
      tr: "6 Kişilik Geniş Dikdörtgen Dış Mekan Yemek Masası",
      en: "6-Seater Rectangular Architectural Outdoor Dining Table",
    },
    description: {
      tr: "Alt gövdesindeki çelik/kompozit destek kanalları sayesinde 150 cm açıklıkta dahi esneme yapmayan Alleben Yemek Masası, 6 adet kolçaklı dış mekan koltuğunun rahatça yanaşabileceği ayak aralığına sahiptir.",
      en: "Reinforced with concealed under-table structural ribs to prevent mid-span deflection across its 150 cm length, the Alleben Dining Table accommodates six full-width armchairs cleanly between its corner legs.",
    },
    material: {
      tr: "UV-8 Polipropilen Tabla + Gizli Alt Destek Profili",
      en: "UV-8 Polypropylene Slatted Top + Concealed Under-Frame Reinforcement",
    },
    applications: {
      tr: "Villa Terasları, Restoran Grup Masaları, Bahçe Yemek Alanları",
      en: "Residential Dining Terraces, Hospitality Group Seating",
    },
    packaging: {
      tr: "Tekli koruyucu karton kutuda kolay kurulumlu demonte ayak sistemi",
      en: "Individual protective carton with tool-free quick-lock leg assembly",
    },
    images: [
      "/images/products/dining-table-sand.webp",
      "/images/categories/dining-sets.webp",
    ],
    colors: [
      COLORS.sandBeige,
      COLORS.anthracite,
      COLORS.warmWhite,
      COLORS.earthTaupe,
    ],
    specs: {
      widthCm: 150,
      depthCm: 90,
      heightCm: 75,
      dimensionsLabel: "150 × 90 × 75 cm",
      weightKg: "13.80 kg",
      stackQty: "15 (KD)",
      container20Dc: "210",
      container40Hc: "480",
      truckCapacity: "560",
      cbm: "0.145 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-S401",
    slug: "akdeniz-6-seater-dining-set",
    categorySlug: "dining-sets",
    name: {
      tr: "Akdeniz 6 Kişilik Teras Yemek Takımı",
      en: "Akdeniz 6-Seater Terrace Dining Set",
    },
    subtitle: {
      tr: "1 Adet Alleben 150×90 Masa + 6 Adet Açelya Louvre Koltuk",
      en: "1× Alleben 150×90 Table + 6× Açelya Louvre Armchairs",
    },
    description: {
      tr: "Birebir aynı hammadde partisi ve renk masterbatch formülüyle üretilen 150×90 cm dikdörtgen masa ve 6 adet istiflenebilir koltuktan oluşan Akdeniz Yemek Takımı, geniş aile terasları ve otel restoranları için anahtar teslim çözümdür.",
      en: "Batch-matched for uniform matte finish and color consistency, the Akdeniz 6-Seater Set pairs our 150×90 cm rectangular dining table with six stackable Louvre Armchairs for turnkey villa and hospitality installations.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli UV-8 Polipropilen Tam Takım",
      en: "Glass-Fiber Reinforced UV-8 Polypropylene Complete Ensemble",
    },
    applications: {
      tr: "Bahçe & Teras Yemek Alanları, Tatil Köyleri, Perakende Zincirleri",
      en: "Villa Verandas, Resort Restaurants, Home & Garden Retail",
    },
    packaging: {
      tr: "Masa tekli kutuda + 6'lı koltuk istifi birleşik palet konfigürasyonu",
      en: "Combined export pallet configuration (boxed table tops + nested chair stacks)",
    },
    images: [
      "/images/categories/dining-sets.webp",
      "/images/hero/hero-terrace.webp",
    ],
    colors: [
      COLORS.sandBeige,
      COLORS.anthracite,
      COLORS.oliveGreen,
      COLORS.earthTaupe,
    ],
    specs: {
      widthCm: 150,
      depthCm: 90,
      heightCm: 82,
      seatHeightCm: 45,
      dimensionsLabel: "150×90×75 + 6× (58×57×82) cm",
      weightKg: "39.00 kg",
      stackQty: "Pallet Set",
      container20Dc: "72",
      container40Hc: "165",
      truckCapacity: "195",
      cbm: "0.410 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-S402",
    slug: "levante-4-seater-bistro-set",
    categorySlug: "dining-sets",
    name: {
      tr: "Levante 4 Kişilik Kafe Bistro Takımı",
      en: "Levante 4-Seater Café Bistro Set",
    },
    subtitle: {
      tr: "1 Adet Terra 80×80 Kare Masa + 4 Adet Olympos Kafe Sandalyesi",
      en: "1× Terra 80×80 Square Table + 4× Olympos Bistro Chairs",
    },
    description: {
      tr: "Kafe, pastane ve restoran zincirlerinin dış mekan oturum kapasitesini optimize etmek üzere oluşturulan Levante 4 Kişilik Set, hızlı kurulum ve sezon sonu minimum depolama hacmi sunar.",
      en: "Configured for multi-branch café chains and compact hospitality patios, the Levante 4-Seater Bistro Set maximizes seating covers per square meter while nesting into minimal off-season storage space.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli UV-8 Polipropilen",
      en: "Fiberglass-Reinforced UV-8 Polypropylene",
    },
    applications: {
      tr: "Kafe Zincirleri, Pastaneler, Otel Kahvaltı Terasları",
      en: "Café Franchises, Bakeries, Hotel Breakfast Patios",
    },
    packaging: {
      tr: "Proje bazlı karma palet veya perakende set yükleme",
      en: "Project palletized bundles for direct container-to-site deployment",
    },
    images: [
      "/images/categories/tables.webp",
      "/images/products/cafe-chair-olive.webp",
    ],
    colors: [
      COLORS.anthracite,
      COLORS.oliveGreen,
      COLORS.sandBeige,
      COLORS.warmWhite,
    ],
    specs: {
      widthCm: 80,
      depthCm: 80,
      heightCm: 81,
      seatHeightCm: 45,
      dimensionsLabel: "80×80×75 + 4× (49×53×81) cm",
      weightKg: "22.20 kg",
      stackQty: "Pallet Set",
      container20Dc: "115",
      container40Hc: "265",
      truckCapacity: "310",
      cbm: "0.260 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-L501",
    slug: "marina-pool-sun-lounger",
    categorySlug: "sun-loungers",
    name: {
      tr: "Marina Havuz & Plaj Şezlongu",
      en: "Marina Pool & Beach Sun Lounger",
    },
    subtitle: {
      tr: "5 Kademeli Sırt Ayarlı, Gizli Tekerlekli İstiflenebilir Şezlong",
      en: "5-Position Reclining Stackable Sun Lounger with Concealed Wheels",
    },
    description: {
      tr: "Tam yatay konum dahil 5 farklı sırt açısına sahip Marina Şezlong, minderli veya mindersiz kullanıma uygun ergonomik ızgara yüzeyi sayesinde su birikmesini önler. Arka ayaklardaki gizli tekerlekler ve kaymaz ön pabuçlar otel plaj ve havuz operasyonlarında kolay taşıma sağlar.",
      en: "Offering five ergonomic backrest angles including full flat recline, the Marina Sun Lounger features a ventilated slatted deck suitable for bare or cushioned use, concealed rear wheels for effortless deck repositioning, and chlorine-proof UV-8 resin durability.",
    },
    material: {
      tr: "Klor ve Tuzlu Suya Dayanıklı UV-8 Orijinal Polipropilen",
      en: "Chlorine & Salt-Resistant UV-8 Virgin Polypropylene",
    },
    applications: {
      tr: "5 Yıldızlı Otel Havuzları, Beach Club & Plajlar, Spa Terasları",
      en: "Resort Pool Decks, Beach Clubs, Thermal & Spa Terraces",
    },
    packaging: {
      tr: "18'li koruyucu ara katmanlı yüksek yoğunluklu palet istifi",
      en: "18-unit palletized stacks with protective inter-layer wrap",
    },
    images: [
      "/images/categories/sun-loungers.webp",
      "/images/hero/hero-lounge.webp",
    ],
    colors: [
      COLORS.warmWhite,
      COLORS.sandBeige,
      COLORS.anthracite,
      COLORS.earthTaupe,
    ],
    specs: {
      widthCm: 71,
      depthCm: 192,
      heightCm: 35,
      seatHeightCm: 35,
      dimensionsLabel: "192 × 71 × 35 cm",
      weightKg: "10.80 kg",
      stackQty: "18",
      container20Dc: "228",
      container40Hc: "520",
      truckCapacity: "610",
      cbm: "0.130 m³",
      cadProfile: "lounger",
    },
  },
  {
    sku: "ACL-L502",
    slug: "bodrum-resort-sunbed",
    categorySlug: "sun-loungers",
    name: {
      tr: "Bodrum Kolçaklı Resort Şezlong",
      en: "Bodrum Armrest Resort Sunbed",
    },
    subtitle: {
      tr: "Entegre Yan Kolçaklı ve Bardak Yuvalı Konaklama Tipi Şezlong",
      en: "Hospitality Sunbed with Integrated Fold-Down Armrests",
    },
    description: {
      tr: "Otel misafir konforunu artıran katlanabilir yan kolçak yapısı ve güçlendirilmiş geniş şasisiyle Bodrum Resort Şezlong, yoğun sezonluk kullanımda sarkma veya deformasyon yapmayan monoblok gövdeye sahiptir.",
      en: "Built for heavy commercial resort duty, the Bodrum Sunbed incorporates wide supportive armrests that fold flush when stacked, paired with a high-load monoblock chassis engineered against mid-frame sag.",
    },
    material: {
      tr: "Yüksek Yoğunluklu UV-8 Polipropilen + TPE Tekerlek Sırtı",
      en: "High-Density UV-8 Polypropylene + Rubberized Wheel Treads",
    },
    applications: {
      tr: "Tatil Köyleri, Su Parkları, Kruvaziyer & Marina Güverteleri",
      en: "Holiday Resorts, Aqua Parks, Marina Sun Decks",
    },
    packaging: {
      tr: "16'lı ihracat paleti streç ve köşe koruyucu ambalaj",
      en: "16-unit export pallet stack with corner edge guards",
    },
    images: [
      "/images/categories/sun-loungers.webp",
    ],
    colors: [
      COLORS.sandBeige,
      COLORS.warmWhite,
      COLORS.anthracite,
    ],
    specs: {
      widthCm: 74,
      depthCm: 195,
      heightCm: 36,
      seatHeightCm: 36,
      dimensionsLabel: "195 × 74 × 36 cm",
      weightKg: "11.60 kg",
      stackQty: "16",
      container20Dc: "210",
      container40Hc: "480",
      truckCapacity: "560",
      cbm: "0.140 m³",
      cadProfile: "lounger",
    },
  },
  {
    sku: "ACL-E601",
    slug: "gala-banquet-event-chair",
    categorySlug: "event-chairs",
    name: {
      tr: "Gala Organizasyon Sandalyesi",
      en: "Gala Banquet & Event Chair",
    },
    subtitle: {
      tr: "Kır Düğünü, Davet ve Banket Alanları İçin Monoblok Sandalye",
      en: "Architectural Monoblock Resin Reception & Wedding Chair",
    },
    description: {
      tr: "Boyama veya vernik bakımı gerektirmeyen homojen UV-8 reçine gövdesiyle Gala Organizasyon Sandalyesi, çizilmeleri belli etmeyen mat dokusu ve yüksek istif kabiliyeti sayesinde düğün salonları ve açık hava organizasyon firmaları için uzun ömürlü yatırım sunar.",
      en: "Molded in solid through-colored UV-8 resin that never chips or requires repainting, the Gala Banquet Chair delivers refined ceremony aesthetics alongside fast, high-stack logistics for event rental companies and wedding venues.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli Homojen Renkli UV-8 Reçine / Polipropilen",
      en: "Through-Colored Glass-Fiber Reinforced UV-8 Polypropylene Resin",
    },
    applications: {
      tr: "Kır Düğünleri, Otel Banketleri, Kongre & Açık Hava Etkinlikleri",
      en: "Outdoor Weddings, Hotel Banquets, Event Rental Fleets",
    },
    packaging: {
      tr: "26'lı koruyucu kılıflı yüksek istif paleti",
      en: "26-unit nested event transport stacks with non-woven covers",
    },
    images: [
      "/images/categories/banquet-chairs.webp",
    ],
    colors: [
      COLORS.warmWhite,
      COLORS.sandBeige,
      COLORS.anthracite,
    ],
    specs: {
      widthCm: 47,
      depthCm: 52,
      heightCm: 88,
      seatHeightCm: 45,
      dimensionsLabel: "47 × 52 × 88 cm",
      weightKg: "3.95 kg",
      stackQty: "26",
      container20Dc: "640",
      container40Hc: "1,460",
      truckCapacity: "1,680",
      cbm: "0.047 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-E602",
    slug: "sera-ceremony-armchair",
    categorySlug: "event-chairs",
    name: {
      tr: "Sera Davet ve Banket Koltuğu",
      en: "Sera Ceremony Armchair",
    },
    subtitle: {
      tr: "VIP Protokol ve Açık Hava Resepsiyonları İçin Kolçaklı Model",
      en: "Sculpted Armchair for VIP Receptions & Garden Banquets",
    },
    description: {
      tr: "Uzun süreli davet ve gala yemeklerinde misafir konforunu üst seviyeye taşıyan Sera Banket Koltuğu, zarif sırt hatlarını yüksek statik yük dayanımıyla birleştirir.",
      en: "Designed for gala dinners and formal garden receptions, the Sera Ceremony Armchair combines slender architectural lines with commercial static-load strength and effortless wipe-clean maintenance.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli UV-8 Polipropilen",
      en: "Fiberglass-Reinforced UV-8 Polypropylene",
    },
    applications: {
      tr: "Gala Yemekleri, Davet Bahçeleri, Kulüp Restoranları",
      en: "Gala Receptions, Garden Venues, Country Clubs",
    },
    packaging: {
      tr: "22'li paletli ihracat ambalajı",
      en: "22-unit shrink-wrapped export pallet",
    },
    images: [
      "/images/categories/banquet-chairs.webp",
      "/images/categories/chairs.webp",
    ],
    colors: [
      COLORS.warmWhite,
      COLORS.sandBeige,
      COLORS.anthracite,
    ],
    specs: {
      widthCm: 55,
      depthCm: 55,
      heightCm: 85,
      seatHeightCm: 45,
      dimensionsLabel: "55 × 55 × 85 cm",
      weightKg: "4.25 kg",
      stackQty: "22",
      container20Dc: "540",
      container40Hc: "1,240",
      truckCapacity: "1,440",
      cbm: "0.055 m³",
      cadProfile: "armchair",
    },
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getProductBySlug(
  categorySlug: string,
  productSlug: string
): Product | undefined {
  return PRODUCTS.find(
    (p) => p.categorySlug === categorySlug && p.slug === productSlug
  );
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featuredTabOrder !== undefined).sort(
    (a, b) => (a.featuredTabOrder ?? 99) - (b.featuredTabOrder ?? 99)
  );
}

export function tText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

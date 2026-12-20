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
    enduranceKg?: string;
    stackQty: string;
    container20Dc: string;
    container40Hc: string;
    truckCapacity: string;
    cbm: string;
    cadProfile:
      | "armchair"
      | "armless"
      | "table-square"
      | "table-rect"
      | "rattan"
      | "lounger"
      | "swing"
      | "stool";
  };
}

export const COLORS: Record<string, ColorOption> = {
  white: {
    id: "white",
    hex: "#F4F2EC",
    name: { tr: "Kırık Beyaz", en: "White" },
  },
  anthracite: {
    id: "anthracite",
    hex: "#28292B",
    name: { tr: "Antrasit", en: "Anthracite" },
  },
  grey: {
    id: "grey",
    hex: "#6B6E70",
    name: { tr: "Gri", en: "Grey" },
  },
  brown: {
    id: "brown",
    hex: "#4B382D",
    name: { tr: "Kahverengi", en: "Brown" },
  },
  cappuccino: {
    id: "cappuccino",
    hex: "#C5B299",
    name: { tr: "Cappuccino", en: "Cappuccino" },
  },
  teak: {
    id: "teak",
    hex: "#B56A36",
    name: { tr: "Tik / Terracotta", en: "Teak / Terracotta" },
  },
  sandBeige: {
    id: "sand-beige",
    hex: "#C8BCA6",
    name: { tr: "Kum Beji", en: "Sand Beige" },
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
  blueWhite: {
    id: "blue-white",
    hex: "#365C92",
    name: { tr: "Mavi + Beyaz", en: "Blue + White" },
  },
  black: {
    id: "black",
    hex: "#191919",
    name: { tr: "Siyah", en: "Black" },
  },
  gold: {
    id: "gold",
    hex: "#CDA140",
    name: { tr: "Altın / Gold", en: "Gold" },
  },
  blue: {
    id: "blue",
    hex: "#3A648E",
    name: { tr: "Deniz Mavisi", en: "Sea Blue" },
  },
  green: {
    id: "green",
    hex: "#7CB342",
    name: { tr: "Fıstık Yeşili", en: "Lime Green" },
  },
  red: {
    id: "red",
    hex: "#C63732",
    name: { tr: "Kırmızı", en: "Red" },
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
      tr: "Nero, Uzungöl, Zeugma, Venedik, Bambo, Viktor, Selin, Manolya, Babel, Jeniver ve tabure serileri.",
      en: "Nero, Uzungol, Zeugma, Venedik, Bambo, Vector, Selin, Manolya, Babel, Jeniver, and stool lines.",
    },
    description: {
      tr: "Otel, restoran, kafe ve konut terasları için UV-8 katkılı %100 orijinal polipropilen ve rattan dokulu enjeksiyon kalıp teknolojisiyle üretilen, yüksek yük taşıma kapasiteli ve konteyner istif verimliliğine sahip sandalye, koltuk ve tabure koleksiyonu.",
      en: "Engineered with UV-8 stabilized virgin polypropylene and woven rattan-texture injection molding for hotels, cafés, and residential terraces, combining high static load ratings with maximum container stacking density.",
    },
    image: "/images/catalog-2026/nero-studio.webp",
  },
  {
    slug: "rattan-sets",
    code: "02",
    name: {
      tr: "Rattan Oturma Grupları",
      en: "Rattan Lounge Sets",
    },
    shortDescription: {
      tr: "Osmanlı 2+1 & 3+1, Grand 2+1, Linar ve Alaska minderli bahçe oturma grupları.",
      en: "Osmanli 2+1 & 3+1, Grand 2+1, Linar, and Alaska cushioned rattan lounge sets.",
    },
    description: {
      tr: "Doğal rattan dokusunu enjeksiyon kalıp hassasiyetiyle birleştiren, sökülebilir demonte (KD) ihracat kutulama yapısına ve konforlu dış mekan minderlerine sahip lounge oturma grupları.",
      en: "Combining woven rattan aesthetics with precision injection molding, flat-pack export carton engineering, and thick water-repellent outdoor cushions for terraces and gardens.",
    },
    image: "/images/catalog-2026/alaska-small-set.webp",
  },
  {
    slug: "tables",
    code: "03",
    name: {
      tr: "Masalar",
      en: "Tables",
    },
    shortDescription: {
      tr: "Rattan camlı/camsız masalar, 60–80 cm kompak cafe masaları ve katlanır metal ayaklı modeller.",
      en: "Rattan glass/solid tables, 60–80 cm compact café tables, and folding metal-leg models.",
    },
    description: {
      tr: "Farklı oturum kapasitelerine uygun 90×90'dan 90×150 cm'ye kadar rattan dokulu sabit masalar ile kafe, piknik ve çok amaçlı teraslar için katlanır metal ayaklı pratik Volo ve Rattan masa çözümleri.",
      en: "Contract-grade rattan tables from 90×90 up to 90×150 cm alongside folding galvanized metal-leg tables (Volo and Rattan Metal Leg) engineered for rapid deployment and high-volume freight.",
    },
    image: "/images/catalog-2026/rattan-table-terrace.webp",
  },
  {
    slug: "dining-sets",
    code: "04",
    name: {
      tr: "Masa ve Sandalye Takımları",
      en: "Table & Chair Dining Sets",
    },
    shortDescription: {
      tr: "Bamboo, Viktor ve 80×170 Açılır Kelebek MDF masa-sandalye yemek grupları.",
      en: "Bamboo, Vector, and 80×170 Butterfly MDF extendable outdoor dining sets.",
    },
    description: {
      tr: "Renk tonu, rattan örgü dokusu ve oturum ergonomisi birebir uyumlu Bamboo ve Vector masa-sandalye takımları; 4 farklı masa ölçüsü seçeneğiyle otel, restoran ve perakende projelerine hazır.",
      en: "Color-matched and texture-paired Bamboo and Vector dining sets configured across four table dimensions for hospitality terraces, restaurants, and retail chains.",
    },
    image: "/images/catalog-2026/bambo-chair-pool.webp",
  },
  {
    slug: "sun-loungers",
    code: "05",
    name: {
      tr: "Şezlonglar",
      en: "Sun Loungers",
    },
    shortDescription: {
      tr: "Florida ve Ocean 5 kademeli, gizli tekerlekli havuz ve plaj şezlongları.",
      en: "Florida and Ocean 5-position reclining poolside and beach sun loungers.",
    },
    description: {
      tr: "5 kademeli ayarlanabilir sırt mekanizması, zemin koruyucu pabuçları ve arka gizli tekerlekleriyle otel havuz başı ve sahil işletmeleri için üretilmiş UV-8 dayanımlı şezlong serisi.",
      en: "UV-8 stabilized resort sun loungers featuring 5-position backrest locks, floor-protecting foot pads, and concealed rear transport wheels for effortless pool-deck movement.",
    },
    image: "/images/catalog-2026/florida-hotel-pool.webp",
  },
  {
    slug: "event-chairs",
    code: "06",
    name: {
      tr: "Düğün ve Organizasyon Sandalyeleri",
      en: "Event & Banquet Chairs",
    },
    shortDescription: {
      tr: "Zanobia, Sydney, Emilia, Venisya ve Milona düğün & organizasyon sandalyeleri.",
      en: "Zanobia, Sydney, Emilia, Venisya, and Milona reception & wedding chairs.",
    },
    description: {
      tr: "Açık hava kır düğünleri, otel balo ve banket alanları ile organizasyon kiralama filoları için 16 adet yüksek istiflenebilir, darbelere dayanıklı polipropilen davet sandalyeleri.",
      en: "Designed for outdoor weddings, hotel banquets, and event rental fleets—offering refined ceremony silhouettes with 16-high stackability and high static load endurance.",
    },
    image: "/images/catalog-2026/zanobia-chair.webp",
  },
  {
    slug: "swings",
    code: "07",
    name: {
      tr: "Bahçe Salıncakları",
      en: "Garden Swings",
    },
    shortDescription: {
      tr: "Nara, Anita, Sultana, Zümrüt Çift Kişilik ve Vektorya tekli/çiftli salıncaklar.",
      en: "Nara, Anita, Sultana, Zumurud Double, and Vektorya suspended garden swings.",
    },
    description: {
      tr: "Güçlendirilmiş elektrostatik boyalı çelik taşıyıcı konstrüksiyon, UV dayanımlı örme sepet gövde ve kalın bağcıklı dış mekan minderleriyle teras, bahçe ve tatil köyleri için tasarlanan asma salıncak serisi.",
      en: "Powder-coated heavy steel suspension frames paired with hand-woven all-weather rattan baskets and plush outdoor cushions—engineered for terraces, resorts, and residential gardens.",
    },
    image: "/images/catalog-2026/vektorya-swing-pool.webp",
  },
  {
    slug: "garden-equipment",
    code: "08",
    name: {
      tr: "Bahçe Çiti ve Merdivenler",
      en: "Garden Fencing & Ladders",
    },
    shortDescription: {
      tr: "4'lü paket 220 cm bahçe çiti ve 2+1'den 5+1'e çok basamaklı merdiven çeşitleri.",
      en: "4-piece 220 cm interlocking garden fencing packs and 2+1 to 5+1 step ladders.",
    },
    description: {
      tr: "Dış mekan peyzaj sınırlandırma için UV katkılı geçmeli modüler bahçe çiti setleri ile ev, depo ve işletme kullanımına uygun kaymaz basamaklı katlanır merdiven serisi.",
      en: "UV-stabilized modular interlocking garden border fencing packs paired with heavy-duty anti-slip folding step ladders from 2+1 to 5+1 steps.",
    },
    image: "/images/catalog-2026/bahce-citi-4lu.webp",
  },
];

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 01. CHAIRS & ARMCHAIRS (Pages 4, 6, 9, 11, 55, 62-67, 72-73, 78-81, 91-93, 95)
  // =========================================================================
  {
    sku: "ACL-NERO",
    slug: "nero-armchair",
    categorySlug: "chairs",
    featuredTabOrder: 1,
    name: {
      tr: "Nero Dikey Izgaralı Koltuk",
      en: "Nero Slatted Armchair",
    },
    subtitle: {
      tr: "Sayfa 4–6 · Dikey Izgaralı Mimari Monoblok Koltuk",
      en: "Pages 4–6 · Architectural Vertical-Slatted Monoblock Armchair",
    },
    description: {
      tr: "Dikey ızgara sırt ve oturum geometrisiyle sıcak iklimlerde yüksek hava geçirgenliği sunan Nero Koltuk, kavisli kolçak hatları ve mat UV-8 polipropilen gövdesiyle sahil otelleri, plaj kafeleri ve modern bahçeler için tasarlanmıştır.",
      en: "Featuring continuous vertical backrest and seat slats for natural warm-climate ventilation, the Nero Armchair combines sculpted armrests and matte UV-8 polypropylene strength for beach clubs, cafés, and contemporary terraces.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen + Cam Elyaf Takviyesi",
      en: "100% Virgin UV-8 Polypropylene + Glass-Fiber Reinforcement",
    },
    applications: {
      tr: "Sahil Restoranları, Otel Terasları, Kafe & Bahçeler",
      en: "Coastal Dining, Hotel Terraces, Street Cafés & Gardens",
    },
    packaging: {
      tr: "24'lü streç film ve köşe koruyuculu ihracat paleti",
      en: "24-unit shrink-wrapped export pallet stack",
    },
    images: [
      "/images/catalog-2026/nero-studio.webp",
      "/images/catalog-2026/nero-kolsuz.webp",
      "/images/catalog-2026/nero-coast.webp",
      "/images/catalog-2026/nero-garden.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.anthracite,
      COLORS.cappuccino,
      COLORS.teak,
      COLORS.oliveGreen,
    ],
    specs: {
      widthCm: 58,
      depthCm: 57,
      heightCm: 82,
      seatHeightCm: 45,
      dimensionsLabel: "58 × 57 × 82 cm",
      weightKg: "4.20 kg",
      enduranceKg: "200 kg",
      stackQty: "24",
      container20Dc: "560",
      container40Hc: "1,280",
      truckCapacity: "1,480",
      cbm: "0.054 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-ROYAL",
    slug: "royal-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Royal Koltuk",
      en: "Royal Armchair",
    },
    subtitle: {
      tr: "Sayfa 9–11 · Geniş Renk Seçenekli Havuz & Bahçe Koltuğu",
      en: "Pages 9–11 · Multi-Color Poolside & Garden Armchair",
    },
    description: {
      tr: "Perfore hava kanallı sırt yapısı ve canlı/mat renk seçenekleriyle öne çıkan Royal Koltuk, havuz kenarı tesislerden bahçe kafelerine kadar yoğun dış mekan kullanımına tam uyumludur.",
      en: "Highlighted by a breathable contoured backrest and versatile architectural and vivid colorways, the Royal Armchair adapts effortlessly from resort pool decks to lively garden cafés.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Havuz Başları, Bahçe Kafeleri, Tatil Köyleri",
      en: "Poolside Terraces, Garden Cafés, Holiday Resorts",
    },
    packaging: {
      tr: "24'lü yüksek istifli palet ambalajı",
      en: "24-unit high-density export stack",
    },
    images: [
      "/images/catalog-2026/royal-poolside.webp",
      "/images/catalog-2026/royal-colors.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.anthracite,
      COLORS.cappuccino,
      COLORS.teak,
      COLORS.green,
      COLORS.blue,
    ],
    specs: {
      widthCm: 58,
      depthCm: 56,
      heightCm: 82,
      seatHeightCm: 45,
      dimensionsLabel: "58 × 56 × 82 cm",
      weightKg: "3.90 kg",
      enduranceKg: "180 kg",
      stackQty: "24",
      container20Dc: "620",
      container40Hc: "1,380",
      truckCapacity: "1,600",
      cbm: "0.050 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-B018",
    slug: "bambo-armchair",
    categorySlug: "chairs",
    featuredTabOrder: 2,
    name: {
      tr: "Bambo Rattan Koltuk",
      en: "Bambo Rattan Armchair",
    },
    subtitle: {
      tr: "Sayfa 54–55, 92 · Kod: SPC-B018 · 200 kg Taşıma Kapasiteli",
      en: "Pages 54–55, 92 · Ref: SPC-B018 · 200 kg Load Rating",
    },
    description: {
      tr: "Kavisli örgü rattan sırt formu ve 5.50 kg ağır hizmet tipi gövdesiyle 200 kg statik yük dayanımı sunan Bambo Koltuk, hem tekil hem de Bamboo masa takımlarıyla birlikte üst segment konaklama projelerinde tercih edilir.",
      en: "Engineered with a sweeping woven-rattan backrest and a robust 5.50 kg frame rated to 200 kg static endurance, the Bambo Armchair stands out individually or paired with Bamboo dining tables.",
    },
    material: {
      tr: "Rattan Dokulu UV-8 Polipropilen + Cam Elyaf",
      en: "Woven-Texture UV-8 Polypropylene + Glass-Fiber",
    },
    applications: {
      tr: "Otel Restoranları, Villa Verandaları, Lüks Kafeler",
      en: "Hotel Dining, Villa Verandas, Upscale Cafés",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 22 adet",
      en: "4–6 pcs per box / 22 pcs per stack",
    },
    images: [
      "/images/catalog-2026/bambo-chair-pool.webp",
      "/images/catalog-2026/bambo-chair-studio.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.grey,
      COLORS.brown,
      COLORS.cappuccino,
    ],
    specs: {
      widthCm: 63.2,
      depthCm: 64.1,
      heightCm: 81.7,
      seatHeightCm: 45,
      dimensionsLabel: "63.2 × 64.1 × 81.7 cm",
      weightKg: "5.50 kg",
      enduranceKg: "200 kg",
      stackQty: "22",
      container20Dc: "572",
      container40Hc: "1,144",
      truckCapacity: "1,320",
      cbm: "0.060 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-V001",
    slug: "vector-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Vector Rattan Koltuk",
      en: "Vector Rattan Armchair",
    },
    subtitle: {
      tr: "Sayfa 62–65 · Kod: SPC-V001 · 300 kg Ekstra Güçlendirilmiş",
      en: "Pages 62–65 · Ref: SPC-V001 · 300 kg Heavy-Duty Rating",
    },
    description: {
      tr: "Yüksek sırt desteği, köşeli modern kolçak profili ve 6.00 kg gövde ağırlığıyla 300 kg taşıma kapasitesine ulaşan Vector Rattan Koltuk, ticari mekanlarda maksimum konfor ve uzun ömür sağlar.",
      en: "Built with an upright high-back ergonomic profile and a heavy 6.00 kg frame achieving 300 kg static endurance, the Vector Armchair excels in demanding commercial hospitality venues.",
    },
    material: {
      tr: "Yüksek Yoğunluklu Rattan Dokulu UV-8 Polipropilen",
      en: "High-Density Rattan-Molded UV-8 Polypropylene",
    },
    applications: {
      tr: "Gastronomi İşletmeleri, Otel Terasları, Bahçe Yemek Alanları",
      en: "Hospitality Patios, Resort Terraces, Dining Gardens",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 22 adet",
      en: "4–6 pcs per box / 22 pcs per stack",
    },
    images: [
      "/images/catalog-2026/vector-chair-pool.webp",
      "/images/catalog-2026/viktor-kolsuz.webp",
      "/images/catalog-2026/vector-chair-studio.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.grey,
      COLORS.brown,
      COLORS.cappuccino,
    ],
    specs: {
      widthCm: 58,
      depthCm: 61.5,
      heightCm: 86.5,
      seatHeightCm: 45,
      dimensionsLabel: "58 × 61.5 × 86.5 cm",
      weightKg: "6.00 kg",
      enduranceKg: "300 kg",
      stackQty: "22",
      container20Dc: "572",
      container40Hc: "1,144",
      truckCapacity: "1,320",
      cbm: "0.060 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-B003",
    slug: "babel-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Babel Koltuk",
      en: "Babel Armchair",
    },
    subtitle: {
      tr: "Sayfa 66–67 · Kod: SPC-B003 · 30 Adet İstif Kapasitesi",
      en: "Pages 66–67 · Ref: SPC-B003 · 30-Unit High Stackability",
    },
    description: {
      tr: "Geniş oturma haznesi, sırt örgü dokusu ve yalnızca 3.30 kg hafif gövdesiyle 30 adede kadar üst üste istiflenebilen Babel Koltuk; 40' HC konteynerde 2.000 adet yükleme verimliliği sunar.",
      en: "Combining a contoured rattan-textured shell at just 3.30 kg with 30-high stacking, the Babel Armchair delivers 2,000 units per 40' HC container for cost-effective global distribution.",
    },
    material: {
      tr: "Rattan Dokulu UV-8 Polipropilen",
      en: "Rattan-Textured UV-8 Polypropylene",
    },
    applications: {
      tr: "Bahçeler, Kafeler, Tatil Siteleri, Toptan Dağıtım",
      en: "Gardens, Cafés, Holiday Complexes, Wholesale Retail",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 30 adet",
      en: "4–6 pcs per box / 30 pcs per stack",
    },
    images: [
      "/images/catalog-2026/babel-chair-colors.webp",
      "/images/catalog-2026/babel-chair-pool.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.grey,
      COLORS.brown,
      COLORS.teak,
      COLORS.cappuccino,
    ],
    specs: {
      widthCm: 62,
      depthCm: 63.6,
      heightCm: 85,
      seatHeightCm: 45,
      dimensionsLabel: "62 × 63.6 × 85 cm",
      weightKg: "3.30 kg",
      enduranceKg: "165 kg",
      stackQty: "30",
      container20Dc: "1,000",
      container40Hc: "2,000",
      truckCapacity: "2,520",
      cbm: "0.034 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-J027",
    slug: "jeniver-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Jeniver Koltuk",
      en: "Jeniver Armchair",
    },
    subtitle: {
      tr: "Sayfa 72–73 · Kod: SPC-J027 · 37 Adet Yüksek İstif",
      en: "Pages 72–73 · Ref: SPC-J027 · 37-Unit Ultra-High Stack",
    },
    description: {
      tr: "89 cm sırt yüksekliği, örgü sırt detayı ve 37 adetlik olağanüstü dikey istif kapasitesiyle Jeniver Koltuk; 40' HC konteyner başına 2.600 adet sevkiyat imkanı sağlar.",
      en: "Featuring an 89 cm supportive backrest with woven detailing and an exceptional 37-chair vertical stack, the Jeniver Armchair fits 2,600 units into a single 40' HC container.",
    },
    material: {
      tr: "UV-8 Polipropilen Enjeksiyon",
      en: "UV-8 Polypropylene Injection Molding",
    },
    applications: {
      tr: "Teraslar, Bahçeler, Kafe Zincirleri",
      en: "Patios, Gardens, Café Chains",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 37 adet",
      en: "4–6 pcs per box / 37 pcs per stack",
    },
    images: [
      "/images/catalog-2026/jeniver-chair-colors.webp",
      "/images/catalog-2026/jeniver-chair-patio.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.grey,
      COLORS.brown,
      COLORS.teak,
      COLORS.cappuccino,
    ],
    specs: {
      widthCm: 58,
      depthCm: 60.9,
      heightCm: 89,
      seatHeightCm: 45,
      dimensionsLabel: "58 × 60.9 × 89 cm",
      weightKg: "3.10 kg",
      enduranceKg: "160 kg",
      stackQty: "37",
      container20Dc: "1,300",
      container40Hc: "2,600",
      truckCapacity: "2,812",
      cbm: "0.026 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-R080",
    slug: "rambo-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Rambo Koltuk",
      en: "Rambo Armchair",
    },
    subtitle: {
      tr: "Sayfa 78–81 · Kod: SPC-R080 · 45 Adet Maksimum İstif",
      en: "Pages 78–81 · Ref: SPC-R080 · 45-Unit Maximum Stack Density",
    },
    description: {
      tr: "2.80 kg ağırlığında 165 kg taşıma kapasitesine sahip Rambo Koltuk, 45 adetlik istif yüksekliği ile 40' HC konteynerde 3.420 adet ve tırda 3.960 adet gibi benzersiz bir lojistik hacim avantajı sunar.",
      en: "Weighing just 2.80 kg while tested to 165 kg endurance, the Rambo Armchair stacks 45 units high—achieving 3,420 units per 40' HC container and 3,960 units per truckload.",
    },
    material: {
      tr: "UV-8 Stabilize Polipropilen",
      en: "UV-8 Stabilized Polypropylene",
    },
    applications: {
      tr: "Geniş Hacimli Perakende, Bahçe, Balkon ve Kafe Projeleri",
      en: "High-Volume Retail, Gardens, Balconies & Commercial Cafés",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 45 adet",
      en: "4–6 pcs per box / 45 pcs per stack",
    },
    images: [
      "/images/catalog-2026/rambo-chair-colors.webp",
      "/images/catalog-2026/rambo-chair-garden.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.grey,
      COLORS.brown,
      COLORS.teak,
      COLORS.cappuccino,
    ],
    specs: {
      widthCm: 56,
      depthCm: 60,
      heightCm: 76.8,
      seatHeightCm: 43,
      dimensionsLabel: "56 × 60 × 76.8 cm",
      weightKg: "2.80 kg",
      enduranceKg: "165 kg",
      stackQty: "45",
      container20Dc: "1,710",
      container40Hc: "3,420",
      truckCapacity: "3,960",
      cbm: "0.020 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-S026",
    slug: "ayder-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Ayder Rattan Koltuk",
      en: "Ayder Rattan Armchair",
    },
    subtitle: {
      tr: "Sayfa 91 · Kod: SPC-S026 · Yatay Izgara Sırtlı Koltuk",
      en: "Page 91 · Ref: SPC-S026 · Horizontal-Slatted Rattan Armchair",
    },
    description: {
      tr: "Yatay hava kanallı rattan dokulu sırt tasarımı ve 3.30 kg ağırlığıyla 170 kg yük dayanımına sahip Ayder Koltuk, 32'li istif yapısı sayesinde 40' HC konteynere 2.400 adet sığar.",
      en: "Combining horizontal ventilated slats with a woven rattan frame texture, the Ayder Armchair weighs 3.30 kg (170 kg endurance) and stacks 32 high for 2,400 units per 40' HC container.",
    },
    material: {
      tr: "Rattan Dokulu UV-8 Polipropilen",
      en: "Rattan-Textured UV-8 Polypropylene",
    },
    applications: {
      tr: "Restoran Terasları, Bahçeler, Otel Balkonları",
      en: "Restaurant Patios, Gardens, Resort Balconies",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 32 adet",
      en: "4–6 pcs per box / 32 pcs per stack",
    },
    images: [
      "/images/catalog-2026/ayder-chair.webp",
      "/images/catalog-2026/ayder-kolsuz.webp",
    ],
    colors: [COLORS.anthracite, COLORS.teak, COLORS.cappuccino],
    specs: {
      widthCm: 58,
      depthCm: 61,
      heightCm: 89,
      seatHeightCm: 45,
      dimensionsLabel: "58 × 61 × 89 cm",
      weightKg: "3.30 kg",
      enduranceKg: "170 kg",
      stackQty: "32",
      container20Dc: "1,200",
      container40Hc: "2,400",
      truckCapacity: "2,800",
      cbm: "0.028 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-F028",
    slug: "premium-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Premium Koltuk",
      en: "Premium Armchair",
    },
    subtitle: {
      tr: "Sayfa 92 · Kod: SPC-F028 · 90 cm Yüksek Sırtlı Rattan Model",
      en: "Page 92 · Ref: SPC-F028 · 90 cm High-Back Woven Armchair",
    },
    description: {
      tr: "90 cm sırt yüksekliği ve mikro perfore örgü sırt yüzeyiyle Premium Koltuk, uzun süreli yemek ve dinlenme oturumlarında üstün ergonomi sağlar.",
      en: "Featuring a tall 90 cm backrest with fine perforated weave texture, the Premium Armchair offers upright ergonomic support for extended outdoor dining.",
    },
    material: {
      tr: "UV-8 Polipropilen",
      en: "UV-8 Polypropylene",
    },
    applications: {
      tr: "Bahçe Yemek Alanları, Kafe & Restoranlar",
      en: "Outdoor Dining, Cafés & Restaurants",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 28 adet",
      en: "4–6 pcs per box / 28 pcs per stack",
    },
    images: ["/images/catalog-2026/premium-chair.webp"],
    colors: [COLORS.anthracite, COLORS.teak, COLORS.cappuccino],
    specs: {
      widthCm: 61,
      depthCm: 58,
      heightCm: 90,
      seatHeightCm: 45,
      dimensionsLabel: "61 × 58 × 90 cm",
      weightKg: "3.70 kg",
      enduranceKg: "145 kg",
      stackQty: "28",
      container20Dc: "676",
      container40Hc: "1,352",
      truckCapacity: "1,560",
      cbm: "0.050 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-P029",
    slug: "paris-rattan-chair",
    categorySlug: "chairs",
    name: {
      tr: "Paris Rattan Sandalye",
      en: "Paris Rattan Chair",
    },
    subtitle: {
      tr: "Sayfa 92 · Kod: SPC-P029 · Kompakt Kolçaksız Rattan Sandalye",
      en: "Page 92 · Ref: SPC-P029 · Compact Armless Rattan Chair",
    },
    description: {
      tr: "38 × 36 × 88 cm kompakt oturum ayak izi ve 180 kg yük taşıma dayanımıyla Paris Sandalye, dar kafe terasları ve balkonlar için tasarlanmıştır; 40' HC konteynere 3.000 adet yüklenebilir.",
      en: "With a slim 38 × 36 × 88 cm footprint and 180 kg endurance, the armless Paris Rattan Chair maximizes café table seating and loads 3,000 units per 40' HC container.",
    },
    material: {
      tr: "Rattan Dokulu UV-8 Polipropilen",
      en: "Rattan-Textured UV-8 Polypropylene",
    },
    applications: {
      tr: "Bistro Kafeler, Balkonlar, Pastane Terasları",
      en: "Bistro Cafés, Urban Balconies, Bakery Patios",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 30 adet",
      en: "4–6 pcs per box / 30 pcs per stack",
    },
    images: ["/images/catalog-2026/paris-chair.webp"],
    colors: [COLORS.grey, COLORS.cappuccino, COLORS.anthracite],
    specs: {
      widthCm: 38,
      depthCm: 36,
      heightCm: 88,
      seatHeightCm: 45,
      dimensionsLabel: "38 × 36 × 88 cm",
      weightKg: "2.90 kg",
      enduranceKg: "180 kg",
      stackQty: "30",
      container20Dc: "1,650",
      container40Hc: "3,000",
      truckCapacity: "3,450",
      cbm: "0.022 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-T007",
    slug: "tuvana-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Tuvana Monoblok Koltuk",
      en: "Tuvana Monoblock Chair",
    },
    subtitle: {
      tr: "Sayfa 93 · Kod: SPC-T007 · 2.45 kg Hafif & 37 İstifli",
      en: "Page 93 · Ref: SPC-T007 · 2.45 kg Lightweight 37-Stack",
    },
    description: {
      tr: "2.45 kg hafif gövdesi ve 37 adetlik istif kabiliyetiyle ekonomik ve pratik çözümler sunan Tuvana Koltuk; bahçe, balkon ve yüksek adetli perakende siparişleri için 40' HC konteynerde 3.000 adet yükleme kapasitesine sahiptir.",
      en: "Ultra-light at 2.45 kg with 37-unit stackability and ventilated grid backrest, the Tuvana Chair achieves 3,000 pieces per 40' HC container for high-volume retail and patio seating.",
    },
    material: {
      tr: "UV-8 Polipropilen",
      en: "UV-8 Polypropylene",
    },
    applications: {
      tr: "Bahçeler, Balkonlar, Ekonomik Ticari Alanlar",
      en: "Gardens, Balconies, High-Volume Commercial Seating",
    },
    packaging: {
      tr: "Koli: 4–6 adet / İstif: 37 adet",
      en: "4–6 pcs per box / 37 pcs per stack",
    },
    images: ["/images/catalog-2026/tuvana-chair.webp"],
    colors: [COLORS.brown, COLORS.teak, COLORS.white],
    specs: {
      widthCm: 56,
      depthCm: 41,
      heightCm: 77,
      seatHeightCm: 43,
      dimensionsLabel: "56 × 41 × 77 cm",
      weightKg: "2.45 kg",
      enduranceKg: "130 kg",
      stackQty: "37",
      container20Dc: "1,500",
      container40Hc: "3,000",
      truckCapacity: "3,600",
      cbm: "0.022 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-ER01",
    slug: "rattan-tabure-sehpa",
    categorySlug: "chairs",
    name: {
      tr: "Rattan Tabure & Yan Sehpa",
      en: "Rattan Stool & Side Table",
    },
    subtitle: {
      tr: "Sayfa 95 · Kod: SPE-R001 · 35 İstifli · 40' HC: 6.300 Adet",
      en: "Page 95 · Ref: SPE-R001 · 35-Stack · 6,300 pcs / 40' HC",
    },
    description: {
      tr: "Hem pratik dış mekan oturma taburesi hem de şezlong/koltuk yanı sehpa olarak kullanılabilen Rattan Tabure, 1.50 kg ağırlığına rağmen 125 kg yük taşır ve 40' HC konteynere 6.300 adet yüklenir.",
      en: "Dual-purpose rattan-textured outdoor stool and poolside side table weighing just 1.50 kg while supporting 125 kg—stacking 35 high for 6,300 units per 40' HC container.",
    },
    material: {
      tr: "Rattan Dokulu UV-8 Polipropilen",
      en: "Rattan-Textured UV-8 Polypropylene",
    },
    applications: {
      tr: "Balkonlar, Havuz Kenarı Sehpa, Bahçe ve Piknik",
      en: "Balconies, Poolside Side Tables, Gardens & Patios",
    },
    packaging: {
      tr: "İstif: 35 adet · 20' DC: 3.150 / 40' HC: 6.300 Adet",
      en: "35 pcs per stack · 20' DC: 3,150 / 40' HC: 6,300 pcs",
    },
    images: ["/images/catalog-2026/rattan-stool.webp"],
    colors: [COLORS.teak, COLORS.anthracite, COLORS.cappuccino],
    specs: {
      widthCm: 30,
      depthCm: 30,
      heightCm: 46,
      seatHeightCm: 46,
      dimensionsLabel: "30 × 30 × 46 cm",
      weightKg: "1.50 kg",
      enduranceKg: "125 kg",
      stackQty: "35",
      container20Dc: "3,150",
      container40Hc: "6,300",
      truckCapacity: "7,980",
      cbm: "0.011 m³",
      cadProfile: "stool",
    },
  },

  // =========================================================================
  // 02. RATTAN LOUNGE SETS (Page 119-120 + Signature Lounge)
  // =========================================================================
  {
    sku: "ACL-A067",
    slug: "alaska-small-sofa-set",
    categorySlug: "rattan-sets",
    featuredTabOrder: 3,
    name: {
      tr: "Alaska Small Rattan Oturma Grubu",
      en: "Alaska Small Rattan Sofa Set",
    },
    subtitle: {
      tr: "Sayfa 119–120 · Kod: SPG-A067 · 4 Parça Minderli Bahçe Seti",
      en: "Pages 119–120 · Ref: SPG-A067 · 4-Piece Cushioned Rattan Lounge",
    },
    description: {
      tr: "1 adet ikili kanepe, 2 adet tekli koltuk, cam tablalı depolamalı orta sehpa ve kalın kapitoneli oturum/sırt minderlerinden oluşan Alaska Small Set, villa bahçeleri, kış bahçeleri ve otel lounge terasları için eksiksiz açık hava konforu sunar.",
      en: "Comprising a 2-seater rattan sofa, two deep armchairs, a glass-top storage coffee table, and plush tufted seat and back cushions, the Alaska Small Set delivers turnkey comfort for gardens and resort lounges.",
    },
    material: {
      tr: "UV-8 Örme Rattan Gövde + Temperli Cam Sehpa + Su İtici Minder",
      en: "UV-8 Woven Rattan Polymer + Tempered Glass Coffee Table + Cushions",
    },
    applications: {
      tr: "Villa Bahçeleri, Otel Lounge Terasları, Kış Bahçeleri",
      en: "Villa Gardens, Hotel Lounge Patios, Sunrooms",
    },
    packaging: {
      tr: "Çift oluklu demonte (KD) ihracat kolisi",
      en: "Double-wall knock-down (KD) export carton",
    },
    images: [
      "/images/catalog-2026/alaska-small-set.webp",
      "/images/catalog-2026/alaska-3plus1-set.webp",
      "/images/catalog-2026/alaska-small-front.webp",
    ],
    colors: [COLORS.anthracite, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 132,
      depthCm: 72,
      heightCm: 79,
      seatHeightCm: 43,
      dimensionsLabel: "2-Seater + 2× Armchairs + Table",
      weightKg: "36.50 kg",
      enduranceKg: "320 kg",
      stackQty: "KD Box",
      container20Dc: "84",
      container40Hc: "195",
      truckCapacity: "230",
      cbm: "0.350 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-R201",
    slug: "belkis-rattan-lounge-set",
    categorySlug: "rattan-sets",
    name: {
      tr: "Belkıs 4'lü Rattan Bahçe Takımı",
      en: "Belkıs 4-Piece Rattan Lounge Set",
    },
    subtitle: {
      tr: "İkili Koltuk, 2 Tekli Koltuk ve Orta Sehpa Dış Mekan Grubu",
      en: "2-Seater Sofa, Pair of Lounge Armchairs & Low Table",
    },
    description: {
      tr: "Doğal örme rattan estetiğini enjeksiyon kalıp dayanıklılığıyla sunan Belkıs 4'lü Lounge Takımı; açılma veya paslanma yapmayan gövdesi ve su itici oturum minderleriyle otel avluları ve teraslar için tasarlanmıştır.",
      en: "Capturing woven rattan warmth without unraveling or frame rust, the Belkıs 4-Piece Lounge Set ships flat-packed in a single export carton with zippered outdoor cushions.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen + 220 gr/m² Su İtici Minder",
      en: "UV-8 Rattan-Molded Polypropylene + Water-Repellent Cushions",
    },
    applications: {
      tr: "Butik Otel Avluları, Villa Bahçeleri, Teras Lounge",
      en: "Boutique Hotel Courtyards, Villa Verandas, Rooftop Lounges",
    },
    packaging: {
      tr: "Tek çift oluklu ihracat kolisi",
      en: "Single double-wall BC-flute export carton",
    },
    images: [
      "/images/catalog-2026/linar-set.webp",
      "/images/catalog-2026/alaska-small-set.webp",
    ],
    colors: [COLORS.earthTaupe, COLORS.anthracite, COLORS.sandBeige],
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

  // =========================================================================
  // 03. TABLES (Pages 96-106: Rattan Tables 90x90, 70x120, 80x140, 90x150,
  //     Rattan Metal Leg 70x120, Volo 70x120, Volo 2 80x80)
  // =========================================================================
  {
    sku: "ACL-TR30",
    slug: "rattan-table-90x90",
    categorySlug: "tables",
    name: {
      tr: "Rattan Masa 90×90",
      en: "Rattan Table 90×90",
    },
    subtitle: {
      tr: "Sayfa 98 · Kod: SPT-R030 · 400 kg Yük Dayanımlı Kare Rattan Masa",
      en: "Page 98 · Ref: SPT-R030 · 400 kg Heavy-Duty Square Table",
    },
    description: {
      tr: "90×90 cm kare camlı/desenli tabla ve rattan dokulu kenar/ayak mimarisiyle 400 kg statik yük dayanımına sahip Rattan 90×90 Masa, 4 kişilik bahçe ve restoran oturumları için idealdir.",
      en: "Engineered with a 90×90 cm surface and rattan-molded apron and legs supporting 400 kg static endurance, built for 4-seater café and garden configurations.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen + Cam / Desenli Tabla",
      en: "UV-8 Rattan-Molded Polypropylene + Top Insert",
    },
    applications: {
      tr: "Bahçe Yemek Alanları, Restoran & Kafe Terasları",
      en: "Garden Dining, Restaurant & Café Patios",
    },
    packaging: {
      tr: "Demonte kutu · 20' DC: 287 / 40' HC: 575 Adet",
      en: "Flat-pack carton · 20' DC: 287 / 40' HC: 575 pcs",
    },
    images: [
      "/images/catalog-2026/rattan-table-90x90.webp",
      "/images/catalog-2026/rattan-table-90x90-camsiz.webp",
      "/images/catalog-2026/rattan-table-terrace.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 90,
      depthCm: 90,
      heightCm: 75,
      dimensionsLabel: "90 × 90 × 75 cm",
      weightKg: "10.50 kg",
      enduranceKg: "400 kg",
      stackQty: "1 / Box",
      container20Dc: "287",
      container40Hc: "575",
      truckCapacity: "650",
      cbm: "0.115 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-TR40",
    slug: "rattan-table-70x120",
    categorySlug: "tables",
    name: {
      tr: "Rattan Masa 70×120",
      en: "Rattan Table 70×120",
    },
    subtitle: {
      tr: "Sayfa 99 · Kod: SPT-R040 · 400 kg Dayanımlı Dikdörtgen Masa",
      en: "Page 99 · Ref: SPT-R040 · 400 kg Rectangular Patio Table",
    },
    description: {
      tr: "120×70 cm dikdörtgen formu ile balkonlarda, dar kafe teraslarında ve bahçelerde 4–6 kişilik konforlu yemek alanı sunan Rattan 70×120 Masa, 40' HC konteynere 650 adet yüklenir.",
      en: "Offering generous 4–6 person seating across narrow balconies and café patios in a 120×70 cm footprint, loading 650 tables per 40' HC container.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Balkonlar, Kafe Terasları, Bahçe Yemek Alanları",
      en: "Balconies, Café Patios, Garden Dining",
    },
    packaging: {
      tr: "Demonte kutu · 20' DC: 325 / 40' HC: 650 Adet",
      en: "Flat-pack carton · 20' DC: 325 / 40' HC: 650 pcs",
    },
    images: [
      "/images/catalog-2026/rattan-table-camli-rect.webp",
      "/images/catalog-2026/rattan-table-camsiz-rect.webp",
      "/images/catalog-2026/rattan-table-70x120.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 120,
      depthCm: 70,
      heightCm: 75,
      dimensionsLabel: "120 × 70 × 75 cm",
      weightKg: "12.50 kg",
      enduranceKg: "400 kg",
      stackQty: "1 / Box",
      container20Dc: "325",
      container40Hc: "650",
      truckCapacity: "750",
      cbm: "0.105 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-TR50",
    slug: "rattan-table-80x140",
    categorySlug: "tables",
    name: {
      tr: "Rattan Masa 80×140",
      en: "Rattan Table 80×140",
    },
    subtitle: {
      tr: "Sayfa 100 · Kod: SPT-R050 · 500 kg Yük Dayanımlı Aile Masası",
      en: "Page 100 · Ref: SPT-R050 · 500 kg Family Dining Table",
    },
    description: {
      tr: "500 kg statik yük taşıma kapasitesine sahip güçlendirilmiş 140×80 cm Rattan Masa, 6 kişilik bahçe ve restoran oturma düzenleri için yüksek stabilite sağlar.",
      en: "Reinforced to 500 kg static endurance, the 140×80 cm Rattan Table accommodates six dining armchairs cleanly across family gardens and hospitality patios.",
    },
    material: {
      tr: "Cam Elyaf Destekli UV-8 Rattan Polipropilen",
      en: "Reinforced UV-8 Rattan Polypropylene",
    },
    applications: {
      tr: "Villa Terasları, Restoranlar, Tatil Köyleri",
      en: "Villa Verandas, Restaurants, Holiday Resorts",
    },
    packaging: {
      tr: "Demonte kutu · 20' DC: 200 / 40' HC: 390 Adet",
      en: "Flat-pack carton · 20' DC: 200 / 40' HC: 390 pcs",
    },
    images: [
      "/images/catalog-2026/rattan-table-camli-rect.webp",
      "/images/catalog-2026/rattan-table-camsiz-rect.webp",
      "/images/catalog-2026/rattan-table-80x140.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 140,
      depthCm: 80,
      heightCm: 75,
      dimensionsLabel: "140 × 80 × 75 cm",
      weightKg: "15.00 kg",
      enduranceKg: "500 kg",
      stackQty: "1 / Box",
      container20Dc: "200",
      container40Hc: "390",
      truckCapacity: "550",
      cbm: "0.170 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-TR60",
    slug: "rattan-table-90x150",
    categorySlug: "tables",
    name: {
      tr: "Rattan Masa 90×150",
      en: "Rattan Table 90×150",
    },
    subtitle: {
      tr: "Sayfa 101 · Kod: SPT-R060 · 600 kg Maksimum Yük Dayanımlı",
      en: "Page 101 · Ref: SPT-R060 · 600 kg Heavy-Duty Banquet Table",
    },
    description: {
      tr: "150×90 cm geniş yemek yüzeyi ve 600 kg yük dayanımıyla serinin en büyük rattan masası olan 90×150 modeli, kalabalık aile yemekleri ve otel açık büfe terasları için geliştirilmiştir.",
      en: "Our flagship 150×90 cm rattan dining table rated to 600 kg static endurance—built for generous family gatherings and commercial hotel dining terraces.",
    },
    material: {
      tr: "Metal Destekli UV-8 Rattan Polipropilen",
      en: "Internally Reinforced UV-8 Rattan Polypropylene",
    },
    applications: {
      tr: "Otel Restoranları, Geniş Bahçe ve Verandalar",
      en: "Hotel Restaurants, Large Gardens & Verandas",
    },
    packaging: {
      tr: "Demonte kutu · 20' DC: 190 / 40' HC: 375 Adet",
      en: "Flat-pack carton · 20' DC: 190 / 40' HC: 375 pcs",
    },
    images: [
      "/images/catalog-2026/rattan-table-camli-rect.webp",
      "/images/catalog-2026/rattan-table-camsiz-rect.webp",
      "/images/catalog-2026/rattan-table-90x150.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 150,
      depthCm: 90,
      heightCm: 75,
      dimensionsLabel: "150 × 90 × 75 cm",
      weightKg: "18.00 kg",
      enduranceKg: "600 kg",
      stackQty: "1 / Box",
      container20Dc: "190",
      container40Hc: "375",
      truckCapacity: "525",
      cbm: "0.180 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-TR70",
    slug: "rattan-table-metal-leg-70x120",
    categorySlug: "tables",
    name: {
      tr: "Metal Ayaklı Rattan Masa 70×120",
      en: "Rattan Table Metal Leg 70×120",
    },
    subtitle: {
      tr: "Sayfa 104–106 · Kod: SPT-R070 · Katlanır Çelik Ayaklı",
      en: "Pages 104–106 · Ref: SPT-R070 · Folding Steel-Leg Table",
    },
    description: {
      tr: "Rattan örgü dokulu polipropilen tabla ile katlanır metal ayak mekanizmasını birleştiren Metal Ayaklı Rattan Masa, 7.10 kg hafif yapısı ve katlanabilir depolama avantajıyla 40' HC konteynere 1.000 adet yüklenebilir.",
      en: "Pairing a woven rattan-textured polypropylene top with folding tubular metal legs, this 7.10 kg table folds flat for rapid event setup and fits 1,000 units per 40' HC container.",
    },
    material: {
      tr: "UV-8 Rattan Polipropilen Tabla + Katlanır Metal Ayak",
      en: "UV-8 Rattan Polypropylene Top + Folding Metal Legs",
    },
    applications: {
      tr: "Kafeler, Piknik & Kamp Alanları, Etkinlik & Balkonlar",
      en: "Cafés, Picnic & Outdoor Events, Balconies",
    },
    packaging: {
      tr: "Katlı paket · 20' DC: 500 / 40' HC: 1.000 Adet",
      en: "Folded flat pack · 20' DC: 500 / 40' HC: 1,000 pcs",
    },
    images: [
      "/images/catalog-2026/rattan-metal-table-dark.webp",
      "/images/catalog-2026/rattan-metal-table-70x120.webp",
      "/images/catalog-2026/rattan-metal-table-detail.webp",
    ],
    colors: [
      COLORS.white,
      COLORS.anthracite,
      COLORS.red,
      COLORS.blue,
      COLORS.green,
      COLORS.teak,
    ],
    specs: {
      widthCm: 120,
      depthCm: 70,
      heightCm: 75,
      dimensionsLabel: "120 × 70 × 75 cm",
      weightKg: "7.10 kg",
      enduranceKg: "160 kg",
      stackQty: "Foldable",
      container20Dc: "500",
      container40Hc: "1,000",
      truckCapacity: "1,150",
      cbm: "0.067 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-TM21",
    slug: "volo-table-70x120",
    categorySlug: "tables",
    name: {
      tr: "Volo Metal Ayaklı Masa 70×120",
      en: "Volo Table 70×120",
    },
    subtitle: {
      tr: "Sayfa 102 · Kod: SPT-M021 · Desenli Katlanır Metal Ayaklı",
      en: "Page 102 · Ref: SPT-M021 · Folding Metal-Leg Table",
    },
    description: {
      tr: "Düz geometrik desenli pratik temizlenebilir tabla ve sağlam katlanır metal ayaklı Volo 70×120 Masa, kafeterya, kantin ve açık hava yemek alanları için ekonomik ve dayanıklı bir seçenektir.",
      en: "Equipped with a geometric-ribbed wipe-clean polypropylene tabletop and folding steel under-frame, the Volo 70×120 Table serves cafeterias, street cafés, and event patios.",
    },
    material: {
      tr: "UV-8 Polipropilen Tabla + Katlanır Çelik Ayak",
      en: "UV-8 Polypropylene Top + Folding Steel Legs",
    },
    applications: {
      tr: "Kafeteryalar, Açık Hava Etkinlikleri, Bahçeler",
      en: "Cafeterias, Outdoor Events, Gardens",
    },
    packaging: {
      tr: "Tekli kutu · 20' DC: 430 / 40' HC: 860 Adet",
      en: "Individual box · 20' DC: 430 / 40' HC: 860 pcs",
    },
    images: ["/images/catalog-2026/volo-table-70x120.webp"],
    colors: [COLORS.red, COLORS.blue, COLORS.green, COLORS.white, COLORS.anthracite],
    specs: {
      widthCm: 120,
      depthCm: 70,
      heightCm: 75,
      dimensionsLabel: "120 × 70 × 75 cm",
      weightKg: "7.80 kg",
      enduranceKg: "130 kg",
      stackQty: "1 / Box",
      container20Dc: "430",
      container40Hc: "860",
      truckCapacity: "1,000",
      cbm: "0.078 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-TM30",
    slug: "volo-table-80x80",
    categorySlug: "tables",
    name: {
      tr: "Volo 2 Kare Masa 80×80",
      en: "Volo 2 Table 80×80",
    },
    subtitle: {
      tr: "Sayfa 106 · Kod: SPT-M030 · Katlanır Metal Ayaklı Kare Bistro",
      en: "Page 106 · Ref: SPT-M030 · Folding Metal-Leg Square Bistro",
    },
    description: {
      tr: "80×80 cm kare ölçüsü, 6.50 kg ağırlığı ve katlanabilir metal ayak yapısıyla Volo 2 Bistro Masa, dar teraslarda ve hızlı kurulum gerektiren kafe alanlarında yer tasarrufu sağlar.",
      en: "Compact 80×80 cm square bistro table weighing 6.50 kg with folding tubular metal legs for rapid terrace deployment and effortless off-season storage.",
    },
    material: {
      tr: "UV-8 Polipropilen Tabla + Katlanır Metal Ayak",
      en: "UV-8 Polypropylene Top + Folding Metal Legs",
    },
    applications: {
      tr: "Balkonlar, Küçük Kafe Terasları, Kamp & Bahçe",
      en: "Balconies, Compact Café Patios, Gardens",
    },
    packaging: {
      tr: "Katlı kutu · 20' DC: 400 / 40' HC: 800 Adet",
      en: "Folded carton · 20' DC: 400 / 40' HC: 800 pcs",
    },
    images: ["/images/catalog-2026/volo-table-80x80.webp"],
    colors: [COLORS.green, COLORS.white, COLORS.red, COLORS.blue, COLORS.anthracite],
    specs: {
      widthCm: 80,
      depthCm: 80,
      heightCm: 70,
      dimensionsLabel: "80 × 80 × 70 cm",
      weightKg: "6.50 kg",
      enduranceKg: "130 kg",
      stackQty: "1 / Box",
      container20Dc: "400",
      container40Hc: "800",
      truckCapacity: "950",
      cbm: "0.084 m³",
      cadProfile: "table-square",
    },
  },

  // =========================================================================
  // 04. TABLE & CHAIR DINING SETS (Pages 46-53 Bamboo Set, 56-61 Vector Set)
  // =========================================================================
  {
    sku: "ACL-B90",
    slug: "bamboo-set-90x90",
    categorySlug: "dining-sets",
    name: {
      tr: "Bamboo Set 90×90 (Masa + 4 Koltuk)",
      en: "Bamboo Set 90×90 (Table + 4 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 46–50 · Kod: SPS-B020 · 90×90 Masa + 4× Bambo Koltuk",
      en: "Pages 46–50 · Ref: SPS-B020 · 90×90 Table + 4× Bambo Armchairs",
    },
    description: {
      tr: "400 kg yük dayanımlı 90×90 cm kare rattan masa ile 4 adet 200 kg dayanımlı Bambo Rattan Koltuk'tan oluşan tam uyumlu bahçe ve teras yemek takımı.",
      en: "Coordinated outdoor dining set pairing our 400 kg-rated 90×90 cm square rattan table with four 200 kg-rated Bambo Armchairs.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen Tam Takım",
      en: "UV-8 Rattan-Molded Polypropylene Complete Set",
    },
    applications: {
      tr: "Villa Terasları, Restoran & Kafe Bahçeleri",
      en: "Villa Patios, Restaurant & Café Gardens",
    },
    packaging: {
      tr: "Masa: 20'DC 100 / 40'HC 200 · Koltuk: 20'DC 572 / 40'HC 1.144",
      en: "Table: 40'HC 200 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/bamboo-set-90x90.webp",
      "/images/catalog-2026/dining-set-beige-4-square.webp",
      "/images/catalog-2026/bambo-chair-pool.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 90,
      depthCm: 90,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "90×90×75 + 4× (63.2×64.1×81.7) cm",
      weightKg: "32.50 kg",
      enduranceKg: "400 / 200 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "100 (Tbl) / 572 (Chr)",
      container40Hc: "200 (Tbl) / 1,144 (Chr)",
      truckCapacity: "235 (Tbl) / 1,320 (Chr)",
      cbm: "0.355 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-B120",
    slug: "bamboo-set-70x120",
    categorySlug: "dining-sets",
    name: {
      tr: "Bamboo Set 70×120 (Masa + 4 Koltuk)",
      en: "Bamboo Set 70×120 (Table + 4 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 51 · Kod: SPS-B020 · 120×70 Masa + 4× Bambo Koltuk",
      en: "Page 51 · Ref: SPS-B020 · 120×70 Table + 4× Bambo Armchairs",
    },
    description: {
      tr: "120×70 cm dikdörtgen rattan masa ve 4 adet kavisli sırtlı Bambo Koltuk'tan oluşan Bamboo 70×120 Set, dikdörtgen balkon ve kafe oturum alanlarına kusursuz yerleşir.",
      en: "Pairing our 120×70 cm rectangular rattan table with four sculpted Bambo Armchairs for streamlined terrace and restaurant layouts.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Teraslar, Kafeler, Konut Bahçeleri",
      en: "Terraces, Cafés, Residential Gardens",
    },
    packaging: {
      tr: "Masa: 40'HC 220 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 220 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/bamboo-set-70x120.webp",
      "/images/catalog-2026/dining-set-anthracite-4.webp",
      "/images/catalog-2026/dining-set-brown-4.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 120,
      depthCm: 70,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "120×70×75 + 4× (63.2×64.1×81.7) cm",
      weightKg: "34.50 kg",
      enduranceKg: "400 / 200 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "110 (Tbl) / 572 (Chr)",
      container40Hc: "220 (Tbl) / 1,144 (Chr)",
      truckCapacity: "250 (Tbl) / 1,320 (Chr)",
      cbm: "0.345 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-B140",
    slug: "bamboo-set-80x140",
    categorySlug: "dining-sets",
    name: {
      tr: "Bamboo Set 80×140 (Masa + 6 Koltuk)",
      en: "Bamboo Set 80×140 (Table + 6 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 52 · Kod: SPS-B020 · 140×80 Masa + 6× Bambo Koltuk",
      en: "Page 52 · Ref: SPS-B020 · 140×80 Table + 6× Bambo Armchairs",
    },
    description: {
      tr: "500 kg taşıma kapasiteli 140×80 cm masa ve 6 adet Bambo Rattan Koltuk ile kalabalık aile yemekleri ve otel bahçe restoranları için tam takım çözüm.",
      en: "500 kg-rated 140×80 cm dining table combined with six Bambo Rattan Armchairs for family dining and hospitality venues.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Villa Bahçeleri, Tatil Köyleri, Restoranlar",
      en: "Villa Gardens, Resorts, Restaurants",
    },
    packaging: {
      tr: "Masa: 40'HC 140 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 140 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/bamboo-set-80x140.webp",
      "/images/catalog-2026/dining-set-anthracite-6.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 140,
      depthCm: 80,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "140×80×75 + 6× (63.2×64.1×81.7) cm",
      weightKg: "48.00 kg",
      enduranceKg: "500 / 200 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "70 (Tbl) / 572 (Chr)",
      container40Hc: "140 (Tbl) / 1,144 (Chr)",
      truckCapacity: "160 (Tbl) / 1,320 (Chr)",
      cbm: "0.530 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-B150",
    slug: "bamboo-set-90x150",
    categorySlug: "dining-sets",
    name: {
      tr: "Bamboo Set 90×150 (Masa + 6 Koltuk)",
      en: "Bamboo Set 90×150 (Table + 6 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 53 · Kod: SPS-B020 · 150×90 Masa + 6× Bambo Koltuk",
      en: "Page 53 · Ref: SPS-B020 · 150×90 Table + 6× Bambo Armchairs",
    },
    description: {
      tr: "600 kg yük kapasiteli 150×90 cm büyük yemek masası ve 6 adet Bambo Koltuk'tan oluşan Bamboo 90×150 Set, en geniş oturum konforunu sunar.",
      en: "Featuring our 600 kg-rated 150×90 cm dining table paired with six contoured Bambo Armchairs for maximum outdoor dining comfort.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Geniş Bahçe & Teraslar, Otel Açık Hava Restoranları",
      en: "Large Gardens & Terraces, Hotel Outdoor Restaurants",
    },
    packaging: {
      tr: "Masa: 40'HC 130 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 130 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/bamboo-set-90x150.webp",
      "/images/catalog-2026/dining-set-beige-6.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 150,
      depthCm: 90,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "150×90×75 + 6× (63.2×64.1×81.7) cm",
      weightKg: "51.00 kg",
      enduranceKg: "600 / 200 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "65 (Tbl) / 572 (Chr)",
      container40Hc: "130 (Tbl) / 1,144 (Chr)",
      truckCapacity: "152 (Tbl) / 1,320 (Chr)",
      cbm: "0.540 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-V90",
    slug: "vector-set-90x90",
    categorySlug: "dining-sets",
    name: {
      tr: "Vector Set 90×90 (Masa + 4 Koltuk)",
      en: "Vector Set 90×90 (Table + 4 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 56–58 · 90×90 Masa + 4× Vector Rattan Koltuk",
      en: "Pages 56–58 · 90×90 Table + 4× Vector Armchairs",
    },
    description: {
      tr: "400 kg dayanımlı 90×90 cm kare masa ve köşeli modern hatlara sahip 4 adet Vector Koltuk'tan oluşan, otel havuz başları ve bahçe terasları için tasarlanmış takım.",
      en: "Combining our 90×90 cm square rattan table with four upright Vector Armchairs for contemporary poolside and garden dining.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Havuz Terasları, Restoranlar, Villa Bahçeleri",
      en: "Poolside Patios, Restaurants, Villa Gardens",
    },
    packaging: {
      tr: "Masa: 40'HC 575 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 575 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/vector-set-90x90.webp",
      "/images/catalog-2026/vector-set-pool.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 90,
      depthCm: 90,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "90×90×75 + 4× (58×61.5×86.5) cm",
      weightKg: "34.50 kg",
      enduranceKg: "400 / 185 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "287 (Tbl) / 572 (Chr)",
      container40Hc: "575 (Tbl) / 1,144 (Chr)",
      truckCapacity: "650 (Tbl) / 1,320 (Chr)",
      cbm: "0.355 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-V120",
    slug: "vector-set-70x120",
    categorySlug: "dining-sets",
    name: {
      tr: "Vector Set 70×120 (Masa + 4 Koltuk)",
      en: "Vector Set 70×120 (Table + 4 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 59 · 120×70 Masa + 4× Vector Rattan Koltuk",
      en: "Page 59 · 120×70 Table + 4× Vector Armchairs",
    },
    description: {
      tr: "120×70 cm dikdörtgen rattan masa ve 4 adet Vector Koltuk'tan oluşan bu seri, ticari işletmelerde hem kompakt yerleşim hem de yüksek yük dayanımı sunar.",
      en: "120×70 cm rectangular rattan dining table paired with four Vector Armchairs, balancing compact terrace clearance with commercial durability.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Restoran Terasları, Balkonlar, Bahçeler",
      en: "Restaurant Patios, Balconies, Gardens",
    },
    packaging: {
      tr: "Masa: 40'HC 650 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 650 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/vector-set-70x120.webp",
      "/images/catalog-2026/dining-set-beige-4-rect.webp",
      "/images/catalog-2026/vector-set-pool.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 120,
      depthCm: 70,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "120×70×75 + 4× (58×61.5×86.5) cm",
      weightKg: "36.50 kg",
      enduranceKg: "400 / 185 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "325 (Tbl) / 572 (Chr)",
      container40Hc: "650 (Tbl) / 1,144 (Chr)",
      truckCapacity: "750 (Tbl) / 1,320 (Chr)",
      cbm: "0.345 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-V140",
    slug: "vector-set-80x140",
    categorySlug: "dining-sets",
    name: {
      tr: "Vector Set 80×140 (Masa + 6 Koltuk)",
      en: "Vector Set 80×140 (Table + 6 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 60 · 140×80 Masa + 6× Vector Rattan Koltuk",
      en: "Page 60 · 140×80 Table + 6× Vector Armchairs",
    },
    description: {
      tr: "500 kg taşıma kapasiteli 140×80 cm masa ve 6 adet Vector Rattan Koltuk ile tatil köyleri ve kalabalık teras yemek alanları için ideal set.",
      en: "500 kg-rated 140×80 cm dining table matched with six Vector Rattan Armchairs for hospitality resorts and residential dining gardens.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Bahçeler, Otel Restoranları, Verandalar",
      en: "Gardens, Hotel Restaurants, Verandas",
    },
    packaging: {
      tr: "Masa: 40'HC 390 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 390 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/vector-set-80x140.webp",
      "/images/catalog-2026/vector-set-pool.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 140,
      depthCm: 80,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "140×80×75 + 6× (58×61.5×86.5) cm",
      weightKg: "48.00 kg",
      enduranceKg: "500 / 200 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "200 (Tbl) / 572 (Chr)",
      container40Hc: "390 (Tbl) / 1,144 (Chr)",
      truckCapacity: "550 (Tbl) / 1,320 (Chr)",
      cbm: "0.530 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-V150",
    slug: "vector-set-90x150",
    categorySlug: "dining-sets",
    name: {
      tr: "Vector Set 90×150 (Masa + 6 Koltuk)",
      en: "Vector Set 90×150 (Table + 6 Chairs)",
    },
    subtitle: {
      tr: "Sayfa 61 · 150×90 Masa + 6× Vector Rattan Koltuk",
      en: "Page 61 · 150×90 Table + 6× Vector Armchairs",
    },
    description: {
      tr: "600 kg taşıma kapasiteli 150×90 cm masa ve 6 adet Vector Koltuk'tan oluşan büyük ölçekli dış mekan yemek grubu.",
      en: "Full-scale 6-seater outdoor dining ensemble featuring our 600 kg-rated 150×90 cm table and six Vector Armchairs.",
    },
    material: {
      tr: "UV-8 Rattan Dokulu Polipropilen",
      en: "UV-8 Rattan-Molded Polypropylene",
    },
    applications: {
      tr: "Villa Bahçeleri, Otel Terasları, Büyük Verandalar",
      en: "Villa Gardens, Resort Terraces, Large Verandas",
    },
    packaging: {
      tr: "Masa: 40'HC 375 Adet · Koltuk: 40'HC 1.144 Adet",
      en: "Table: 40'HC 375 pcs · Chair: 40'HC 1,144 pcs",
    },
    images: [
      "/images/catalog-2026/vector-set-90x150.webp",
      "/images/catalog-2026/vector-set-pool.webp",
    ],
    colors: [COLORS.white, COLORS.grey, COLORS.brown, COLORS.cappuccino],
    specs: {
      widthCm: 150,
      depthCm: 90,
      heightCm: 75,
      seatHeightCm: 45,
      dimensionsLabel: "150×90×75 + 6× (58×61.5×86.5) cm",
      weightKg: "54.00 kg",
      enduranceKg: "600 / 200 kg",
      stackQty: "22 (Chairs)",
      container20Dc: "190 (Tbl) / 572 (Chr)",
      container40Hc: "375 (Tbl) / 1,144 (Chr)",
      truckCapacity: "525 (Tbl) / 1,320 (Chr)",
      cbm: "0.540 m³",
      cadProfile: "table-rect",
    },
  },

  // =========================================================================
  // 05. SUN LOUNGERS (Pages 42 Florida, 43-44 Ocean)
  // =========================================================================
  {
    sku: "ACL-L401",
    slug: "florida-sunlounger",
    categorySlug: "sun-loungers",
    name: {
      tr: "Florida Havuz & Plaj Şezlongu",
      en: "Florida Sunlounger",
    },
    subtitle: {
      tr: "Sayfa 42 · 5 Kademeli Sırt Ayarlı · Gizli Tekerlekli",
      en: "Page 42 · 5-Position Recline · Concealed Transport Wheels",
    },
    description: {
      tr: "Güneşlenme konforu için ergonomik formda geliştirilen Florida Şezlong; 5 kademeli sırt ayarı, zemin koruyucu ayak pabuçları ve kolay taşıma sağlayan 2 adet gizli arka tekerleğe sahiptir. Klor ve tuzlu suya dayanıklıdır.",
      en: "Designed for all-day sunbathing comfort, the Florida Sunlounger features a 5-position reclining backrest, protective non-slip feet, and two concealed rear wheels for effortless repositioning.",
    },
    material: {
      tr: "Klor ve UV-8 Dayanımlı Orijinal Polipropilen",
      en: "Chlorine & UV-8 Resistant Virgin Polypropylene",
    },
    applications: {
      tr: "Otel Havuzları, Plaj İşletmeleri, Beach Club & Spa",
      en: "Hotel Pools, Beach Resorts, Spa Terraces",
    },
    packaging: {
      tr: "18'li koruyucu palet istifi",
      en: "18-unit palletized stack",
    },
    images: [
      "/images/catalog-2026/florida-hotel-pool.webp",
      "/images/catalog-2026/florida-deck.webp",
    ],
    colors: [COLORS.blueWhite, COLORS.white, COLORS.grey],
    specs: {
      widthCm: 71,
      depthCm: 192,
      heightCm: 35,
      seatHeightCm: 35,
      dimensionsLabel: "192 × 71 × 35 cm",
      weightKg: "10.80 kg",
      enduranceKg: "180 kg",
      stackQty: "18",
      container20Dc: "228",
      container40Hc: "520",
      truckCapacity: "610",
      cbm: "0.130 m³",
      cadProfile: "lounger",
    },
  },
  {
    sku: "ACL-L402",
    slug: "ocean-sunlounger",
    categorySlug: "sun-loungers",
    name: {
      tr: "Ocean Şezlong",
      en: "Ocean Sunlounger",
    },
    subtitle: {
      tr: "Sayfa 43–44 · Entegre Kolçaklı & Yüksek Şasili Resort Şezlongu",
      en: "Pages 43–44 · Integrated Armrest Resort Sunlounger",
    },
    description: {
      tr: "Güçlendirilmiş yan şasi hatları, pürüzsüz yatay konfor yüzeyi ve 5 kademeli ayarlanabilir sırt mekanizmasıyla Ocean Şezlong, yoğun sezonluk otel ve havuz operasyonları için üretilmiştir.",
      en: "Engineered with sculpted side rails, high ground clearance, and a 5-step reclining slatted backrest, the Ocean Sunlounger endures high-turnover commercial pool and beach club service.",
    },
    material: {
      tr: "Yüksek Yoğunluklu UV-8 Polipropilen",
      en: "High-Density UV-8 Polypropylene",
    },
    applications: {
      tr: "Tatil Köyleri, Su Parkları, Havuz Başları",
      en: "Holiday Villages, Aqua Parks, Resort Decks",
    },
    packaging: {
      tr: "16'lı ihracat palet istifi",
      en: "16-unit export pallet stack",
    },
    images: [
      "/images/catalog-2026/ocean-lounger.webp",
      "/images/catalog-2026/ocean-lounger-alt.webp",
    ],
    colors: [COLORS.white, COLORS.cappuccino, COLORS.anthracite],
    specs: {
      widthCm: 74,
      depthCm: 195,
      heightCm: 36,
      seatHeightCm: 36,
      dimensionsLabel: "195 × 74 × 36 cm",
      weightKg: "11.60 kg",
      enduranceKg: "180 kg",
      stackQty: "16",
      container20Dc: "210",
      container40Hc: "480",
      truckCapacity: "560",
      cbm: "0.140 m³",
      cadProfile: "lounger",
    },
  },

  // =========================================================================
  // 06. EVENT & BANQUET CHAIRS (Page 91 Zanobia & Sydney, Page 93 Emilia & Venisya)
  // =========================================================================
  {
    sku: "ACL-V019",
    slug: "zanobia-banquet-chair",
    categorySlug: "event-chairs",
    name: {
      tr: "Zanobia Napolyon Davet Sandalyesi",
      en: "Zanobia Chiavari Event Chair",
    },
    subtitle: {
      tr: "Sayfa 91 · Kod: SPC-V019 · 16 İstifli · 40' HC: 1.632 Adet",
      en: "Page 91 · Ref: SPC-V019 · 16-Stack · 1,632 pcs / 40' HC",
    },
    description: {
      tr: "Klasik Napolyon (Chiavari) formunu tek parça darbe dayanımlı reçine gövdeyle birleştiren Zanobia Sandalye, 160 kg taşıma kapasitesi ve boya/cila gerektirmeyen homojen rengiyle düğün ve banket filolarının vazgeçilmezidir.",
      en: "Blending timeless Chiavari elegance with impact-resistant resin molding tested to 160 kg, the Zanobia Chair requires zero repainting and stacks 16 high for event rental fleets.",
    },
    material: {
      tr: "Homojen Renkli UV-8 Polipropilen Reçine",
      en: "Through-Colored UV-8 Polypropylene Resin",
    },
    applications: {
      tr: "Kır Düğünleri, Balo Salonları, Açık Hava Resepsiyonları",
      en: "Outdoor Weddings, Ballroom Banquets, Event Rentals",
    },
    packaging: {
      tr: "İstif: 16 adet · 20' DC: 816 / 40' HC: 1.632 Adet",
      en: "16 pcs per stack · 20' DC: 816 / 40' HC: 1,632 pcs",
    },
    images: ["/images/catalog-2026/zanobia-chair.webp"],
    colors: [COLORS.black, COLORS.gold, COLORS.white, COLORS.grey],
    specs: {
      widthCm: 49.7,
      depthCm: 41.2,
      heightCm: 89,
      seatHeightCm: 45,
      dimensionsLabel: "49.7 × 41.2 × 89 cm",
      weightKg: "3.50 kg",
      enduranceKg: "160 kg",
      stackQty: "16",
      container20Dc: "816",
      container40Hc: "1,632",
      truckCapacity: "1,824",
      cbm: "0.041 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-V021",
    slug: "sydney-crossback-chair",
    categorySlug: "event-chairs",
    name: {
      tr: "Sydney Cross-Back Davet Sandalyesi",
      en: "Sydney Cross-Back Event Chair",
    },
    subtitle: {
      tr: "Sayfa 91 · Kod: SPC-V021 · Çapraz Sırtlı Banket Sandalyesi",
      en: "Page 91 · Ref: SPC-V021 · Cross-Back Banquet Chair",
    },
    description: {
      tr: "Çapraz X sırt detayıyla rustik ve modern davet konseptlerine uyum sağlayan Sydney Sandalyesi, 3.50 kg ağırlığında olup 160 kg yük taşır ve 16 adet üst üste istiflenir.",
      en: "Featuring an architectural X-cross backrest ideal for garden weddings and upscale bistro receptions, the 3.50 kg Sydney Chair holds 160 kg and stacks 16 high.",
    },
    material: {
      tr: "UV-8 Polipropilen Reçine",
      en: "UV-8 Polypropylene Resin",
    },
    applications: {
      tr: "Kır Düğünleri, Davet Bahçeleri, Kafe & Bistro",
      en: "Garden Weddings, Reception Venues, Bistro Dining",
    },
    packaging: {
      tr: "İstif: 16 adet · 20' DC: 816 / 40' HC: 1.632 Adet",
      en: "16 pcs per stack · 20' DC: 816 / 40' HC: 1,632 pcs",
    },
    images: ["/images/catalog-2026/sydney-chair.webp"],
    colors: [COLORS.black, COLORS.cappuccino, COLORS.white, COLORS.grey],
    specs: {
      widthCm: 50.4,
      depthCm: 41.8,
      heightCm: 88,
      seatHeightCm: 45,
      dimensionsLabel: "50.4 × 41.8 × 88 cm",
      weightKg: "3.50 kg",
      enduranceKg: "160 kg",
      stackQty: "16",
      container20Dc: "816",
      container40Hc: "1,632",
      truckCapacity: "1,824",
      cbm: "0.041 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-V022",
    slug: "emilia-royal-event-chair",
    categorySlug: "event-chairs",
    name: {
      tr: "Emilia Royal Davet Sandalyesi",
      en: "Emilia Royal Banquet Chair",
    },
    subtitle: {
      tr: "Sayfa 93 · Kod: SPC-V022 · 92.3 cm Taç Sırtlı Banket Modeli",
      en: "Page 93 · Ref: SPC-V022 · 92.3 cm Crown-Back Ceremony Chair",
    },
    description: {
      tr: "Dekoratif taç sırt formu ve 92.3 cm zarif yüksekliğiyle VIP protokol ve düğün masaları için tasarlanan Emilia Sandalye, 40' HC konteynerde 1.632 adet kapasiteye sahiptir.",
      en: "Crafted with an ornate crown-profile backrest at 92.3 cm height for gala weddings and VIP banquets, loading 1,632 chairs per 40' HC container.",
    },
    material: {
      tr: "Homojen Renkli UV-8 Polipropilen Reçine",
      en: "Through-Colored UV-8 Polypropylene Resin",
    },
    applications: {
      tr: "Düğün Salonları, Protokol Davetleri, Otel Balo Alanları",
      en: "Wedding Venues, Gala Banquets, Hotel Ballrooms",
    },
    packaging: {
      tr: "İstif: 16 adet · 20' DC: 816 / 40' HC: 1.632 Adet",
      en: "16 pcs per stack · 20' DC: 816 / 40' HC: 1,632 pcs",
    },
    images: ["/images/catalog-2026/emilia-chair.webp"],
    colors: [COLORS.black, COLORS.gold, COLORS.white],
    specs: {
      widthCm: 54.2,
      depthCm: 42.6,
      heightCm: 92.3,
      seatHeightCm: 45,
      dimensionsLabel: "54.2 × 42.6 × 92.3 cm",
      weightKg: "3.50 kg",
      enduranceKg: "160 kg",
      stackQty: "16",
      container20Dc: "816",
      container40Hc: "1,632",
      truckCapacity: "1,824",
      cbm: "0.041 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-V023",
    slug: "venisya-banquet-chair",
    categorySlug: "event-chairs",
    name: {
      tr: "Venisya Davet Sandalyesi",
      en: "Venisya Banquet Chair",
    },
    subtitle: {
      tr: "Sayfa 93 · Dikey Tornalı Sırtlı Banket ve Kır Düğünü Sandalyesi",
      en: "Page 93 · Spindle-Back Reception & Wedding Chair",
    },
    description: {
      tr: "Dikey tornalı klasik sırt çubuklarıyla estetik davet sunumu sağlayan Venisya Sandalye, 160 kg yük taşıma kapasitesi ve kolay temizlenen parlak/mat yüzeyiyle organizasyon firmaları için idealdir.",
      en: "Distinguished by classical vertical spindle detailing and a 160 kg load rating, the Venisya Chair is purpose-built for high-turnover event rentals and garden ceremonies.",
    },
    material: {
      tr: "UV-8 Polipropilen Reçine",
      en: "UV-8 Polypropylene Resin",
    },
    applications: {
      tr: "Kır Düğünleri, Otel Banketleri, Açık Hava Törenleri",
      en: "Garden Weddings, Hotel Banquets, Outdoor Ceremonies",
    },
    packaging: {
      tr: "İstif: 16 adet · 20' DC: 816 / 40' HC: 1.632 Adet",
      en: "16 pcs per stack · 20' DC: 816 / 40' HC: 1,632 pcs",
    },
    images: ["/images/catalog-2026/venisya-chair.webp"],
    colors: [COLORS.black, COLORS.gold, COLORS.white],
    specs: {
      widthCm: 50.4,
      depthCm: 41.8,
      heightCm: 88,
      seatHeightCm: 45,
      dimensionsLabel: "50.4 × 41.8 × 88 cm",
      weightKg: "3.50 kg",
      enduranceKg: "160 kg",
      stackQty: "16",
      container20Dc: "816",
      container40Hc: "1,632",
      truckCapacity: "1,824",
      cbm: "0.041 m³",
      cadProfile: "armless",
    },
  },

  // =========================================================================
  // 07. GARDEN SWINGS (Pages 124-137: Nara, Anita, Zumurud, Vektorya)
  // =========================================================================
  {
    sku: "ACL-WN30",
    slug: "nara-swing",
    categorySlug: "swings",
    featuredTabOrder: 4,
    name: {
      tr: "Nara Bahçe Salıncağı",
      en: "Nara Garden Swing",
    },
    subtitle: {
      tr: "Sayfa 126–128 · Kod: SPW-N030 · Tekli Koza Asma Salıncak",
      en: "Pages 126–128 · Ref: SPW-N030 · Single Cocoon Hanging Swing",
    },
    description: {
      tr: "Geniş yuvarlak rattan sepeti, güçlendirilmiş çelik askı borusu ve kalın kapitoneli minderiyle Nara Salıncak; 150 kg taşıma kapasitesi ve 36.5 kg toplam ağırlığıyla hem bahçelerde hem de geniş balkonlarda konforlu dinlenme alanı yaratır.",
      en: "Built with a generous round woven rattan cocoon basket, heavy steel suspension stand, and thick tufted cushion rated to 150 kg static load—ideal for gardens, patios, and hotel balconies.",
    },
    material: {
      tr: "UV Dayanımlı Örme Rattan Sepet + Elektrostatik Boyalı Çelik Ayak + Minder",
      en: "UV-Resistant Rattan Basket + Powder-Coated Steel Frame + Outdoor Cushion",
    },
    applications: {
      tr: "Bahçeler, Villa Terasları, Otel Oda Balkonları, Kış Bahçeleri",
      en: "Gardens, Villa Terraces, Resort Balconies, Sunrooms",
    },
    packaging: {
      tr: "Demonte koruyucu ihracat ambalajı · Tır/Konteyner: 126 Adet",
      en: "Knock-down export packing · Shipment: 126 pcs",
    },
    images: [
      "/images/catalog-2026/nara-swing-garden.webp",
      "/images/catalog-2026/nara-swing-indoor.webp",
    ],
    colors: [COLORS.cappuccino, COLORS.brown, COLORS.anthracite],
    specs: {
      widthCm: 105,
      depthCm: 70,
      heightCm: 130,
      dimensionsLabel: "Sepet: 105 × 70 × 130 cm",
      weightKg: "36.50 kg",
      enduranceKg: "150 kg",
      stackQty: "KD Frame",
      container20Dc: "62",
      container40Hc: "126",
      truckCapacity: "150",
      cbm: "0.520 m³",
      cadProfile: "swing",
    },
  },
  {
    sku: "ACL-WA40",
    slug: "anita-swing",
    categorySlug: "swings",
    name: {
      tr: "Anita Koza Bahçe Salıncağı",
      en: "Anita Cocoon Swing",
    },
    subtitle: {
      tr: "Sayfa 129–133 · Kod: SPW-A040 · 150 kg Dayanımlı Yeni Seri",
      en: "Pages 129–133 · Ref: SPW-A040 · 150 kg Rated Lounge Swing",
    },
    description: {
      tr: "Damla formlu modern rattan sepeti ve dengeli dairesel çelik tabanıyla Anita Salıncak, 36.4 kg toplam ağırlık (21.6 kg gövde + 14.8 kg aksesuar) ve 150 kg taşıma kapasitesi sunar.",
      en: "Featuring a sleek teardrop woven basket on a wide circular steel base, the Anita Swing weighs 36.4 kg with a 150 kg load capacity and ships 150 units per full load.",
    },
    material: {
      tr: "UV Rattan Örgü + Çelik Taşıyıcı Konstrüksiyon + Yıkanabilir Minder",
      en: "UV Rattan Weave + Steel Suspension Stand + Washable Cushion",
    },
    applications: {
      tr: "Havuz Kenarı Lounge, Bahçeler, Teraslar, Kış Bahçeleri",
      en: "Poolside Lounges, Gardens, Terraces, Sunrooms",
    },
    packaging: {
      tr: "Sevkiyat Kapasitesi: 150 Adet (21.6 kg hammadde / 14.8 kg aksesuar)",
      en: "Shipping Qty: 150 pcs (21.6 kg basket / 14.8 kg hardware)",
    },
    images: [
      "/images/catalog-2026/anita-swing-terrace.webp",
      "/images/catalog-2026/anita-swing-pool.webp",
      "/images/catalog-2026/anita-swing-black.webp",
      "/images/catalog-2026/anita-swing-natural.webp",
    ],
    colors: [COLORS.black, COLORS.cappuccino, COLORS.brown, COLORS.oliveGreen],
    specs: {
      widthCm: 105,
      depthCm: 70,
      heightCm: 130,
      dimensionsLabel: "Sepet: 105 × 70 × 130 cm",
      weightKg: "36.40 kg",
      enduranceKg: "150 kg",
      stackQty: "KD Frame",
      container20Dc: "72",
      container40Hc: "150",
      truckCapacity: "175",
      cbm: "0.450 m³",
      cadProfile: "swing",
    },
  },
  {
    sku: "ACL-WZ10",
    slug: "zumurud-double-swing",
    categorySlug: "swings",
    name: {
      tr: "Zümrüt Çift Kişilik Bahçe Salıncağı",
      en: "Zumurud Double Garden Swing",
    },
    subtitle: {
      tr: "Sayfa 134–135 · Kod: SPW-Z010 · 2 Kişilik Çift Askılı Koza",
      en: "Pages 134–135 · Ref: SPW-Z010 · 2-Seater Twin-Chain Swing",
    },
    description: {
      tr: "İki kişinin yan yana rahatça oturabileceği ekstra geniş rattan sepet ve çift zincirli dengeli askı sistemiyle Zümrüt Çift Kişilik Salıncak, 51.5 kg ağır hizmet konstrüksiyonuna sahiptir.",
      en: "Designed for two-person lounging with a wide double cocoon basket and twin-chain balanced suspension, the Zumurud Double Swing boasts heavy-duty 51.5 kg construction.",
    },
    material: {
      tr: "Kalın UV Rattan Örgü + Çift Askılı Çelik Gövde + 2 Kişilik Minder",
      en: "Heavy UV Rattan Weave + Dual-Chain Steel Stand + Double Cushion",
    },
    applications: {
      tr: "Resort & Otel Villaları, Geniş Bahçeler, Deniz Manzaralı Teraslar",
      en: "Resort Villas, Large Gardens, Waterfront Terraces",
    },
    packaging: {
      tr: "Koruyucu çift oluklu ihracat paketi",
      en: "Reinforced export knock-down packaging",
    },
    images: ["/images/catalog-2026/zumurud-double-swing.webp"],
    colors: [COLORS.cappuccino, COLORS.grey, COLORS.brown],
    specs: {
      widthCm: 145,
      depthCm: 78,
      heightCm: 135,
      dimensionsLabel: "145 × 78 × 135 cm (2 Kişilik)",
      weightKg: "51.50 kg",
      enduranceKg: "240 kg",
      stackQty: "KD Frame",
      container20Dc: "42",
      container40Hc: "90",
      truckCapacity: "110",
      cbm: "0.740 m³",
      cadProfile: "swing",
    },
  },
  {
    sku: "ACL-WV50",
    slug: "vektorya-swing",
    categorySlug: "swings",
    name: {
      tr: "Vektorya Koza Salıncak",
      en: "Vektorya Cocoon Swing",
    },
    subtitle: {
      tr: "Sayfa 136–137 · Kod: SPW-V050 · 205 cm Çelik Kuleli Yeni Model",
      en: "Pages 136–137 · Ref: SPW-V050 · 205 cm Tall-Frame Swing",
    },
    description: {
      tr: "180 × 110 × 205 cm geniş ayak açıklığına sahip 32.7 kg hafifletilmiş çelik gövdesi ve 75 × 120 × 105 cm ergonomik sepet kafesiyle Vektorya Salıncak, havuz başı ve bahçelerde maksimum salınım konforu sağlar.",
      en: "Featuring a 180 × 110 × 205 cm sweeping arch frame and a 75 × 120 × 105 cm deep woven cage at 32.7 kg total weight, the Vektorya Swing delivers effortless poolside relaxation.",
    },
    material: {
      tr: "UV Rattan Kafes (21.2 kg) + Çelik Gövde & Aksesuar (10.3 kg)",
      en: "UV Rattan Cage (21.2 kg) + Steel Stand & Hardware (10.3 kg)",
    },
    applications: {
      tr: "Havuz Başları, Otel Bahçeleri, Balkon & Teraslar",
      en: "Pool Decks, Hotel Gardens, Balconies & Terraces",
    },
    packaging: {
      tr: "Sevkiyat Kapasitesi: 150 Adet",
      en: "Shipping Qty: 150 pcs",
    },
    images: [
      "/images/catalog-2026/vektorya-swing-pool.webp",
      "/images/catalog-2026/swings-category-cover.webp",
    ],
    colors: [COLORS.brown, COLORS.cappuccino, COLORS.anthracite],
    specs: {
      widthCm: 110,
      depthCm: 180,
      heightCm: 205,
      dimensionsLabel: "Gövde: 180×110×205 · Sepet: 75×120×105 cm",
      weightKg: "32.70 kg",
      enduranceKg: "150 kg",
      stackQty: "KD Frame",
      container20Dc: "72",
      container40Hc: "150",
      truckCapacity: "175",
      cbm: "0.450 m³",
      cadProfile: "swing",
    },
  },
  // =========================================================================
  // NEW PRODUCTS ADDED FROM AÇELYA 2026 COLLECTION ASSETS
  // =========================================================================
  {
    sku: "ACL-UZG",
    slug: "uzungol-armchair",
    categorySlug: "chairs",
    name: {
      tr: "New Uzungöl Koltuk (Kollu & Kolsuz)",
      en: "New Uzungol Armchair & Side Chair",
    },
    subtitle: {
      tr: "Yeni Seri · Yatay Çıtır Sırtlı Kollu ve Kolsuz Seçenekli",
      en: "New Series · Horizontal-Slatted Armchair & Armless Variants",
    },
    description: {
      tr: "Yatay havalandırmalı sırt ergonomisi, ergonomik oturum eğimi ve kollu/kolsuz opsiyonlarıyla New Uzungöl Koltuk; göl, teras ve bahçe mekanları için UV-8 korumalı polipropilenden üretilmiştir.",
      en: "Featuring breathable horizontal backrest slats with matching armed and armless configurations, the New Uzungol Chair brings UV-8 weather durability to lakeside terraces, cafés, and gardens.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Kafe, Restoran, Bahçe ve Teras Oturumları",
      en: "Cafés, Restaurants, Gardens & Terrace Dining",
    },
    packaging: {
      tr: "İstifli ihracat paleti ve streç koruma",
      en: "Stacked export pallet with stretch wrap protection",
    },
    images: [
      "/images/catalog-2026/uzungol-kollu.webp",
      "/images/catalog-2026/uzungol-kolsuz.webp",
    ],
    colors: [COLORS.oliveGreen, COLORS.white, COLORS.anthracite],
    specs: {
      widthCm: 56,
      depthCm: 55,
      heightCm: 83,
      seatHeightCm: 45,
      dimensionsLabel: "56 × 55 × 83 cm",
      weightKg: "3.90 kg",
      enduranceKg: "180 kg",
      stackQty: "20",
      container20Dc: "540",
      container40Hc: "1,220",
      truckCapacity: "1,400",
      cbm: "0.055 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-ZGM",
    slug: "zeugma-armchair",
    categorySlug: "chairs",
    name: {
      tr: "New Zeugma Koltuk (Kollu & Kolsuz)",
      en: "New Zeugma Armchair & Side Chair",
    },
    subtitle: {
      tr: "Yeni Seri · Dikey Kemer Sırtlı Kollu ve Kolsuz Tasarım",
      en: "New Series · Arched Vertical-Slat Armchair & Armless Chair",
    },
    description: {
      tr: "Yumuşak kemer hatlı dikey ızgara sırt yapısıyla hem kollu hem kolsuz üretilen New Zeugma Koltuk, hafif ve yüksek dayanımlı gövdesiyle sahil ve şehir içi işletmelere uzun ömürlü konfor sunar.",
      en: "Combining a gentle arched vertical-slat silhouette in both armed and armless editions, the New Zeugma Chair offers lightweight durability for hospitality decks and patios.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Sahil Kafeleri, Otel Balkonları & Restoranlar",
      en: "Coastal Cafés, Hotel Balconies & Bistros",
    },
    packaging: {
      tr: "20'li istifli koruyucu ambalaj",
      en: "20-unit stacked protective packaging",
    },
    images: [
      "/images/catalog-2026/zeugma-kollu.webp",
      "/images/catalog-2026/zeugma-kolsuz.webp",
    ],
    colors: [COLORS.oliveGreen, COLORS.white, COLORS.cappuccino, COLORS.anthracite],
    specs: {
      widthCm: 55,
      depthCm: 54,
      heightCm: 82,
      seatHeightCm: 45,
      dimensionsLabel: "55 × 54 × 82 cm",
      weightKg: "3.70 kg",
      enduranceKg: "175 kg",
      stackQty: "22",
      container20Dc: "600",
      container40Hc: "1,340",
      truckCapacity: "1,520",
      cbm: "0.052 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-VND",
    slug: "venedik-armchair",
    categorySlug: "chairs",
    name: {
      tr: "New Venedik Koltuk (Kollu & Kolsuz)",
      en: "New Venedik Armchair & Side Chair",
    },
    subtitle: {
      tr: "Yeni Seri · Modern Yuvarlak Hatlı Kafe & Bahçe Koltuğu",
      en: "New Series · Rounded-Back Café & Terrace Chair",
    },
    description: {
      tr: "Kavisli sırt penceresi ve güçlü monoblok ayak geometrisiyle öne çıkan New Venedik Koltuk, kollu ve kolsuz versiyonlarıyla dar alanlarda yüksek oturum konforu sağlar.",
      en: "Built with a curved slatted backrest and sturdy monoblock legs in both armed and armless models, the New Venedik Chair delivers compact comfort for terraces and cafés.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Kafe, Pastane, Balkon ve Teraslar",
      en: "Cafés, Patisseries, Balconies & Terraces",
    },
    packaging: {
      tr: "22'li istifli ihracat paketi",
      en: "22-unit stacked export pack",
    },
    images: [
      "/images/catalog-2026/venedik-kollu.webp",
      "/images/catalog-2026/venedik-kolsuz.webp",
    ],
    colors: [COLORS.gold, COLORS.white, COLORS.anthracite],
    specs: {
      widthCm: 54,
      depthCm: 53,
      heightCm: 81,
      seatHeightCm: 45,
      dimensionsLabel: "54 × 53 × 81 cm",
      weightKg: "3.50 kg",
      enduranceKg: "170 kg",
      stackQty: "22",
      container20Dc: "640",
      container40Hc: "1,400",
      truckCapacity: "1,600",
      cbm: "0.049 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-TRZ",
    slug: "tarz-armless-chair",
    categorySlug: "chairs",
    name: {
      tr: "New Tarz Kolsuz Sandalye",
      en: "New Tarz Armless Chair",
    },
    subtitle: {
      tr: "Yeni Seri · Yüksek Sırtlı Dikey Çizgili Bistro Sandalyesi",
      en: "New Series · High-Back Ribbed Bistro Chair",
    },
    description: {
      tr: "Yekpare dikey nervürlü yüksek sırt tasarımıyla masa altına tam giren New Tarz Kolsuz Sandalye, şık kafe ve restoran oturma düzenleri için geliştirilmiştir.",
      en: "Featuring full-height ribbed vertical lines in a space-saving armless footprint, the New Tarz Chair slides neatly under dining and café tables.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Kafe, Restoran, Yemekhane & Teraslar",
      en: "Cafés, Restaurants, Dining Halls & Patios",
    },
    packaging: {
      tr: "26'lı yüksek istif ambalajı",
      en: "26-high stacked export pack",
    },
    images: ["/images/catalog-2026/tarz-kolsuz.webp"],
    colors: [COLORS.teak, COLORS.anthracite, COLORS.white, COLORS.cappuccino],
    specs: {
      widthCm: 46,
      depthCm: 52,
      heightCm: 84,
      seatHeightCm: 45,
      dimensionsLabel: "46 × 52 × 84 cm",
      weightKg: "3.30 kg",
      enduranceKg: "165 kg",
      stackQty: "26",
      container20Dc: "820",
      container40Hc: "1,780",
      truckCapacity: "2,050",
      cbm: "0.042 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-IST",
    slug: "istanbul-bambu-armchair",
    categorySlug: "chairs",
    name: {
      tr: "New İstanbul Bambu Koltuk",
      en: "New Istanbul Bamboo Rattan Armchair",
    },
    subtitle: {
      tr: "Yeni Seri · Kavisli Örme Rattan Sırtlı Şehir & Teras Koltuğu",
      en: "New Series · Curved Woven-Rattan Terrace Armchair",
    },
    description: {
      tr: "Geniş kavisli örme rattan sırt formu ve güçlendirilmiş kolçak yapısıyla New İstanbul Bambu Koltuk, boğaz teraslarından otel lounge alanlarına kadar prestijli bir oturum deneyimi sunar.",
      en: "Designed with a sweeping woven-rattan backrest and sculpted armrests, the New Istanbul Bamboo Armchair brings elevated hospitality comfort to rooftop terraces and cafés.",
    },
    material: {
      tr: "%100 UV-8 Polipropilen Rattan Enjeksiyon",
      en: "100% UV-8 Polypropylene Rattan Injection",
    },
    applications: {
      tr: "Teras Kafe, Otel Lounge, Balkon & Bahçe",
      en: "Rooftop Cafés, Hotel Lounges, Balconies & Gardens",
    },
    packaging: {
      tr: "22'li streç filmli ihracat istifi",
      en: "22-unit stretch-wrapped export stack",
    },
    images: ["/images/catalog-2026/istanbul-bambu.webp"],
    colors: [COLORS.black, COLORS.anthracite, COLORS.cappuccino, COLORS.white],
    specs: {
      widthCm: 62,
      depthCm: 63,
      heightCm: 82,
      seatHeightCm: 45,
      dimensionsLabel: "62 × 63 × 82 cm",
      weightKg: "5.20 kg",
      enduranceKg: "200 kg",
      stackQty: "22",
      container20Dc: "572",
      container40Hc: "1,144",
      truckCapacity: "1,320",
      cbm: "0.062 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-S009",
    slug: "selin-chair",
    categorySlug: "chairs",
    name: {
      tr: "Selin Sandalye",
      en: "Selin Stackable Bistro Chair",
    },
    subtitle: {
      tr: "Kod: SPC-S009 · 2.30 kg Ultra Hafif & 37 İstifli",
      en: "Ref: SPC-S009 · 2.30 kg Ultra-Light & 37-High Stack",
    },
    description: {
      tr: "2.30 kg hafifliği, 150 kg taşıma dayanımı ve tek sütunda 37 adet istiflenebilme özelliğiyle Selin Sandalye; 40' HC konteynere 4.070 adet yükleme kapasitesiyle yüksek hacimli projelerin ekonomik lideridir.",
      en: "Weighing just 2.30 kg with a 150 kg load rating and 37-high stacking, the Selin Chair loads 4,070 units per 40' HC container for high-volume hospitality and retail distribution.",
    },
    material: {
      tr: "%100 UV-8 Polipropilen",
      en: "100% UV-8 Polypropylene",
    },
    applications: {
      tr: "Toplu Yemek Alanları, Plajlar, Bahçe & Kafe",
      en: "Mass Seating, Beach Clubs, Gardens & Cafés",
    },
    packaging: {
      tr: "Kolide 4–6 Adet / İstifte 37 Adet",
      en: "4–6 pcs/box · 37 pcs/stack",
    },
    images: ["/images/catalog-2026/selin-chair.webp"],
    colors: [
      COLORS.white,
      COLORS.gold,
      COLORS.oliveGreen,
      COLORS.teak,
      COLORS.red,
      COLORS.black,
    ],
    specs: {
      widthCm: 39,
      depthCm: 63,
      heightCm: 87,
      seatHeightCm: 44,
      dimensionsLabel: "39 × 63 × 87 cm",
      weightKg: "2.30 kg",
      enduranceKg: "150 kg",
      stackQty: "37",
      container20Dc: "2,035",
      container40Hc: "4,070",
      truckCapacity: "4,625",
      cbm: "0.017 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-MNL",
    slug: "manolya-armchair",
    categorySlug: "chairs",
    name: {
      tr: "Manolya Koltuk",
      en: "Manolya Monoblock Armchair",
    },
    subtitle: {
      tr: "57 × 56 × 83 cm · Geniş Sırtlı Bahçe ve Balkon Koltuğu",
      en: "57 × 56 × 83 cm · Wide-Back Garden & Balcony Armchair",
    },
    description: {
      tr: "3.55 kg ağırlığı, 44 cm ergonomik oturum yüksekliği ve sade dikey çıtalı sırtıyla Manolya Koltuk, 40' HC konteynere 2.500 adet yüklenebilen verimli istif yapısına sahiptir.",
      en: "At 3.55 kg with a 44 cm ergonomic seat height and classic slatted backrest, the Manolya Armchair achieves up to 2,500 units per 40' HC export load.",
    },
    material: {
      tr: "%100 UV-8 Polipropilen",
      en: "100% UV-8 Polypropylene",
    },
    applications: {
      tr: "Bahçe, Balkon, Havuz Başı & Kafe",
      en: "Gardens, Balconies, Pool Decks & Cafés",
    },
    packaging: {
      tr: "58×57×715 cm ihracat istif paketi",
      en: "Export stack pack (58×57×715 cm)",
    },
    images: ["/images/catalog-2026/manolya-chair.webp"],
    colors: [COLORS.black, COLORS.grey, COLORS.teak, COLORS.white],
    specs: {
      widthCm: 57,
      depthCm: 56,
      heightCm: 83,
      seatHeightCm: 44,
      dimensionsLabel: "57 × 56 × 83 cm",
      weightKg: "3.55 kg",
      enduranceKg: "170 kg",
      stackQty: "24",
      container20Dc: "1,200",
      container40Hc: "2,500",
      truckCapacity: "2,800",
      cbm: "0.028 m³",
      cadProfile: "armchair",
    },
  },
  {
    sku: "ACL-BKT",
    slug: "buyuk-karsli-tabure",
    categorySlug: "chairs",
    name: {
      tr: "Büyük Karslı Tabure",
      en: "Large Karsli Rattan Stool",
    },
    subtitle: {
      tr: "Güçlendirilmiş Rattan Dokulu Yüksek Taşıma Kapasiteli Tabure",
      en: "Heavy-Duty Woven Rattan Outdoor Stool",
    },
    description: {
      tr: "Geniş taban basışı, X-kafes yan destekleri ve örgü rattan gövde dokusuyla Büyük Karslı Tabure; çay bahçeleri, balkonlar ve ek oturum ihtiyaçları için üst üste yüksek istiflenir.",
      en: "Engineered with a wide stance, reinforced X-brace side structure, and woven rattan surface texture for tea gardens, balconies, and compact auxiliary seating.",
    },
    material: {
      tr: "%100 UV-8 Polipropilen",
      en: "100% UV-8 Polypropylene",
    },
    applications: {
      tr: "Çay Bahçeleri, Balkonlar, Kafeler & Ev",
      en: "Tea Gardens, Balconies, Cafés & Residential",
    },
    packaging: {
      tr: "35'li dikey istif paketi",
      en: "35-unit vertical stack pack",
    },
    images: ["/images/catalog-2026/buyuk-karsli-tabure.webp"],
    colors: [COLORS.brown, COLORS.anthracite, COLORS.cappuccino, COLORS.white],
    specs: {
      widthCm: 36,
      depthCm: 36,
      heightCm: 47,
      seatHeightCm: 47,
      dimensionsLabel: "36 × 36 × 47 cm",
      weightKg: "1.65 kg",
      enduranceKg: "140 kg",
      stackQty: "35",
      container20Dc: "2,800",
      container40Hc: "5,600",
      truckCapacity: "6,800",
      cbm: "0.012 m³",
      cadProfile: "stool",
    },
  },
  {
    sku: "ACL-MLN",
    slug: "milona-wedding-chair",
    categorySlug: "event-chairs",
    name: {
      tr: "Milona Düğün Sandalyesi (Beyaz)",
      en: "Milona Wedding & Ceremony Chair (White)",
    },
    subtitle: {
      tr: "Düğün ve Davet Organizasyonları İçin Oymalı Sırtlı Monoblok",
      en: "Ornamental Backrest Monoblock Banquet Chair",
    },
    description: {
      tr: "Zarafet odaklı ajurlu madalyon sırt deseni ve saf beyaz parlak yüzeyiyle Milona Düğün Sandalyesi; kır düğünleri, davet salonları ve organizasyon filoları için leke tutmaz yapıda üretilmiştir.",
      en: "Featuring an ornamental laser-style medallion backrest in crisp gloss white, the Milona Wedding Chair offers stain-resistant ease for outdoor weddings and banquet fleets.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Kır Düğünleri, Balo Salonları & Davet Organizasyonları",
      en: "Garden Weddings, Ballrooms & Event Rentals",
    },
    packaging: {
      tr: "Koruyucu kılıflı 16'lı istif",
      en: "16-unit protective sleeved stack",
    },
    images: ["/images/catalog-2026/milona-wedding-chair.webp"],
    colors: [COLORS.white, COLORS.gold, COLORS.black],
    specs: {
      widthCm: 48,
      depthCm: 44,
      heightCm: 91,
      seatHeightCm: 45,
      dimensionsLabel: "48 × 44 × 91 cm",
      weightKg: "4.10 kg",
      enduranceKg: "180 kg",
      stackQty: "16",
      container20Dc: "760",
      container40Hc: "1,560",
      truckCapacity: "1,760",
      cbm: "0.044 m³",
      cadProfile: "armless",
    },
  },
  {
    sku: "ACL-OSM21",
    slug: "osmanli-2plus1-cay-seti",
    categorySlug: "rattan-sets",
    name: {
      tr: "Osmanlı 2+1 Kalın Kollu Çay Seti",
      en: "Osmanli 2+1 Wide-Arm Tea Lounge Set",
    },
    subtitle: {
      tr: "1× İkili Koltuk + 2× Tekli Koltuk + Sehpa + Kalın Minder",
      en: "1× 2-Seater Sofa + 2× Armchairs + Coffee Table + Cushions",
    },
    description: {
      tr: "Geniş ahşap görünümlü kalın kolçak profili, yüksek yoğunluklu oturma/sırt minderleri ve uyumlu orta sehpasıyla Osmanlı 2+1 Çay Seti, balkon ve teraslarda 4 kişilik konforlu lounge alanı oluşturur.",
      en: "Built with wide timber-accent armrests, plush back and seat cushions, and a matching coffee table, the Osmanli 2+1 Tea Set creates a refined 4-person balcony lounge.",
    },
    material: {
      tr: "Güçlendirilmiş Metal & Polipropilen Gövde + Su İtici Kumaş Minder",
      en: "Reinforced Metal & PP Frame + Water-Repellent Cushions",
    },
    applications: {
      tr: "Balkon, Kış Bahçesi, Teras & Kafe Lounge",
      en: "Balconies, Winter Gardens, Terraces & Lounges",
    },
    packaging: {
      tr: "Demonte (KD) ihracat kolisi",
      en: "Flat-pack KD export carton",
    },
    images: ["/images/catalog-2026/osmanli-2plus1.webp"],
    colors: [COLORS.anthracite, COLORS.black, COLORS.teak],
    specs: {
      widthCm: 135,
      depthCm: 74,
      heightCm: 80,
      seatHeightCm: 44,
      dimensionsLabel: "2+1 Koltuk + Orta Sehpa (4 Kişilik)",
      weightKg: "36.0 kg",
      enduranceKg: "320 kg",
      stackQty: "KD Set",
      container20Dc: "72",
      container40Hc: "160",
      truckCapacity: "190",
      cbm: "0.420 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-OSM31",
    slug: "osmanli-3plus1-cay-seti",
    categorySlug: "rattan-sets",
    name: {
      tr: "Osmanlı 3+1 Kalın Kollu Çay Seti",
      en: "Osmanli 3+1 Wide-Arm Tea Lounge Set",
    },
    subtitle: {
      tr: "1× Üçlü Koltuk + 2× Tekli Koltuk + Camlı Sehpa + Minderler",
      en: "1× 3-Seater Sofa + 2× Armchairs + Glass Table + Cushions",
    },
    description: {
      tr: "Üçlü ana kanepe, iki adet geniş tekli koltuk ve cam tablalı orta sehpadan oluşan Osmanlı 3+1 Kalın Kollu Çay Seti, 5 kişilik geniş teras ve veranda oturumları için idealdir.",
      en: "Featuring a generous 3-seater sofa, two matching armchairs, and a glass-top coffee table, the Osmanli 3+1 Set accommodates 5 guests in sheltered verandas and gardens.",
    },
    material: {
      tr: "Güçlendirilmiş Gövde + Temperli Cam Sehpa + Çıkarılabilir Minder",
      en: "Reinforced Frame + Tempered Glass Top + Removable Cushions",
    },
    applications: {
      tr: "Verandalar, Kış Bahçeleri, Otel Terasları",
      en: "Verandas, Sunrooms & Hotel Terraces",
    },
    packaging: {
      tr: "Demonte (KD) çift kolili ihracat seti",
      en: "2-carton flat-pack KD export set",
    },
    images: ["/images/catalog-2026/osmanli-3plus1.webp"],
    colors: [COLORS.anthracite, COLORS.brown, COLORS.black],
    specs: {
      widthCm: 185,
      depthCm: 75,
      heightCm: 80,
      seatHeightCm: 44,
      dimensionsLabel: "3+1 Koltuk + Camlı Sehpa (5 Kişilik)",
      weightKg: "44.0 kg",
      enduranceKg: "400 kg",
      stackQty: "KD Set",
      container20Dc: "56",
      container40Hc: "125",
      truckCapacity: "150",
      cbm: "0.520 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-GRD21",
    slug: "grand-2plus1-cay-seti",
    categorySlug: "rattan-sets",
    name: {
      tr: "Grand 2+1 Çay Seti",
      en: "Grand 2+1 Outdoor Lounge Set",
    },
    subtitle: {
      tr: "Modern Ahşap Dokulu Sehpalı 2+1 Bahçe & Balkon Oturma Grubu",
      en: "Modern 2+1 Garden & Balcony Lounge Set with Wood-Look Table",
    },
    description: {
      tr: "Gri melanj dolgulu minderleri, ince kavisli kolçak hatları ve ahşap dokulu geniş orta sehpasıyla Grand 2+1 Çay Seti, modern konut balkonları ve kafe lounge köşeleri için tasarlanmıştır.",
      en: "Pairing heathered grey cushions with slim modern armrests and a wood-grain coffee table, the Grand 2+1 Lounge Set is tailored for residential balconies and café lounges.",
    },
    material: {
      tr: "Antrasit Gövde + UV Kumaş Minder + Ahşap Görünümlü Tabla",
      en: "Anthracite Frame + UV Fabric Cushions + Wood-Look Top",
    },
    applications: {
      tr: "Balkon, Teras, Kış Bahçesi & Villa Verandaları",
      en: "Balconies, Terraces, Sunrooms & Villas",
    },
    packaging: {
      tr: "Demonte (KD) ihracat kolisi",
      en: "Flat-pack KD export box",
    },
    images: ["/images/catalog-2026/grand-2plus1.webp"],
    colors: [COLORS.grey, COLORS.anthracite, COLORS.teak],
    specs: {
      widthCm: 136,
      depthCm: 74,
      heightCm: 79,
      seatHeightCm: 43,
      dimensionsLabel: "2+1 Koltuk + Orta Sehpa (4 Kişilik)",
      weightKg: "35.0 kg",
      enduranceKg: "320 kg",
      stackQty: "KD Set",
      container20Dc: "74",
      container40Hc: "164",
      truckCapacity: "195",
      cbm: "0.410 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-LNR",
    slug: "linar-lounge-set",
    categorySlug: "rattan-sets",
    name: {
      tr: "Linar Oturma Seti",
      en: "Linar Rattan Garden Lounge Set",
    },
    subtitle: {
      tr: "Doğal Hasır Örgü Görünümlü 2+1 Minderli Bahçe Seti",
      en: "Natural Woven-Look 2+1 Cushioned Garden Set",
    },
    description: {
      tr: "Açık kafes örgü sırt ve yan panelleri, krem renkli yumuşak minderleri ve camlı orta sehpasıyla Linar Set, aydınlık bahçe ve çim alanlar için ferah bir oturma grubu sunar.",
      en: "Featuring airy open-lattice woven panels, soft cream cushions, and a glass-topped table, the Linar Set brings relaxed elegance to sunlit lawns and patios.",
    },
    material: {
      tr: "UV-8 Örme Polipropilen + Su İtici Minder",
      en: "UV-8 Woven Polypropylene + Water-Repellent Cushions",
    },
    applications: {
      tr: "Bahçeler, Villalar, Otel Çim Alanları",
      en: "Gardens, Villas & Resort Lawns",
    },
    packaging: {
      tr: "Demonte (KD) koruyucu ambalaj",
      en: "Flat-pack KD protective packaging",
    },
    images: ["/images/catalog-2026/linar-set.webp"],
    colors: [COLORS.sandBeige, COLORS.cappuccino, COLORS.white],
    specs: {
      widthCm: 132,
      depthCm: 72,
      heightCm: 78,
      seatHeightCm: 43,
      dimensionsLabel: "2+1 Koltuk + Orta Sehpa",
      weightKg: "32.0 kg",
      enduranceKg: "300 kg",
      stackQty: "KD Set",
      container20Dc: "80",
      container40Hc: "172",
      truckCapacity: "205",
      cbm: "0.390 m³",
      cadProfile: "rattan",
    },
  },
  {
    sku: "ACL-KMP120",
    slug: "kompak-masa-70x120",
    categorySlug: "tables",
    name: {
      tr: "70×120 Kompak Masa",
      en: "70×120 Compact Terrace Table",
    },
    subtitle: {
      tr: "70 × 120 cm · Örümcek Kompak Ayaklı Dış Mekan Masası",
      en: "70 × 120 cm · Spider Compact-Leg Outdoor Dining Table",
    },
    description: {
      tr: "Çizilmeye ve güneş ışığına dayanıklı kompakt lamine/polimer üst tablası ve yüksek mukavemetli örümcek ayak konstrüksiyonuyla 70×120 Kompak Masa, 4–6 kişilik restoran ve teras masası ihtiyacına tam çözüm sunar.",
      en: "Combining a scratch- and UV-resistant compact tabletop with a rigid spider-frame base, the 70×120 Compact Table serves 4–6 guests across restaurant terraces and cafés.",
    },
    material: {
      tr: "Kompakt Üst Tabla + Güçlendirilmiş Polimer / Metal Ayak",
      en: "Compact Tabletop + Reinforced Polymer / Metal Base",
    },
    applications: {
      tr: "Restoranlar, Kafeler, Dağ & Sahil Terasları",
      en: "Restaurants, Cafés, Mountain & Coastal Terraces",
    },
    packaging: {
      tr: "Demonte tabla + ayak kolisi",
      en: "Flat-pack tabletop + base carton",
    },
    images: [
      "/images/catalog-2026/kompak-masa-70x120.webp",
      "/images/catalog-2026/kompak-masa-70x120-terrace.webp",
    ],
    colors: [COLORS.black, COLORS.anthracite, COLORS.white, COLORS.teak],
    specs: {
      widthCm: 120,
      depthCm: 70,
      heightCm: 75,
      dimensionsLabel: "70 × 120 × 75 cm",
      weightKg: "18.5 kg",
      enduranceKg: "250 kg",
      stackQty: "KD",
      container20Dc: "220",
      container40Hc: "480",
      truckCapacity: "560",
      cbm: "0.095 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-KMP70",
    slug: "kompak-masa-70x70",
    categorySlug: "tables",
    name: {
      tr: "70×70 Kompak Plastik Ayaklı Masa",
      en: "70×70 Compact Polymer-Leg Table",
    },
    subtitle: {
      tr: "70 × 70 cm · Kare Kafe ve Bahçe Kompak Masası",
      en: "70 × 70 cm · Square Café & Patio Compact Table",
    },
    description: {
      tr: "Paslanmaya karşı %100 dayanıklı enjeksiyon plastik örümcek ayak yapısı ve 70×70 cm kompakt tablasıyla kafe, bistro ve otel açık alanları için uzun ömürlü kare masa çözümüdür.",
      en: "Built with a 100% rust-proof injection-molded spider base and a 70×70 cm compact top for heavy daily use in outdoor cafés, bistros, and hotel patios.",
    },
    material: {
      tr: "Kompakt Üst Tabla + Enjeksiyon Plastik Kompak Ayak",
      en: "Compact Tabletop + Injection Polymer Base",
    },
    applications: {
      tr: "Kafeler, Pastaneler, Bahçe ve Balkonlar",
      en: "Cafés, Bakeries, Gardens & Balconies",
    },
    packaging: {
      tr: "Demonte (KD) koruyucu ambalaj",
      en: "Flat-pack KD protective box",
    },
    images: [
      "/images/catalog-2026/kompak-masa-70x70.webp",
      "/images/catalog-2026/kompak-masa-70x70-garden.webp",
    ],
    colors: [COLORS.anthracite, COLORS.brown, COLORS.black, COLORS.grey],
    specs: {
      widthCm: 70,
      depthCm: 70,
      heightCm: 75,
      dimensionsLabel: "70 × 70 × 75 cm",
      weightKg: "12.5 kg",
      enduranceKg: "200 kg",
      stackQty: "KD",
      container20Dc: "340",
      container40Hc: "740",
      truckCapacity: "860",
      cbm: "0.068 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-KMPR70",
    slug: "kompak-yuvarlak-masa-70",
    categorySlug: "tables",
    name: {
      tr: "70'lik Yuvarlak Kompak Masa",
      en: "Ø70 cm Round Compact Bistro Table",
    },
    subtitle: {
      tr: "Ø 70 cm · Üç Ayaklı Kompak & Metal Ayak Seçenekli",
      en: "Ø 70 cm · 3-Legged Compact & Metal Base Variants",
    },
    description: {
      tr: "70 cm çapındaki yuvarlak kompakt tablası ve altın/antrasit üçlü ayak seçenekleriyle bistro, kahve dükkanı ve teraslar için zarif ve dengeli masa çözümüdür.",
      en: "Combining a 70 cm circular compact top with sleek gold or anthracite tripod bases, ideal for bistros, coffee shops, and compact terraces.",
    },
    material: {
      tr: "Kompakt Lamine Tabla + Güçlendirilmiş Üçgen Ayak",
      en: "Compact Laminate Top + Reinforced Tripod Base",
    },
    applications: {
      tr: "Bistrolar, Kahve Dükkanları, Balkon & Teraslar",
      en: "Bistros, Coffee Shops, Balconies & Terraces",
    },
    packaging: {
      tr: "Demonte (KD) ihracat kolisi",
      en: "Flat-pack KD export box",
    },
    images: [
      "/images/catalog-2026/kompak-yuvarlak-70-new.webp",
      "/images/catalog-2026/kompak-yuvarlak-70.webp",
    ],
    colors: [COLORS.teak, COLORS.anthracite, COLORS.brown, COLORS.grey],
    specs: {
      widthCm: 70,
      depthCm: 70,
      heightCm: 75,
      dimensionsLabel: "Ø 70 × 75 cm",
      weightKg: "11.5 kg",
      enduranceKg: "180 kg",
      stackQty: "KD",
      container20Dc: "360",
      container40Hc: "780",
      truckCapacity: "900",
      cbm: "0.065 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-KCF60",
    slug: "kare-cafe-masa-60x60",
    categorySlug: "tables",
    name: {
      tr: "60×60 Kare Cafe Masa",
      en: "60×60 Square Café Table",
    },
    subtitle: {
      tr: "60 × 60 cm · Delikli Rattan/Perfore Tabla Monoblok Ayak",
      en: "60 × 60 cm · Perforated Top Central-Pedestal Café Table",
    },
    description: {
      tr: "Yağmur suyu tutmayan perfore desenli 60×60 cm kare tablası ve üç kollu denge ayağıyla dar kaldırım kafeleri ve balkonlar için pratik, paslanmaz dış mekan masasıdır.",
      en: "Designed with a self-draining perforated 60×60 cm square top and a 3-prong pedestal base, ideal for sidewalk cafés and compact balconies.",
    },
    material: {
      tr: "%100 UV-8 Polipropilen",
      en: "100% UV-8 Polypropylene",
    },
    applications: {
      tr: "Kaldırım Kafeleri, Balkonlar, Çay Bahçeleri",
      en: "Sidewalk Cafés, Balconies & Tea Gardens",
    },
    packaging: {
      tr: "Demonte 2 parçalı koli",
      en: "2-piece flat-pack carton",
    },
    images: ["/images/catalog-2026/kare-cafe-masa-60x60.webp"],
    colors: [COLORS.oliveGreen, COLORS.anthracite, COLORS.white, COLORS.cappuccino],
    specs: {
      widthCm: 60,
      depthCm: 60,
      heightCm: 74,
      dimensionsLabel: "60 × 60 × 74 cm",
      weightKg: "5.80 kg",
      enduranceKg: "120 kg",
      stackQty: "KD",
      container20Dc: "520",
      container40Hc: "1,150",
      truckCapacity: "1,350",
      cbm: "0.045 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-YVR60",
    slug: "yuvarlak-masa-60",
    categorySlug: "tables",
    name: {
      tr: "60'lık Yuvarlak Masa",
      en: "Ø60 cm Round Café Bistro Table",
    },
    subtitle: {
      tr: "Ø 60 cm · Perfore Yuvarlak Tabla & Pedestal Ayaklı",
      en: "Ø 60 cm · Perforated Round Top & Pedestal Base",
    },
    description: {
      tr: "60 cm çapında su tahliyeli yuvarlak tablası ve kompakt pedestal ayağıyla kafe, çay bahçesi ve konut balkonları için ekonomik ve şık bistro masasıdır.",
      en: "Compact Ø60 cm perforated drainage top paired with a sturdy central pedestal base for sidewalk cafés, gardens, and balconies.",
    },
    material: {
      tr: "%100 UV-8 Polipropilen",
      en: "100% UV-8 Polypropylene",
    },
    applications: {
      tr: "Kafe, Bistro, Balkon ve Teraslar",
      en: "Cafés, Bistros, Balconies & Terraces",
    },
    packaging: {
      tr: "Demonte ihracat kolisi",
      en: "Flat-pack export carton",
    },
    images: ["/images/catalog-2026/yuvarlak-masa-60.webp"],
    colors: [COLORS.oliveGreen, COLORS.anthracite, COLORS.white, COLORS.cappuccino],
    specs: {
      widthCm: 60,
      depthCm: 60,
      heightCm: 74,
      dimensionsLabel: "Ø 60 × 74 cm",
      weightKg: "5.40 kg",
      enduranceKg: "120 kg",
      stackQty: "KD",
      container20Dc: "540",
      container40Hc: "1,200",
      truckCapacity: "1,400",
      cbm: "0.044 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-KMP6D",
    slug: "kompakt-masa-6-desen",
    categorySlug: "tables",
    name: {
      tr: "60 / 70 / 80 cm Kompakt Masa (6 Farklı Desen)",
      en: "60 / 70 / 80 cm Compact Tables (6 Surface Finishes)",
    },
    subtitle: {
      tr: "Mermer, Traverten & Ahşap Dokulu 6 Desen Seçeneği",
      en: "6 Marble, Travertine & Stone Texture Top Options",
    },
    description: {
      tr: "60×60, 70×70 ve 80×80 cm kare veya yuvarlak ölçülerde sunulan; siyah mermer, beyaz mermer, traverten, antrasit ve ceviz olmak üzere 6 farklı üst tabla desenine sahip profesyonel kafe masası serisidir.",
      en: "Available in 60, 70, and 80 cm square or round formats across 6 architectural finishes including black marble, white marble, travertine, and slate.",
    },
    material: {
      tr: "12 mm Kompakt Lamine Tabla + Elektrostatik Boyalı Döküm/Metal Ayak",
      en: "12 mm Compact Laminate Top + Powder-Coated Pedestal Base",
    },
    applications: {
      tr: "Oteller, Restoranlar, Kafeler & Pastaneler",
      en: "Hotels, Restaurants, Cafés & Patisseries",
    },
    packaging: {
      tr: "Tabla ve döküm ayak ayrı kolili",
      en: "Top & base packed in separate cartons",
    },
    images: ["/images/catalog-2026/kompakt-masa-6-desen.webp"],
    colors: [COLORS.black, COLORS.white, COLORS.sandBeige, COLORS.grey, COLORS.brown],
    specs: {
      widthCm: 80,
      depthCm: 80,
      heightCm: 75,
      dimensionsLabel: "60×60 · 70×70 · 80×80 / Ø60–Ø80 cm",
      weightKg: "16.0 kg",
      enduranceKg: "250 kg",
      stackQty: "KD",
      container20Dc: "260",
      container40Hc: "560",
      truckCapacity: "640",
      cbm: "0.080 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-KMPA",
    slug: "kompak-masa-ayak-takimi",
    categorySlug: "tables",
    name: {
      tr: "Kompak Masa Ayak Takımı",
      en: "Compact Table Spider Base Kit",
    },
    subtitle: {
      tr: "Enjeksiyon Polimer / Güçlendirilmiş Masa Alt Ayak Konstrüksiyonu",
      en: "Injection-Molded Reinforced Table Base Assembly",
    },
    description: {
      tr: "Kompakt, werzalit ve MDF masa tablalarıyla uyumlu, dış mekanda paslanma yapmayan yüksek mukavemetli enjeksiyon ayak takımıdır.",
      en: "Weather-proof high-strength injection-molded spider base kit compatible with compact laminate, werzalit, and outdoor tabletops.",
    },
    material: {
      tr: "Cam Elyaf Takviyeli UV Polipropilen",
      en: "Glass-Fiber Reinforced UV Polypropylene",
    },
    applications: {
      tr: "Masa İmalatı, Kafe & Otel Projeleri, Yedek Parça",
      en: "Table Assembly, Hospitality Projects & Spare Parts",
    },
    packaging: {
      tr: "Demonte kolili ihracat ambalajı",
      en: "Flat-pack carton export packaging",
    },
    images: ["/images/catalog-2026/kompak-masa-ayak-takimi.webp"],
    colors: [COLORS.gold, COLORS.black, COLORS.anthracite, COLORS.white],
    specs: {
      widthCm: 58,
      depthCm: 58,
      heightCm: 72,
      dimensionsLabel: "58 × 58 × 72 cm",
      weightKg: "4.60 kg",
      enduranceKg: "250 kg",
      stackQty: "KD",
      container20Dc: "680",
      container40Hc: "1,480",
      truckCapacity: "1,700",
      cbm: "0.038 m³",
      cadProfile: "table-square",
    },
  },
  {
    sku: "ACL-KBM170",
    slug: "kelebek-mdf-masa-takimi-80x170",
    categorySlug: "dining-sets",
    name: {
      tr: "80×170 Açılır Kelebek MDF Masa Takımı (6 Sandalyeli)",
      en: "80×170 Extendable Butterfly MDF Dining Set (6 Chairs)",
    },
    subtitle: {
      tr: "1× Açılır Kelebek Mekanizmalı Masa + 6× Döşemeli Sandalye",
      en: "1× Butterfly-Extension Table + 6× Upholstered Dining Chairs",
    },
    description: {
      tr: "Pratik kelebek açılım mekanizmasıyla 80×170 cm ölçüye ulaşan mermer desenli MDF tablası ve 6 adet konforlu sandalyesiyle mutfak, yemek odası ve kapalı balkonlar için tam yemek takımıdır.",
      en: "Equipped with a smooth butterfly extension leaf expanding to 80×170 cm in marble-effect MDF paired with 6 upholstered chairs for kitchens and dining spaces.",
    },
    material: {
      tr: "Mermer Desen MDF Tabla + Metal/Ahşap Ayak + Kumaş Döşeme Sandalye",
      en: "Marble-Look MDF Top + Metal Frame + Fabric Dining Chairs",
    },
    applications: {
      tr: "Mutfak, Yemek Odası, Kapalı Balkon & Kış Bahçesi",
      en: "Kitchens, Dining Rooms, Enclosed Balconies & Sunrooms",
    },
    packaging: {
      tr: "Koruyucu köşebentli demonte takım kolisi",
      en: "Corner-protected flat-pack set cartons",
    },
    images: ["/images/catalog-2026/kelebek-mdf-80x170.webp"],
    colors: [COLORS.cappuccino, COLORS.black, COLORS.white],
    specs: {
      widthCm: 170,
      depthCm: 80,
      heightCm: 76,
      dimensionsLabel: "Masa: 80×170 cm (Açılır) + 6 Sandalye",
      weightKg: "68.0 kg",
      enduranceKg: "250 kg",
      stackQty: "KD Set",
      container20Dc: "42",
      container40Hc: "94",
      truckCapacity: "112",
      cbm: "0.680 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-L501",
    slug: "new-sezlong",
    categorySlug: "sun-loungers",
    name: {
      tr: "New Şezlong",
      en: "New Resort Sun Lounger",
    },
    subtitle: {
      tr: "Yeni Seri · 5 Kademeli Ayarlanabilir Sırt & Gizli Tekerlekli",
      en: "New Series · 5-Position Reclining & Hidden Wheels",
    },
    description: {
      tr: "Modern pürüzsüz yüzey formu, 5 kademeli ergonomik sırt kilidi ve arka tekerlekleriyle New Şezlong; otel havuz başları, aqua parklar ve plaj işletmeleri için UV-8 korumalı olarak üretilmiştir.",
      en: "Designed with a sleek smooth surface, 5-position backrest lock, and concealed rear wheels, the New Sun Lounger offers UV-8 poolside endurance for resorts and beach clubs.",
    },
    material: {
      tr: "%100 Orijinal UV-8 Polipropilen",
      en: "100% Virgin UV-8 Polypropylene",
    },
    applications: {
      tr: "Otel Havuzları, Plajlar, Aqua Park & Villa Bahçeleri",
      en: "Hotel Pools, Beaches, Water Parks & Villas",
    },
    packaging: {
      tr: "20'li istifli ihracat paleti",
      en: "20-unit stacked export pallet",
    },
    images: ["/images/catalog-2026/new-sezlong.webp"],
    colors: [COLORS.white, COLORS.anthracite, COLORS.cappuccino],
    specs: {
      widthCm: 72,
      depthCm: 194,
      heightCm: 34,
      seatHeightCm: 34,
      dimensionsLabel: "72 × 194 × 34 cm",
      weightKg: "13.2 kg",
      enduranceKg: "200 kg",
      stackQty: "20",
      container20Dc: "110",
      container40Hc: "250",
      truckCapacity: "290",
      cbm: "0.240 m³",
      cadProfile: "lounger",
    },
  },
  {
    sku: "ACL-WS20",
    slug: "sultana-swing",
    categorySlug: "swings",
    name: {
      tr: "Sultana Bahçe Salıncağı",
      en: "Sultana 3-Seater Garden Swing",
    },
    subtitle: {
      tr: "Kod: SPW-S020 · 200 × 110 × 100 cm · Yatarlı Gölgelikli Salıncak",
      en: "Ref: SPW-S020 · 200 × 110 × 100 cm · Canopy Garden Swing",
    },
    description: {
      tr: "200 cm genişliğinde geniş gölgelik tentesi, yatak olabilen 3 kişilik oturum mekanizması ve güçlendirilmiş çelik taşıyıcı iskeletiyle Sultana Salıncak, bahçe ve teraslarda aile boyu konfor sunar.",
      en: "Featuring a 200 cm wide adjustable sun canopy, convertible 3-seater backrest, and heavy-duty steel suspension frame for spacious outdoor family relaxation.",
    },
    material: {
      tr: "Elektrostatik Boyalı Çelik Gövde + UV Korumalı Tente & Minder",
      en: "Powder-Coated Steel Frame + UV Canopy & Cushions",
    },
    applications: {
      tr: "Müstakil Bahçeler, Teraslar & Tatil Köyleri",
      en: "Private Gardens, Terraces & Holiday Villages",
    },
    packaging: {
      tr: "Demonte (KD) koruyucu ihracat kolisi",
      en: "Flat-pack KD protective export carton",
    },
    images: ["/images/catalog-2026/sultana-swing.webp"],
    colors: [COLORS.oliveGreen, COLORS.anthracite, COLORS.cappuccino],
    specs: {
      widthCm: 200,
      depthCm: 110,
      heightCm: 165,
      seatHeightCm: 45,
      dimensionsLabel: "200 × 110 × 165 cm",
      weightKg: "42.0 kg",
      enduranceKg: "260 kg",
      stackQty: "KD Frame",
      container20Dc: "52",
      container40Hc: "115",
      truckCapacity: "135",
      cbm: "0.480 m³",
      cadProfile: "swing",
    },
  },
  {
    sku: "ACL-FC4",
    slug: "bahce-citi-4lu-paket",
    categorySlug: "garden-equipment",
    name: {
      tr: "4'lü Bahçe Çiti Paketi (2 m 20 cm)",
      en: "4-Piece Interlocking Garden Fence Pack (220 cm)",
    },
    subtitle: {
      tr: "Paket 4'lü · Toplam 220 cm Uzunluk · Geçmeli Peyzaj Çiti",
      en: "4-Panel Pack · 220 cm Total Span · Modular Lawn Border",
    },
    description: {
      tr: "Klasik piket formuyla çiçek tarhları, çim alanlar ve yürüyüş yollarını düzenli şekilde sınırlayan 4'lü Bahçe Çiti Paketi; 2 metre 20 cm toplam uzunluğu ve UV-8 beyaz polipropilen gövdesiyle çürüme ve boyama gerektirmez.",
      en: "Framing flowerbeds, lawns, and garden walkways in classic picket style, this 4-panel interlocking pack spans 220 cm in maintenance-free UV-8 white polypropylene.",
    },
    material: {
      tr: "%100 UV-8 Katkılı Polipropilen",
      en: "100% UV-8 Stabilized Polypropylene",
    },
    applications: {
      tr: "Peyzaj Düzenleme, Çiçek Tarhları, Villa ve Park Bahçeleri",
      en: "Landscaping, Flowerbeds, Villas & Park Borders",
    },
    packaging: {
      tr: "4'lü şeffaf/karton ihracat paketi",
      en: "4-panel retail & export pack",
    },
    images: ["/images/catalog-2026/bahce-citi-4lu.webp"],
    colors: [COLORS.white],
    specs: {
      widthCm: 220,
      depthCm: 3,
      heightCm: 42,
      dimensionsLabel: "4'lü Paket Toplam: 220 × 42 cm",
      weightKg: "1.80 kg",
      enduranceKg: "UV-8",
      stackQty: "40 Pack",
      container20Dc: "1,800",
      container40Hc: "3,800",
      truckCapacity: "4,400",
      cbm: "0.018 m³",
      cadProfile: "table-rect",
    },
  },
  {
    sku: "ACL-MRD",
    slug: "merdiven-cesitleri",
    categorySlug: "garden-equipment",
    name: {
      tr: "Katlanır Merdiven Çeşitleri (2+1 / 3+1 / 4+1 / 5+1)",
      en: "Folding Step Ladders (2+1 / 3+1 / 4+1 / 5+1 Steps)",
    },
    subtitle: {
      tr: "Kaymaz Geniş Basamaklı & Emniyet Kilitli Ev ve İşletme Merdiveni",
      en: "Anti-Slip Wide-Tread Safety Step Ladder Series",
    },
    description: {
      tr: "2+1, 3+1, 4+1 ve 5+1 basamak seçenekleriyle sunulan katlanır merdiven serisi; kaymaz dokulu geniş basamakları, zemin koruyucu pabuçları ve elektrostatik boyalı çelik profiliyle ev, depo ve işletmeler için güvenli kullanım sağlar.",
      en: "Available in 2+1, 3+1, 4+1, and 5+1 step configurations with wide anti-slip treads, floor-safe feet, and powder-coated steel frames for home and commercial tasks.",
    },
    material: {
      tr: "Elektrostatik Boyalı Çelik Profil + Kaymaz Polipropilen Basamak",
      en: "Powder-Coated Steel Frame + Anti-Slip Polypropylene Treads",
    },
    applications: {
      tr: "Ev, Mağaza, Depo, Bahçe & Ofis Kullanımı",
      en: "Home, Retail, Warehouse, Garden & Office Use",
    },
    packaging: {
      tr: "Katlı streç filmli tekli ambalaj",
      en: "Folded shrink-wrapped single unit",
    },
    images: ["/images/catalog-2026/merdiven-cesitleri.webp"],
    colors: [COLORS.gold, COLORS.black],
    specs: {
      widthCm: 46,
      depthCm: 85,
      heightCm: 145,
      dimensionsLabel: "2+1 · 3+1 · 4+1 · 5+1 Basamak",
      weightKg: "5.80 kg",
      enduranceKg: "150 kg",
      stackQty: "10",
      container20Dc: "420",
      container40Hc: "920",
      truckCapacity: "1,100",
      cbm: "0.048 m³",
      cadProfile: "stool",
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

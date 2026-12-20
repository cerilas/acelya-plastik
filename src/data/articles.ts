import type { LocalizedText } from "./catalog";

export interface Article {
  slug: string;
  publishedAt: string;
  categoryLabel: LocalizedText;
  readTime: LocalizedText;
  image: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  paragraphs: {
    tr: string[];
    en: string[];
  };
}

export const ARTICLES: Article[] = [
  {
    slug: "2026-2027-acelya-outdoor-koleksiyonu",
    publishedAt: "2026-10-15",
    categoryLabel: {
      tr: "KOLEKSİYON & TASARIM",
      en: "COLLECTION & DESIGN",
    },
    readTime: {
      tr: "3 dk okuma",
      en: "3 min read",
    },
    image: "/images/hero/hero-terrace.webp",
    title: {
      tr: "Açelya Outdoor 2026–2027 Mimari Dış Mekan Koleksiyonu Tanıtıldı",
      en: "Introducing the Açelya Outdoor 2026–2027 Architectural Collection",
    },
    excerpt: {
      tr: "Akdeniz mimarisinin doğal taş ve toprak tonlarından ilham alan yeni monoblok koltuk, rattan oturma grubu ve ticari masa serilerimiz toptan ve proje siparişlerine açıldı.",
      en: "Inspired by Mediterranean limestone, olive groves, and contemporary hospitality terraces, our new fiberglass-reinforced seating, rattan lounge, and bistro table lines are now open for export orders.",
    },
    paragraphs: {
      tr: [
        "Açelya Plastik San. ve Tic. Ltd. Şti. olarak Gaziantep Başpınar 3. Organize Sanayi Bölgesi'ndeki üretim tesisimizde geliştirdiğimiz 2026–2027 Açelya Outdoor koleksiyonunu yurt içi ve yurt dışı iş ortaklarımızın beğenisine sunuyoruz.",
        "Yeni sezonda odak noktamızı üç temel mühendislik kriteri oluşturuyor: yoğun güneş ışınımına karşı UV-8 renk stabilitesi, ticari konaklama ve gastronomi mekanlarının ihtiyaç duyduğu cam elyaf (fiberglass) gövde rijitliği ve uluslararası konteyner taşımacılığında birim navlun maliyetini düşüren yüksek istif geometrisi.",
        "Kum beji, mat antrasit, Akdeniz zeytin yeşili, toprak vizon ve kırık beyaz renk paletiyle üretilen serimiz; otel teraslarından zincir restoranlara ve perakende yapı market kanallarına kadar geniş bir kullanım alanına hitap ediyor.",
      ],
      en: [
        "Developed and manufactured at our Gaziantep Başpınar 3rd Organized Industrial Zone facility, the 2026–2027 Açelya Outdoor portfolio brings refined architectural proportions to high-volume commercial outdoor furniture.",
        "Three engineering priorities define the collection: UV-8 colorfast compound stability under intense solar exposure, glass-fiber structural reinforcement for heavy hospitality turnover, and precision nesting angles that maximize 40' High Cube container and truck loading density.",
        "Available across a curated architectural palette—Sand Beige, Matte Anthracite, Mediterranean Olive, Earth Taupe, and Warm White—each model ships ready for resort projects, café chains, and wholesale distribution networks.",
      ],
    },
  },
  {
    slug: "gaziantep-baspinar-osb-enjeksiyon-uretim-standartlari",
    publishedAt: "2026-09-02",
    categoryLabel: {
      tr: "ÜRETİM & MÜHENDİSLİK",
      en: "MANUFACTURING & QUALITY",
    },
    readTime: {
      tr: "4 dk okuma",
      en: "4 min read",
    },
    image: "/images/facility/gaziantep-plant.webp",
    title: {
      tr: "Gaziantep Başpınar 3. OSB'de Yüksek Tonajlı Enjeksiyon ve Kalıp Teknolojisi",
      en: "High-Tonnage Injection Molding & Compound Engineering in Gaziantep OSB",
    },
    excerpt: {
      tr: "Tek parça monoblok dış mekan mobilyalarında hammadde saflığı, çevrim süresi kontrolü ve homojen masterbatch dağılımının ürün ömrüne etkisi.",
      en: "How virgin polypropylene formulation, automated cycle control, and fiberglass distribution govern long-term outdoor structural performance.",
    },
    paragraphs: {
      tr: [
        "Dış mekan plastik mobilyalarda uzun dönemli dayanıklılık, yalnızca kalıp et kalınlığıyla değil; kullanılan polipropilen hammaddenin saflığı, cam elyaf oranının homojen dağılımı ve enjeksiyon basınç profilinin hassas kontrolüyle sağlanır.",
        "Başpınar 3. OSB Kamil Şerbetçi Bulvarı'nda konumlanan tesisimizde, her üretim partisi renk tutarlılığı, yüzey matlığı, statik yük dayanımı ve ayak denge toleransları açısından kalite kontrol süreçlerinden geçirilmektedir.",
        "Gaziantep'in Mersin ve İskenderun uluslararası limanlarına olan stratejik yakınlığı ile kara yolu ihracat koridorlarındaki konumu, konteyner ve tır bazlı toptan siparişlerde hızlı termin avantajı sunmaktadır.",
      ],
      en: [
        "Long-term structural integrity in monoblock outdoor furniture depends as much on polymer purity and melt-flow uniformity as on wall thickness. At Açelya Plastik, virgin polypropylene is compounded with calibrated glass-fiber reinforcement and UV-8 light stabilizers.",
        "Every production batch at our Başpınar 3rd OSB plant undergoes dimensional inspection, matte surface verification, and static load testing to ensure consistent batch-to-batch color and mechanical reliability for repeat wholesale buyers.",
        "Strategically positioned in Gaziantep with rapid highway access to Mersin and İskenderun Mediterranean container ports as well as overland corridors, our logistics desk supports fast lead times across Europe, MENA, and global markets.",
      ],
    },
  },
  {
    slug: "ihracat-lojistiginde-konteyner-istif-optimizasyonu",
    publishedAt: "2026-07-18",
    categoryLabel: {
      tr: "İHRACAT & LOJİSTİK",
      en: "EXPORT & LOGISTICS",
    },
    readTime: {
      tr: "3 dk okuma",
      en: "3 min read",
    },
    image: "/images/catalog-2026/bamboo-set-80x140.webp",
    title: {
      tr: "İhracat Lojistiğinde 40' HC Konteyner ve Tır Yükleme Optimizasyonu",
      en: "Optimizing 40' HC Container & Full-Truck Freight Density in B2B Furniture",
    },
    excerpt: {
      tr: "Kalıp tasarım aşamasında hesaplanan istif açıları ve demonte (KD) karton mühendisliği ile birim ürün başına düşen lojistik maliyeti nasıl azaltıyoruz?",
      en: "Reducing landed unit cost through precision chair nesting pitch and single-carton knock-down rattan packaging.",
    },
    paragraphs: {
      tr: [
        "Uluslararası dış mekan mobilya ticaretinde ürünün fabrika çıkış fiyatı kadar, varış limanındaki birim maliyeti (landed cost) belirleyicidir. Kalıp mühendisliği aşamasında milimetrik olarak optimize edilen bacak açıları sayesinde sandalyelerimiz 22 ila 28 adetlik dikey istiflere ulaşabilmektedir.",
        "Rattan oturma gruplarında ve dikdörtgen yemek masalarında uyguladığımız demonte (KD) çift oluklu karton kutulama sistemi ise hem taşıma esnasındaki darbe riskini en aza indirir hem de 40' High Cube konteyner hacminin tamamına yakınını verimli kullanmamızı sağlar.",
        "İhracat ekibimiz, karma konteyner (sıcak satış sandalye + masa + şezlong kombinasyonları) taleplerinde müşterilerimize yükleme öncesi net CBM ve palet planlaması sunmaktadır.",
      ],
      en: [
        "In international B2B outdoor furniture supply, landed unit cost at the destination port is shaped directly by nesting geometry. By engineering leg splay and under-seat clearance during mold design, our monoblock chairs stack 22 to 28 units high without surface wedging.",
        "For larger lounge ensembles and dining tables, flat-pack knock-down (KD) double-wall export cartons protect matte surfaces in transit while utilizing the full internal cube of 40' High Cube containers and tautliner trucks.",
        "Our Gaziantep export desk prepares tailored mixed-container loading plans—combining chairs, bistro tables, rattan sets, and sun loungers—so distributors can balance inventory assortments in a single shipment.",
      ],
    },
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

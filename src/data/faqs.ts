import type { LocalizedText } from "./catalog";

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQS: FaqItem[] = [
  {
    id: "manufacturing-location",
    question: {
      tr: "Açelya Plastik üretim tesisi nerede bulunmaktadır?",
      en: "Where is Açelya Plastik's manufacturing facility located?",
    },
    answer: {
      tr: "Üretim tesisimiz ve şirket merkezimiz Gaziantep Başpınar (Organize) OSB Mah. O.S.B 3. Bölge Kamil Şerbetçi Bulvarı No:22 Şehitkamil/Gaziantep adresinde faaliyet göstermektedir. Mersin ve İskenderun limanlarına yakın konumu sayesinde deniz ve kara yolu ihracat sevkiyatlarına hızlı erişim sağlar.",
      en: "Our manufacturing plant and corporate headquarters are located at Başpınar Organized Industrial Zone (3rd Region), Kamil Şerbetçi Blvd. No: 22, Şehitkamil, Gaziantep, Türkiye—offering direct highway access to Mersin and İskenderun Mediterranean container ports and overland freight corridors.",
    },
  },
  {
    id: "material-uv-resistance",
    question: {
      tr: "Ürünlerinizde hangi hammadde kullanılıyor, güneş ve dış ortam dayanımı nasıldır?",
      en: "What raw materials are used, and how weather-resistant are Açelya Outdoor products?",
    },
    answer: {
      tr: "Açelya Outdoor koleksiyonlarında %100 orijinal (virgin) polipropilen, ticari serilerde cam elyaf (fiberglass) takviyesi ve UV-8 ışık stabilizatörü kullanılmaktadır. Ürünlerimiz yoğun güneş ışınımı altında sararma ve solmaya, neme, tuzlu suya ve -20°C ile +55°C arası sıcaklık değişimlerine karşı yüksek direnç gösterir.",
      en: "Açelya Outdoor products are injection-molded from 100% virgin polypropylene compounded with UV-8 light stabilizers and glass-fiber reinforcement on contract seating models. They resist fading, humidity, chlorine, coastal salt spray, and ambient temperatures from -20°C to +55°C.",
    },
  },
  {
    id: "moq-container-mixing",
    question: {
      tr: "Toptan ve ihracat siparişlerinde karma konteyner veya tır yüklemesi yapılabiliyor mu?",
      en: "Do you support mixed-container or full-truckload wholesale orders?",
    },
    answer: {
      tr: "Evet. 20' DC, 40' HC konteyner veya tam tır siparişlerinde sandalye, masa, rattan oturma grubu ve şezlong modellerimizi aynı sevkiyatta karma (mixed load) olarak planlayabiliyoruz. İhracat ekibimiz sipariş adedinize göre optimum CBM ve palet dizilim tablosunu paylaşmaktadır.",
      en: "Yes. We support mixed-SKU loading across 20' DC containers, 40' High Cube containers, and full trucks—allowing distributors and hospitality buyers to combine armchairs, tables, rattan lounge sets, and sun loungers in one optimized shipment.",
    },
  },
  {
    id: "custom-color-branding",
    question: {
      tr: "Proje veya zincir mağaza siparişlerinde özel renk üretimi yapılıyor mu?",
      en: "Can custom RAL/Pantone colors or private-label packaging be produced for volume orders?",
    },
    answer: {
      tr: "Standart renk paletimizin (Mat Antrasit, Kum Beji, Kırık Beyaz, Akdeniz Zeytin, Toprak Vizon, Tik Okr) yanı sıra, konteyner bazlı yüksek adetli siparişlerde kurumsal kimliğinize uygun özel masterbatch renk ve barkodlu koli/etiket üretimi gerçekleştirilebilmektedir.",
      en: "Alongside our six stocked architectural colors, container-volume orders qualify for custom masterbatch color matching (RAL/Pantone) as well as custom barcode labeling and export carton specifications.",
    },
  },
  {
    id: "maintenance-cleaning",
    question: {
      tr: "Polipropilen dış mekan mobilyalarının bakımı ve temizliği nasıl yapılır?",
      en: "How should polypropylene outdoor furniture be cleaned and maintained?",
    },
    answer: {
      tr: "Gözeneksiz mat yüzey yapısı sayesinde boyama, vernik veya mevsimlik koruyucu yağ gerektirmez. Ilık su, nötr pH'lı sabun ve yumuşak bir bezle kolayca temizlenir; aşındırıcı solvent ve tel sünger kullanılmaması önerilir.",
      en: "Our non-porous matte polypropylene surfaces require zero painting, sealing, or seasonal oiling. Routine cleaning requires only mild pH-neutral soap, water, and a soft cloth.",
    },
  },
];

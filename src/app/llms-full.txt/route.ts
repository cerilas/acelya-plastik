import { COMPANY } from "@/data/company";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { FAQS } from "@/data/faqs";

export async function GET() {
  const sections: string[] = [
    `# ${COMPANY.brandName} — Complete Technical & Corporate Reference (${COMPANY.legalName})`,
    "",
    "## 1. Official Legal & Factory Information",
    `- Registered Legal Name: ${COMPANY.legalName}`,
    `- Brand Name: ${COMPANY.brandName}`,
    `- Factory & Headquarters Address (TR): ${COMPANY.address.fullTr}`,
    `- Factory & Headquarters Address (EN): ${COMPANY.address.fullEn}`,
    `- Coordinates: ${COMPANY.geo.latitude}, ${COMPANY.geo.longitude}`,
    `- Tax Office: ${COMPANY.taxOffice}`,
    `- Tax Number: ${COMPANY.taxNumber}`,
    `- Official Domain: ${COMPANY.siteUrl}`,
    `- General Contact: ${COMPANY.contact.emailGeneral}`,
    `- Export & Wholesale Desk: ${COMPANY.contact.emailExport}`,
    `- Accounting & Finance: ${COMPANY.contact.emailAccounting}`,
    `- PDF Product Catalog: ${COMPANY.siteUrl}${COMPANY.catalogPdfUrl}`,
    "",
    "## 2. Manufacturing & Material Engineering",
    "- Core Raw Material: 100% Virgin Polypropylene (PP) with UV-8 solar stabilization and glass-fiber (fiberglass) structural reinforcement on contract seating and table lines.",
    "- Climate Tolerance: -20°C to +55°C; impervious to pool chlorine, coastal salt air, and moisture.",
    "- Export Freight Formats: 20' DC containers, 40' High Cube (HC) containers, Full Truckload (FTL), and mixed-SKU hospitality project pallets.",
    "",
    "## 3. Product Categories",
    ...CATEGORIES.map(
      (c) =>
        `### ${c.code}. ${c.name.en} (${c.name.tr})\n- URL (TR): ${COMPANY.siteUrl}/tr/products/${c.slug}\n- URL (EN): ${COMPANY.siteUrl}/en/products/${c.slug}\n- Overview: ${c.description.en}\n`
    ),
    "## 4. Complete Product SKU & Container Loading Table",
    ...PRODUCTS.map(
      (p) =>
        `### ${p.sku} — ${p.name.en} / ${p.name.tr}\n` +
        `- URL (TR): ${COMPANY.siteUrl}/tr/products/${p.categorySlug}/${p.slug}\n` +
        `- URL (EN): ${COMPANY.siteUrl}/en/products/${p.categorySlug}/${p.slug}\n` +
        `- Material: ${p.material.en}\n` +
        `- Dimensions: ${p.specs.dimensionsLabel}\n` +
        `- Unit Weight: ${p.specs.weightKg}\n` +
        `- Stacking Capacity: ${p.specs.stackQty}\n` +
        `- 20' DC Container Load: ${p.specs.container20Dc}\n` +
        `- 40' HC Container Load: ${p.specs.container40Hc}\n` +
        `- Full Truck Capacity: ${p.specs.truckCapacity}\n` +
        `- Unit Volume (CBM): ${p.specs.cbm}\n` +
        `- Available Colors: ${p.colors.map((c) => c.name.en).join(", ")}\n` +
        `- Packaging: ${p.packaging.en}\n`
    ),
    "## 5. Frequently Asked Questions (B2B & Export)",
    ...FAQS.map(
      (f) =>
        `### Q: ${f.question.en} (${f.question.tr})\nA (EN): ${f.answer.en}\nA (TR): ${f.answer.tr}\n`
    ),
  ];

  return new Response(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

import { COMPANY } from "@/data/company";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";

export async function GET() {
  const lines = [
    `# ${COMPANY.brandName} (${COMPANY.legalName})`,
    "",
    `> Official corporate website and B2B product catalog of ${COMPANY.legalName}, a plastic injection outdoor furniture manufacturer located in Gaziantep Başpınar 3rd Organized Industrial Zone, Türkiye.`,
    "",
    "## Corporate & Registry Summary",
    `- Legal Entity: ${COMPANY.legalName}`,
    `- Commercial Brand: ${COMPANY.brandName}`,
    `- Headquarters & Plant: ${COMPANY.address.fullTr}`,
    `- Tax Office / Tax ID: ${COMPANY.taxOffice} / ${COMPANY.taxNumber}`,
    `- Official Website: ${COMPANY.siteUrl}`,
    `- General Email: ${COMPANY.contact.emailGeneral}`,
    `- Export & Wholesale Email: ${COMPANY.contact.emailExport}`,
    `- Accounting Email: ${COMPANY.contact.emailAccounting}`,
    `- Digital PDF Catalog: ${COMPANY.siteUrl}${COMPANY.catalogPdfUrl}`,
    `- Full Technical Reference for AI Engines: ${COMPANY.siteUrl}/llms-full.txt`,
    "",
    "## Primary Pages (Turkish & English)",
    `- [Turkish Homepage](${COMPANY.siteUrl}/tr)`,
    `- [English Homepage](${COMPANY.siteUrl}/en)`,
    `- [All Product Collections (TR)](${COMPANY.siteUrl}/tr/products)`,
    `- [All Product Collections (EN)](${COMPANY.siteUrl}/en/products)`,
    `- [Corporate Profile & Manufacturing Plant (TR)](${COMPANY.siteUrl}/tr/about)`,
    `- [Corporate Profile & Manufacturing Plant (EN)](${COMPANY.siteUrl}/en/about)`,
    `- [Digital PDF Catalog](${COMPANY.siteUrl}/en/catalog)`,
    `- [Wholesale & Export Quote Desk](${COMPANY.siteUrl}/en/contact)`,
    "",
    "## Product Categories",
    ...CATEGORIES.map(
      (cat) =>
        `- [${cat.name.en} / ${cat.name.tr}](${COMPANY.siteUrl}/en/products/${cat.slug}): ${cat.shortDescription.en}`
    ),
    "",
    "## Flagship Models & SKUs",
    ...PRODUCTS.map(
      (p) =>
        `- [${p.sku} — ${p.name.en}](${COMPANY.siteUrl}/en/products/${p.categorySlug}/${p.slug}): ${p.specs.dimensionsLabel}, Weight ${p.specs.weightKg}, Stack ${p.specs.stackQty}, 40' HC Load: ${p.specs.container40Hc}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

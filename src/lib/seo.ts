import type { Metadata } from "next";
import { SITE_URL, type Locale } from "@/i18n/config";
import { COMPANY } from "@/data/company";
import type { Product, Category } from "@/data/catalog";
import { tText } from "@/data/catalog";
import type { Article } from "@/data/articles";
import { FAQS } from "@/data/faqs";

export function buildPageMetadata({
  locale,
  path = "",
  title,
  description,
  ogImage = "/brand/og-cover.jpg",
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  ogImage?: string;
}): Metadata {
  const cleanPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  const canonicalUrl = `${SITE_URL}/${locale}${cleanPath}`;
  const trUrl = `${SITE_URL}/tr${cleanPath}`;
  const enUrl = `${SITE_URL}/en${cleanPath}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        tr: trUrl,
        en: enUrl,
        "x-default": trUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: `${COMPANY.brandName} · ${COMPANY.shortName}`,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${COMPANY.brandName} - ${COMPANY.legalName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function buildOrganizationJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "Manufacturer"],
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY.legalName,
        alternateName: [COMPANY.brandName, COMPANY.shortName],
        legalName: COMPANY.legalName,
        taxID: COMPANY.taxNumber,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/logo.svg`,
        },
        image: `${SITE_URL}/brand/og-cover.jpg`,
        email: COMPANY.contact.emailGeneral,
        description:
          locale === "tr"
            ? "Gaziantep Başpınar 3. Organize Sanayi Bölgesi'nde UV-8 stabilize polipropilen ve cam elyaf takviyeli dış mekan mobilyaları üreticisi."
            : "Manufacturer of UV-8 stabilized polypropylene and fiberglass-reinforced architectural outdoor furniture in Gaziantep Başpınar 3rd Organized Industrial Zone, Türkiye.",
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.address.streetAddress,
          addressLocality: COMPANY.address.district,
          addressRegion: COMPANY.address.city,
          postalCode: COMPANY.address.postalCode,
          addressCountry: COMPANY.address.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: COMPANY.geo.latitude,
          longitude: COMPANY.geo.longitude,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: COMPANY.contact.emailExport,
            availableLanguage: ["Turkish", "English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: COMPANY.contact.emailGeneral,
            availableLanguage: ["Turkish", "English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "billing support",
            email: COMPANY.contact.emailAccounting,
            availableLanguage: ["Turkish", "English"],
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${COMPANY.brandName} | ${COMPANY.shortName}`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["tr-TR", "en-US"],
      },
    ],
  };
}

export function buildFaqJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: tText(item.question, locale),
      acceptedAnswer: {
        "@type": "Answer",
        text: tText(item.answer, locale),
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export function buildCategoryItemListJsonLd(
  locale: Locale,
  category: Category,
  products: Product[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: tText(category.name, locale),
    description: tText(category.description, locale),
    numberOfItems: products.length,
    itemListElement: products.map((prod, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `${SITE_URL}/${locale}/products/${prod.categorySlug}/${prod.slug}`,
      name: `${tText(prod.name, locale)} (${prod.sku})`,
    })),
  };
}

export function buildProductJsonLd(
  locale: Locale,
  product: Product,
  category: Category
) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: product.sku,
    mpn: product.sku,
    name: tText(product.name, locale),
    description: tText(product.description, locale),
    category: tText(category.name, locale),
    material: tText(product.material, locale),
    image: product.images.map((img) => `${SITE_URL}${img}`),
    brand: {
      "@type": "Brand",
      name: COMPANY.brandName,
    },
    manufacturer: {
      "@id": `${SITE_URL}/#organization`,
    },
    color: product.colors.map((c) => tText(c.name, locale)),
    width: {
      "@type": "QuantitativeValue",
      value: product.specs.widthCm,
      unitCode: "CMT",
    },
    depth: {
      "@type": "QuantitativeValue",
      value: product.specs.depthCm,
      unitCode: "CMT",
    },
    height: {
      "@type": "QuantitativeValue",
      value: product.specs.heightCm,
      unitCode: "CMT",
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Unit Weight",
        value: product.specs.weightKg,
      },
      {
        "@type": "PropertyValue",
        name: "Stacking Capacity",
        value: product.specs.stackQty,
      },
      {
        "@type": "PropertyValue",
        name: "40' HC Container Loading",
        value: product.specs.container40Hc,
      },
      {
        "@type": "PropertyValue",
        name: "Full Truck Capacity",
        value: product.specs.truckCapacity,
      },
      {
        "@type": "PropertyValue",
        name: "Volume (CBM)",
        value: product.specs.cbm,
      },
    ],
  };
}

export function buildArticleJsonLd(locale: Locale, article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tText(article.title, locale),
    description: tText(article.excerpt, locale),
    image: `${SITE_URL}${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    mainEntityOfPage: `${SITE_URL}/${locale}/news/${article.slug}`,
  };
}

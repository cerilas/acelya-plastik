import type { MetadataRoute } from "next";
import { locales, SITE_URL } from "@/i18n/config";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { ARTICLES } from "@/data/articles";

const STATIC_DATE = new Date("2026-10-15T09:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  const staticPaths = ["", "/products", "/about", "/catalog", "/news", "/contact"];

  for (const path of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: STATIC_DATE,
        changeFrequency: path === "" || path === "/products" ? "weekly" : "monthly",
        priority: path === "" ? 1.0 : path === "/products" ? 0.9 : 0.8,
        alternates: {
          languages: {
            tr: `${SITE_URL}/tr${path}`,
            en: `${SITE_URL}/en${path}`,
            "x-default": `${SITE_URL}/tr${path}`,
          },
        },
      });
    }
  }

  for (const cat of CATEGORIES) {
    const path = `/products/${cat.slug}`;
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: STATIC_DATE,
        changeFrequency: "weekly",
        priority: 0.85,
        alternates: {
          languages: {
            tr: `${SITE_URL}/tr${path}`,
            en: `${SITE_URL}/en${path}`,
            "x-default": `${SITE_URL}/tr${path}`,
          },
        },
      });
    }
  }

  for (const prod of PRODUCTS) {
    const path = `/products/${prod.categorySlug}/${prod.slug}`;
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: STATIC_DATE,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            tr: `${SITE_URL}/tr${path}`,
            en: `${SITE_URL}/en${path}`,
            "x-default": `${SITE_URL}/tr${path}`,
          },
        },
      });
    }
  }

  for (const article of ARTICLES) {
    const path = `/news/${article.slug}`;
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date(`${article.publishedAt}T09:00:00Z`),
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: {
          languages: {
            tr: `${SITE_URL}/tr${path}`,
            en: `${SITE_URL}/en${path}`,
            "x-default": `${SITE_URL}/tr${path}`,
          },
        },
      });
    }
  }

  return entries;
}

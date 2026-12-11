import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  hasLocale,
  localePath,
  locales,
  SITE_URL,
  type Locale,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  CATEGORIES,
  getCategoryBySlug,
  getProductsByCategory,
  tText,
} from "@/data/catalog";
import {
  buildBreadcrumbJsonLd,
  buildCategoryItemListJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { ProductCatalogExplorer } from "@/components/ProductCatalogExplorer";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    CATEGORIES.map((cat) => ({
      locale,
      category: cat.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category: categorySlug } = await params;
  if (!hasLocale(locale)) return {};
  const cat = getCategoryBySlug(categorySlug);
  if (!cat) return {};
  return buildPageMetadata({
    locale,
    path: `/products/${cat.slug}`,
    title: `${tText(cat.name, locale)} | Açelya Outdoor`,
    description: tText(cat.description, locale),
    ogImage: cat.image,
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: rawLocale, category: categorySlug } = await params;
  if (!hasLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const category = getCategoryBySlug(categorySlug);
  if (!category) notFound();

  const dict = getDictionary(locale);
  const categoryProducts = getProductsByCategory(category.slug);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.products.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    {
      name: dict.products.breadcrumbProducts,
      url: `${SITE_URL}/${locale}/products`,
    },
    {
      name: tText(category.name, locale),
      url: `${SITE_URL}/${locale}/products/${category.slug}`,
    },
  ]);

  const itemListJsonLd = buildCategoryItemListJsonLd(
    locale,
    category,
    categoryProducts
  );

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={itemListJsonLd} />

      <InnerPageHeader
        eyebrow={`${category.code} · ${dict.home.categoriesEyebrow}`}
        title={tText(category.name, locale)}
        subtitle={tText(category.description, locale)}
        backgroundImage={category.image}
        breadcrumbs={[
          { label: dict.products.breadcrumbHome, href: localePath(locale) },
          {
            label: dict.products.breadcrumbProducts,
            href: localePath(locale, "/products"),
          },
          { label: tText(category.name, locale) },
        ]}
      />

      <section className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogExplorer
            locale={locale}
            products={categoryProducts}
            activeCategorySlug={category.slug}
            dictProducts={dict.products}
          />
        </div>
      </section>
    </>
  );
}

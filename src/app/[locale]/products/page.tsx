import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, SITE_URL, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  CATEGORIES,
  getProductsByCategory,
  PRODUCTS,
  tText,
} from "@/data/catalog";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { ProductCatalogExplorer } from "@/components/ProductCatalogExplorer";
import { ArrowRightIcon } from "@/components/Icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/products",
    title: dict.meta.productsTitle,
    description: dict.meta.productsDescription,
  });
}

export default async function ProductsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.products.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    {
      name: dict.products.breadcrumbProducts,
      url: `${SITE_URL}/${locale}/products`,
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <InnerPageHeader
        eyebrow={dict.home.categoriesEyebrow}
        title={dict.products.allCollectionsHeading}
        subtitle={dict.products.allCollectionsSub}
        breadcrumbs={[
          { label: dict.products.breadcrumbHome, href: localePath(locale) },
          { label: dict.products.breadcrumbProducts },
        ]}
      />

      {/* Editorial Numbered Collection Overview Cards */}
      <section className="bg-surface py-14 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat, idx) => {
              const count = getProductsByCategory(cat.slug).length;
              const href = localePath(locale, `/products/${cat.slug}`);
              const isWideLast = idx === CATEGORIES.length - 1 && CATEGORIES.length % 3 === 1;
              return (
                <div
                  key={cat.slug}
                  className={`flex flex-col justify-between overflow-hidden rounded-md border border-line bg-canvas ${
                    isWideLast ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <div>
                    <Link
                      href={href}
                      className={`block overflow-hidden ${
                        isWideLast ? "aspect-[16/10] lg:aspect-[24/8]" : "aspect-[16/10]"
                      }`}
                    >
                      <img
                        src={cat.image}
                        alt={tText(cat.name, locale)}
                        width={640}
                        height={400}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </Link>
                    <div className="p-5">
                      <div className="flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-brand-gold-text">
                          {cat.code}
                        </span>
                        <span className="text-ink-muted tabular-nums">
                          {count} {dict.products.modelsCount}
                        </span>
                      </div>
                      <h2 className="mt-2 text-lg font-bold text-ink">
                        <Link href={href} className="hover:text-brand-gold-text">
                          {tText(cat.name, locale)}
                        </Link>
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                        {tText(cat.description, locale)}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line bg-surface px-5 py-3">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink hover:text-brand-gold-text"
                    >
                      <span>{dict.products.browseCategory}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full Interactive Product Filter & SKU Explorer */}
      <section className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProductCatalogExplorer
            locale={locale}
            products={PRODUCTS}
            dictProducts={dict.products}
          />
        </div>
      </section>
    </>
  );
}

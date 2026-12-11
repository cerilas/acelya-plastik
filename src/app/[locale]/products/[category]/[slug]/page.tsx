import React from "react";
import Link from "next/link";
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
  getCategoryBySlug,
  getProductBySlug,
  getProductsByCategory,
  PRODUCTS,
  tText,
} from "@/data/catalog";
import { COMPANY } from "@/data/company";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildProductJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ProductDetailGallery } from "@/components/ProductDetailGallery";
import { ProductCard } from "@/components/ProductCard";
import { ArrowLeftIcon, ArrowRightIcon, DownloadIcon } from "@/components/Icons";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    PRODUCTS.map((p) => ({
      locale,
      category: p.categorySlug,
      slug: p.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, category, slug } = await params;
  if (!hasLocale(locale)) return {};
  const product = getProductBySlug(category, slug);
  if (!product) return {};
  return buildPageMetadata({
    locale,
    path: `/products/${product.categorySlug}/${product.slug}`,
    title: `${tText(product.name, locale)} (${product.sku}) | Açelya Outdoor`,
    description: `${tText(product.subtitle, locale)} — ${
      product.specs.dimensionsLabel
    }, 40' HC: ${product.specs.container40Hc}. ${tText(
      product.description,
      locale
    )}`,
    ogImage: product.images[0],
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; category: string; slug: string }>;
}) {
  const { locale: rawLocale, category: categorySlug, slug } = await params;
  if (!hasLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;

  const category = getCategoryBySlug(categorySlug);
  const product = getProductBySlug(categorySlug, slug);
  if (!category || !product) notFound();

  const dict = getDictionary(locale);
  const related = getProductsByCategory(category.slug)
    .filter((p) => p.sku !== product.sku)
    .slice(0, 3);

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
    {
      name: `${tText(product.name, locale)} (${product.sku})`,
      url: `${SITE_URL}/${locale}/products/${category.slug}/${product.slug}`,
    },
  ]);

  const productJsonLd = buildProductJsonLd(locale, product, category);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={productJsonLd} />

      {/* Top Breadcrumb & Back Strip */}
      <div className="bg-obsidian pt-24 pb-5 text-white border-b border-line-dark">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
              <li>
                <Link href={localePath(locale)} className="hover:text-brand-gold">
                  {dict.products.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={localePath(locale, "/products")}
                  className="hover:text-brand-gold"
                >
                  {dict.products.breadcrumbProducts}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={localePath(locale, `/products/${category.slug}`)}
                  className="hover:text-brand-gold"
                >
                  {tText(category.name, locale)}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-mono font-semibold text-brand-gold">
                {product.sku}
              </li>
            </ol>
          </nav>

          <Link
            href={localePath(locale, `/products/${category.slug}`)}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 hover:text-brand-gold"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>{dict.products.backToCategory}</span>
          </Link>
        </div>
      </div>

      {/* Main 50/50 Product Technical Specification Card */}
      <section className="bg-canvas py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 rounded-md border border-line bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Interactive Image + Vector CAD Schematic Gallery */}
            <div className="lg:col-span-6">
              <ProductDetailGallery
                product={product}
                locale={locale}
                dictProducts={dict.products}
              />
            </div>

            {/* Right: Specifications, Colors & Export Quote Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold-text">
                    {product.sku} · {tText(category.name, locale)}
                  </span>
                </div>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  {tText(product.name, locale)}
                </h1>

                <p className="mt-2 text-sm font-medium text-ink-muted">
                  {tText(product.subtitle, locale)}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-ink-secondary">
                  {tText(product.description, locale)}
                </p>

                {/* Color Options */}
                <div className="mt-6">
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-ink-muted">
                    {dict.products.availableColors}
                  </h2>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.colors.map((c) => (
                      <span
                        key={c.id}
                        className="inline-flex items-center gap-2 rounded border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                          aria-hidden="true"
                        />
                        <span>{tText(c.name, locale)}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tabular Technical & Export Container Table */}
                <div className="mt-7">
                  <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-ink-muted">
                    {dict.products.specsHeading}
                  </h2>

                  <dl className="mt-3 divide-y divide-line border-y border-line text-sm">
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.dimensions}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                        {product.specs.dimensionsLabel}
                      </dd>
                    </div>
                    {product.specs.seatHeightCm && (
                      <div className="grid grid-cols-2 py-2.5">
                        <dt className="text-ink-secondary">{dict.products.seatHeight}</dt>
                        <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                          {product.specs.seatHeightCm} cm
                        </dd>
                      </div>
                    )}
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.unitWeight}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                        {product.specs.weightKg}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.stackCapacity}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                        {product.specs.stackQty}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.container20}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                        {product.specs.container20Dc}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.container40}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-brand-gold-text">
                        {product.specs.container40Hc}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.truckLoad}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                        {product.specs.truckCapacity}
                      </dd>
                    </div>
                    <div className="grid grid-cols-2 py-2.5">
                      <dt className="text-ink-secondary">{dict.products.volumeCbm}</dt>
                      <dd className="text-right font-mono font-semibold tabular-nums text-ink">
                        {product.specs.cbm}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Material & Packaging Details */}
                <dl className="mt-5 space-y-2.5 rounded border border-line bg-canvas p-4 text-xs">
                  <div>
                    <dt className="font-bold text-ink">{dict.products.materialLabel}:</dt>
                    <dd className="text-ink-secondary">{tText(product.material, locale)}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">{dict.products.applicationsLabel}:</dt>
                    <dd className="text-ink-secondary">{tText(product.applications, locale)}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-ink">{dict.products.packagingLabel}:</dt>
                    <dd className="text-ink-secondary">{tText(product.packaging, locale)}</dd>
                  </div>
                </dl>
              </div>

              {/* Quote & PDF Catalog Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`${localePath(locale, "/contact")}?product=${encodeURIComponent(
                    `${product.sku} - ${tText(product.name, locale)}`
                  )}`}
                  className="inline-flex items-center gap-2.5 rounded bg-brand-gold px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-brand-gold-hover"
                >
                  <span>{dict.products.requestExportQuote}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>

                <a
                  href={COMPANY.catalogPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded border border-line bg-canvas px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-brand-gold"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>PDF {dict.nav.catalog}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Related Models */}
          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold tracking-tight text-ink">
                {dict.products.relatedHeading}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ProductCard
                    key={item.sku}
                    product={item}
                    locale={locale}
                    dictProducts={dict.products}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

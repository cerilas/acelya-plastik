import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import {
  CATEGORIES,
  getFeaturedProducts,
  getProductsByCategory,
  tText,
} from "@/data/catalog";
import { ARTICLES } from "@/data/articles";
import { FAQS } from "@/data/faqs";
import { COMPANY } from "@/data/company";
import { buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { HeroSlider } from "@/components/HeroSlider";
import { SignatureShowcase } from "@/components/SignatureShowcase";
import { ExportMapGraphic } from "@/components/ExportMapGraphic";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/Icons";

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
    path: "",
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <JsonLd data={buildFaqJsonLd(locale)} />

      {/* 1. Full-Bleed Architectural Hero Slider */}
      <HeroSlider locale={locale} dict={dict.hero} />

      {/* 2. Dark Technical Specification Ticker Strip */}
      <div
        className="overflow-hidden border-b border-line-dark bg-[#161614] py-3.5 text-neutral-200"
        aria-label="Manufacturing specifications"
      >
        <div className="ticker-track items-center">
          {[...dict.ticker, ...dict.ticker].map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-6 px-4 text-xs font-medium tracking-wide whitespace-nowrap"
            >
              <span>{item}</span>
              <span
                className="h-1.5 w-1.5 bg-brand-gold shrink-0"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Corporate & Manufacturing Excellence Split Section */}
      <section className="bg-surface py-20 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                  {dict.home.aboutEyebrow}
                </p>
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {dict.home.aboutTitle}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-secondary">
                {dict.home.aboutText1}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {dict.home.aboutText2}
              </p>

              <div className="mt-7 border-l-2 border-brand-gold bg-canvas px-4 py-3 text-xs text-ink-secondary">
                <p className="font-bold text-ink">{COMPANY.legalName}</p>
                <p className="mt-0.5">{COMPANY.address.fullTr}</p>
              </div>

              <div className="mt-8">
                <Link
                  href={localePath(locale, "/about")}
                  className="inline-flex items-center gap-2.5 rounded bg-obsidian px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-gold hover:text-obsidian"
                >
                  <span>{dict.home.aboutCta}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-md border border-line bg-canvas">
                <img
                  src="/images/facility/gaziantep-plant.webp"
                  alt={COMPANY.legalName}
                  width={1200}
                  height={800}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-line bg-surface px-5 py-3.5 text-xs">
                  <span className="font-mono font-semibold text-ink">
                    BAŞPINAR 3. OSB · ŞEHİTKAMİL / GAZİANTEP
                  </span>
                  <span className="font-mono text-brand-gold-text">
                    UV-8 · PP + GF
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Collections Grid (6 Populated Lines) */}
      <section className="bg-canvas py-20 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                  {dict.home.categoriesEyebrow}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {dict.home.categoriesTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                {dict.home.categoriesSubtitle}
              </p>
            </div>

            <Link
              href={localePath(locale, "/products")}
              className="inline-flex shrink-0 items-center gap-2 rounded border border-line bg-surface px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-brand-gold hover:bg-brand-gold-soft"
            >
              <span>{dict.home.viewAllProducts}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat, idx) => {
              const count = getProductsByCategory(cat.slug).length;
              const isWideLast = idx === CATEGORIES.length - 1 && CATEGORIES.length % 3 === 1;
              return (
                <Link
                  key={cat.slug}
                  href={localePath(locale, `/products/${cat.slug}`)}
                  className={`group relative overflow-hidden rounded-md border border-line bg-obsidian ${
                    isWideLast
                      ? "aspect-[16/10] sm:col-span-2 lg:col-span-3 lg:aspect-[21/7]"
                      : "aspect-[16/11]"
                  }`}
                >
                  <img
                    src={cat.image}
                    alt={tText(cat.name, locale)}
                    width={800}
                    height={550}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-transparent" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                    <span className="rounded bg-obsidian/75 px-2.5 py-1 font-mono text-[11px] font-bold text-brand-gold backdrop-blur-xs">
                      {cat.code}
                    </span>
                    <span className="rounded bg-obsidian/75 px-2.5 py-1 font-mono text-[11px] text-neutral-200 tabular-nums backdrop-blur-xs">
                      {count} {dict.products.modelsCount}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {tText(cat.name, locale)}
                      </h3>
                      <p className="mt-1 line-clamp-1 text-xs text-neutral-300">
                        {tText(cat.shortDescription, locale)}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-brand-gold text-obsidian transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowUpRightIcon className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Signature Outdoor Highlights (Interactive Tabbed Technical & CAD Showcase) */}
      <section className="bg-surface py-20 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end mb-8">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                  {dict.home.signatureEyebrow}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {dict.home.signatureTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-secondary sm:text-base">
                {dict.home.signatureSubtitle}
              </p>
            </div>

            <Link
              href={localePath(locale, "/products")}
              className="inline-flex shrink-0 items-center gap-2 rounded border border-line bg-canvas px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-brand-gold"
            >
              <span>{dict.home.viewAllProducts}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <SignatureShowcase
            locale={locale}
            products={featuredProducts}
            dictProducts={dict.products}
          />
        </div>
      </section>

      {/* 6. Material & Quality Engineering Matrix */}
      <section className="bg-canvas py-20 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                {dict.home.engineeringEyebrow}
              </p>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {dict.home.engineeringTitle}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.home.engineeringItems.map((item) => (
              <div
                key={item.code}
                className="rounded-md border border-line bg-surface p-6"
              >
                <span className="inline-block rounded bg-brand-gold-soft px-2.5 py-1 font-mono text-xs font-bold text-brand-gold-text tabular-nums">
                  {item.code}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Global Supply & Gaziantep Export Logistics Network */}
      <section className="bg-surface py-20 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                  {dict.home.logisticsEyebrow}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {dict.home.logisticsTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {dict.home.logisticsText}
              </p>

              <div className="mt-8 space-y-4">
                {dict.home.logisticsMetrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-start gap-4 rounded border border-line bg-canvas p-4"
                  >
                    <div className="min-w-28 border-r border-line pr-4">
                      <p className="font-mono text-xl font-bold text-ink tabular-nums">
                        {m.value}
                      </p>
                      <p className="font-mono text-[11px] font-semibold text-brand-gold-text">
                        {m.unit}
                      </p>
                    </div>
                    <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ExportMapGraphic locale={locale} />
            </div>
          </div>
        </div>
      </section>

      {/* 8. Corporate News & Production Notes */}
      <section className="bg-canvas py-20 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                  {dict.home.newsEyebrow}
                </p>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {dict.home.newsTitle}
              </h2>
            </div>

            <Link
              href={localePath(locale, "/news")}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink hover:text-brand-gold-text"
            >
              <span>{dict.nav.news}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {ARTICLES.map((art) => {
              const artHref = localePath(locale, `/news/${art.slug}`);
              return (
                <article
                  key={art.slug}
                  className="flex flex-col justify-between overflow-hidden rounded-md border border-line bg-surface transition-colors hover:border-brand-gold"
                >
                  <div>
                    <Link href={artHref} className="block aspect-[16/10] overflow-hidden bg-canvas">
                      <img
                        src={art.image}
                        alt={tText(art.title, locale)}
                        width={640}
                        height={400}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="p-6">
                      <div className="flex items-center justify-between text-[11px] font-mono text-ink-muted tabular-nums">
                        <span className="font-semibold text-brand-gold-text">
                          {tText(art.categoryLabel, locale)}
                        </span>
                        <time dateTime={art.publishedAt}>{art.publishedAt}</time>
                      </div>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-ink">
                        <Link href={artHref} className="hover:text-brand-gold-text">
                          {tText(art.title, locale)}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary line-clamp-3">
                        {tText(art.excerpt, locale)}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-line px-6 py-3.5">
                    <Link
                      href={artHref}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink hover:text-brand-gold-text"
                    >
                      <span>{dict.home.readArticle}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Structured Manufacturing & B2B Export FAQ (GEO & SEO Rich Section) */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
              {dict.home.faqEyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink">
              {dict.home.faqTitle}
            </h2>
          </div>

          <FaqAccordion items={FAQS} locale={locale} />
        </div>
      </section>
    </>
  );
}

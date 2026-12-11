import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, SITE_URL, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { ARTICLES } from "@/data/articles";
import { tText } from "@/data/catalog";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";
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
    path: "/news",
    title: dict.meta.newsTitle,
    description: dict.meta.newsDescription,
  });
}

export default async function NewsListPage({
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
    { name: dict.news.heading, url: `${SITE_URL}/${locale}/news` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <InnerPageHeader
        eyebrow={dict.news.eyebrow}
        title={dict.news.heading}
        subtitle={dict.news.subtitle}
        breadcrumbs={[
          { label: dict.products.breadcrumbHome, href: localePath(locale) },
          { label: dict.news.heading },
        ]}
      />

      <section className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {ARTICLES.map((art) => {
            const href = localePath(locale, `/news/${art.slug}`);
            return (
              <article
                key={art.slug}
                className="grid grid-cols-1 overflow-hidden rounded-md border border-line bg-surface transition-colors hover:border-brand-gold lg:grid-cols-12"
              >
                <Link
                  href={href}
                  className="block aspect-[16/10] overflow-hidden bg-canvas lg:col-span-5 lg:aspect-auto"
                >
                  <img
                    src={art.image}
                    alt={tText(art.title, locale)}
                    width={800}
                    height={520}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted tabular-nums">
                      <span className="font-bold text-brand-gold-text">
                        {tText(art.categoryLabel, locale)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={art.publishedAt}>{art.publishedAt}</time>
                      <span aria-hidden="true">·</span>
                      <span>{tText(art.readTime, locale)}</span>
                    </div>

                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink">
                      <Link href={href} className="hover:text-brand-gold-text">
                        {tText(art.title, locale)}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {tText(art.excerpt, locale)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-line">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink hover:text-brand-gold-text"
                    >
                      <span>{dict.home.readArticle}</span>
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

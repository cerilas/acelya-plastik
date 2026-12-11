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
import { ARTICLES, getArticleBySlug } from "@/data/articles";
import { tText } from "@/data/catalog";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    ARTICLES.map((art) => ({
      locale,
      slug: art.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(locale)) return {};
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return buildPageMetadata({
    locale,
    path: `/news/${article.slug}`,
    title: `${tText(article.title, locale)} | Açelya Plastik`,
    description: tText(article.excerpt, locale),
    ogImage: article.image,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!hasLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const dict = getDictionary(locale);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: dict.products.breadcrumbHome, url: `${SITE_URL}/${locale}` },
    { name: dict.news.heading, url: `${SITE_URL}/${locale}/news` },
    {
      name: tText(article.title, locale),
      url: `${SITE_URL}/${locale}/news/${article.slug}`,
    },
  ]);

  const articleJsonLd = buildArticleJsonLd(locale, article);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={articleJsonLd} />

      <div className="bg-obsidian pt-28 pb-10 text-white border-b border-line-dark">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href={localePath(locale, "/news")}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 hover:text-brand-gold"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>{dict.news.backToNews}</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs text-brand-gold tabular-nums">
            <span>{tText(article.categoryLabel, locale)}</span>
            <span className="text-neutral-600">·</span>
            <time dateTime={article.publishedAt} className="text-neutral-300">
              {dict.news.publishedOn}: {article.publishedAt}
            </time>
            <span className="text-neutral-600">·</span>
            <span className="text-neutral-300">
              {tText(article.readTime, locale)}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {tText(article.title, locale)}
          </h1>
        </div>
      </div>

      <article className="bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-md border border-line bg-canvas">
            <img
              src={article.image}
              alt={tText(article.title, locale)}
              width={1200}
              height={675}
              fetchPriority="high"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-6 border-l-2 border-brand-gold pl-6 text-base leading-relaxed text-ink-secondary">
            {article.paragraphs[locale].map((para) => (
              <p key={para.slice(0, 28)}>{para}</p>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">
              {dict.contact.formTitle}
            </p>
            <Link
              href={localePath(locale, "/contact")}
              className="inline-flex items-center gap-2 rounded bg-brand-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian hover:bg-brand-gold-hover"
            >
              <span>{dict.nav.requestQuote}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

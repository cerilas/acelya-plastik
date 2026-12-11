import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, SITE_URL, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { ArrowUpRightIcon, DownloadIcon } from "@/components/Icons";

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
    path: "/catalog",
    title: dict.meta.catalogTitle,
    description: dict.meta.catalogDescription,
  });
}

export default async function CatalogPage({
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
    { name: dict.nav.catalog, url: `${SITE_URL}/${locale}/catalog` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <InnerPageHeader
        eyebrow={dict.catalog.eyebrow}
        title={dict.catalog.heading}
        subtitle={dict.catalog.subtitle}
        breadcrumbs={[
          { label: dict.products.breadcrumbHome, href: localePath(locale) },
          { label: dict.nav.catalog },
        ]}
      />

      <section className="bg-canvas py-14 lg:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Action Toolbar */}
          <div className="flex flex-col justify-between gap-4 rounded-t-md border border-line bg-surface px-6 py-4 sm:flex-row sm:items-center">
            <p className="font-mono text-xs text-ink-secondary">
              {dict.catalog.specsSummary}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={COMPANY.catalogPdfUrl}
                download="Acelya-Outdoor-Catalog-2026-2027.pdf"
                className="inline-flex items-center gap-2 rounded bg-brand-gold px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-brand-gold-hover"
              >
                <DownloadIcon className="h-4 w-4" />
                <span>{dict.catalog.downloadBtn}</span>
              </a>
              <a
                href={COMPANY.catalogPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-line bg-canvas px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-brand-gold"
              >
                <span>{dict.catalog.openNewTab}</span>
                <ArrowUpRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="overflow-hidden rounded-b-md border-x border-b border-line bg-obsidian">
            <object
              data={`${COMPANY.catalogPdfUrl}#view=FitH`}
              type="application/pdf"
              className="h-[76dvh] min-h-[540px] w-full"
            >
              <div className="flex h-80 flex-col items-center justify-center p-8 text-center text-white">
                <p className="max-w-md text-sm text-neutral-300">
                  {dict.catalog.fallbackText}
                </p>
                <a
                  href={COMPANY.catalogPdfUrl}
                  download="Acelya-Outdoor-Catalog-2026-2027.pdf"
                  className="mt-5 inline-flex items-center gap-2 rounded bg-brand-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-obsidian"
                >
                  <DownloadIcon className="h-4 w-4" />
                  <span>{dict.catalog.downloadBtn}</span>
                </a>
              </div>
            </object>
          </div>
        </div>
      </section>
    </>
  );
}

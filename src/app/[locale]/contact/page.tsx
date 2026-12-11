import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, SITE_URL, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import {
  ArrowUpRightIcon,
  BuildingIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/Icons";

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
    path: "/contact",
    title: dict.meta.contactTitle,
    description: dict.meta.contactDescription,
  });
}

export default async function ContactPage({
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
    { name: dict.nav.contact, url: `${SITE_URL}/${locale}/contact` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <InnerPageHeader
        eyebrow={dict.contact.eyebrow}
        title={dict.contact.heading}
        subtitle={dict.contact.subtitle}
        backgroundImage="/images/facility/gaziantep-plant.webp"
        breadcrumbs={[
          { label: dict.products.breadcrumbHome, href: localePath(locale) },
          { label: dict.nav.contact },
        ]}
      />

      <section className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Dark Charcoal Corporate & Factory Desk */}
            <aside className="lg:col-span-5 rounded-md border border-line-dark bg-obsidian p-6 sm:p-9 text-white flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                  {COMPANY.brandName}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  {dict.contact.hubTitle}
                </h2>
                <p className="mt-2 text-xs font-semibold tracking-wide text-neutral-300">
                  {COMPANY.legalName}
                </p>

                <div className="mt-7 space-y-4">
                  {/* Factory Address */}
                  <div className="rounded border border-line-dark bg-obsidian-card p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand-gold">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{dict.contact.addressLabel}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                      {COMPANY.address.fullTr}
                    </p>
                    {locale === "en" && (
                      <p className="mt-1.5 text-xs text-neutral-400">
                        {COMPANY.address.fullEn}
                      </p>
                    )}
                  </div>

                  {/* Tax Registration */}
                  <div className="rounded border border-line-dark bg-obsidian-card p-4">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand-gold">
                      <BuildingIcon className="h-4 w-4" />
                      <span>{dict.contact.taxLabel}</span>
                    </div>
                    <p className="mt-2 font-mono text-sm font-semibold text-white tabular-nums">
                      {COMPANY.taxOffice} / {COMPANY.taxNumber}
                    </p>
                  </div>

                  {/* Export & General Emails */}
                  <div className="rounded border border-line-dark bg-obsidian-card p-4 space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand-gold">
                        <MailIcon className="h-4 w-4" />
                        <span>{dict.contact.emailExportLabel}</span>
                      </div>
                      <a
                        href={`mailto:${COMPANY.contact.emailExport}`}
                        className="mt-1 inline-block font-mono text-sm text-white underline decoration-brand-gold/60 underline-offset-4 hover:text-brand-gold"
                      >
                        {COMPANY.contact.emailExport}
                      </a>
                    </div>

                    <div className="border-t border-line-dark pt-2.5">
                      <span className="block text-[11px] font-mono uppercase text-neutral-400">
                        {dict.contact.emailGeneralLabel}
                      </span>
                      <a
                        href={`mailto:${COMPANY.contact.emailGeneral}`}
                        className="mt-0.5 inline-block font-mono text-sm text-neutral-200 hover:text-brand-gold"
                      >
                        {COMPANY.contact.emailGeneral}
                      </a>
                    </div>

                    <div className="border-t border-line-dark pt-2.5">
                      <span className="block text-[11px] font-mono uppercase text-neutral-400">
                        {dict.contact.emailAccountingLabel}
                      </span>
                      <a
                        href={`mailto:${COMPANY.contact.emailAccounting}`}
                        className="mt-0.5 inline-block font-mono text-sm text-neutral-200 hover:text-brand-gold"
                      >
                        {COMPANY.contact.emailAccounting}
                      </a>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="rounded border border-line-dark bg-obsidian-card p-4">
                    <span className="block text-xs font-mono uppercase text-brand-gold">
                      {dict.contact.hoursLabel}
                    </span>
                    <p className="mt-1.5 text-sm text-neutral-200">
                      {locale === "tr"
                        ? COMPANY.contact.workingHoursTr
                        : COMPANY.contact.workingHoursEn}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-line-dark pt-5">
                <a
                  href={COMPANY.geo.mapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between rounded border border-brand-gold/50 bg-brand-gold/10 px-4 py-3 text-xs font-bold uppercase tracking-wider text-brand-gold transition-colors hover:bg-brand-gold hover:text-obsidian"
                >
                  <span>{dict.contact.openMaps}</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </aside>

            {/* Right Crisp White Wholesale Quote Form (wrapped in Suspense for Next 16 Cache Components) */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[580px] rounded-md border border-line bg-surface p-10" />
                }
              >
                <QuoteForm dictContact={dict.contact} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, SITE_URL, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";
import {
  ArrowUpRightIcon,
  BuildingIcon,
  DownloadIcon,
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

  const emailChannels = [
    {
      label: dict.contact.emailExportLabel,
      email: COMPANY.contact.emailExport,
      note:
        locale === "tr"
          ? "Konteyner ihracatı, toptan fiyatlandırma ve proje teklifleri"
          : "Container export, wholesale pricing & project quotations",
    },
    {
      label: dict.contact.emailGeneralLabel,
      email: COMPANY.contact.emailGeneral,
      note:
        locale === "tr"
          ? "Genel kurumsal bilgi, bayilik ve iş birliği talepleri"
          : "Corporate inquiries, dealership & partnership requests",
    },
    {
      label: dict.contact.emailAccountingLabel,
      email: COMPANY.contact.emailAccounting,
      note:
        locale === "tr"
          ? "Fatura, cari hesap mutabakatı ve finans işlemleri"
          : "Invoicing, account reconciliation & finance desk",
    },
  ];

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
            {/* Left Dark Charcoal Corporate & Factory Address Card */}
            <aside className="lg:col-span-6 rounded-md border border-line-dark bg-obsidian p-6 sm:p-9 text-white flex flex-col justify-between">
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
                  <div className="rounded border border-line-dark bg-obsidian-card p-5">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand-gold">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{dict.contact.addressLabel}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-neutral-200">
                      {COMPANY.address.fullTr}
                    </p>
                    {locale === "en" && (
                      <p className="mt-1.5 text-xs text-neutral-400">
                        {COMPANY.address.fullEn}
                      </p>
                    )}
                  </div>

                  {/* Tax Registration */}
                  <div className="rounded border border-line-dark bg-obsidian-card p-5">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand-gold">
                      <BuildingIcon className="h-4 w-4" />
                      <span>{dict.contact.taxLabel}</span>
                    </div>
                    <p className="mt-2 font-mono text-sm font-semibold text-white tabular-nums">
                      {COMPANY.taxOffice} / {COMPANY.taxNumber}
                    </p>
                  </div>

                  {/* Operating Hours */}
                  <div className="rounded border border-line-dark bg-obsidian-card p-5">
                    <span className="block text-xs font-mono uppercase text-brand-gold">
                      {dict.contact.hoursLabel}
                    </span>
                    <p className="mt-2 text-sm text-neutral-200">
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

            {/* Right Crisp White Direct Email Channels & Digital Catalog Card */}
            <div className="lg:col-span-6 rounded-md border border-line bg-surface p-6 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-brand-gold-text">
                    {locale === "tr" ? "DOĞRUDAN E-POSTA KANALLARI" : "DIRECT EMAIL CHANNELS"}
                  </p>
                </div>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
                  {locale === "tr" ? "Resmi İletişim Adreslerimiz" : "Official Department Desks"}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {locale === "tr"
                    ? "Tüm ihracat, toptan sipariş, muhasebe ve kurumsal talepleriniz için ilgili departman e-posta adreslerimiz üzerinden doğrudan ulaşabilirsiniz."
                    : "Reach our relevant departments directly via email for export inquiries, wholesale orders, accounting, and corporate communications."}
                </p>

                <div className="mt-7 space-y-4">
                  {emailChannels.map((item) => (
                    <a
                      key={item.email}
                      href={`mailto:${item.email}`}
                      className="group block rounded border border-line bg-canvas/60 p-5 transition-colors hover:border-brand-gold"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-mono uppercase text-brand-gold-text">
                          <MailIcon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </div>
                        <ArrowUpRightIcon className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-gold-text" />
                      </div>
                      <p className="mt-2 font-mono text-base font-bold text-ink group-hover:text-brand-gold-text">
                        {item.email}
                      </p>
                      <p className="mt-1 text-xs text-ink-muted">{item.note}</p>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-2">
                <a
                  href={COMPANY.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded border border-line px-4 py-3 text-xs font-mono font-semibold text-ink transition-colors hover:border-brand-gold hover:text-brand-gold-text"
                >
                  <span className="inline-flex items-center gap-2">
                    <BuildingIcon className="h-4 w-4 text-brand-gold-text" />
                    <span>{COMPANY.domain}</span>
                  </span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>

                <a
                  href={COMPANY.catalogPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded bg-obsidian px-4 py-3 text-xs font-bold uppercase tracking-wider text-brand-gold transition-colors hover:bg-brand-gold hover:text-obsidian"
                >
                  <span className="inline-flex items-center gap-2">
                    <DownloadIcon className="h-4 w-4" />
                    <span>{locale === "tr" ? "2026 PDF Katalog" : "2026 PDF Catalog"}</span>
                  </span>
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

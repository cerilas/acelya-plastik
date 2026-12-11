import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale, localePath, SITE_URL, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { InnerPageHeader } from "@/components/InnerPageHeader";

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
    path: "/about",
    title: dict.meta.aboutTitle,
    description: dict.meta.aboutDescription,
    ogImage: "/images/facility/gaziantep-plant.webp",
  });
}

export default async function AboutPage({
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
    { name: dict.about.heading, url: `${SITE_URL}/${locale}/about` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />

      <InnerPageHeader
        eyebrow={dict.about.eyebrow}
        title={dict.about.heading}
        subtitle={dict.about.lead}
        backgroundImage="/images/facility/gaziantep-plant.webp"
        breadcrumbs={[
          { label: dict.products.breadcrumbHome, href: localePath(locale) },
          { label: dict.about.heading },
        ]}
      />

      {/* Manufacturing Narrative + Facility Photography */}
      <section className="bg-surface py-16 lg:py-24 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 border-l-2 border-brand-gold pl-6 sm:pl-8">
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {dict.about.storyTitle}
              </h2>
              <div className="mt-6 space-y-5 text-base leading-relaxed text-ink-secondary">
                {dict.about.storyParagraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-md border border-line bg-canvas">
                <img
                  src="/images/facility/gaziantep-plant.webp"
                  alt={COMPANY.legalName}
                  width={900}
                  height={650}
                  loading="lazy"
                  className="w-full object-cover aspect-[4/3]"
                />
                <div className="p-5 bg-canvas border-t border-line">
                  <p className="font-mono text-xs font-bold text-brand-gold-text">
                    GAZİANTEP · BAŞPINAR 3. OSB
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    {COMPANY.address.fullTr}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Integrated Production Process */}
      <section className="bg-canvas py-16 lg:py-20 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {dict.about.processTitle}
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {dict.about.processSteps.map((s) => (
              <div
                key={s.step}
                className="rounded-md border border-line bg-surface p-6"
              >
                <span className="font-mono text-xs font-bold text-brand-gold-text tabular-nums">
                  {s.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Official Corporate Legal Registry Table */}
      <section className="bg-surface py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-md border border-line bg-canvas p-6 sm:p-10">
            <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
              {dict.about.legalTitle}
            </h2>

            <dl className="mt-6 divide-y divide-line border-t border-line text-sm">
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.companyName}
                </dt>
                <dd className="font-bold text-ink sm:col-span-2">
                  {COMPANY.legalName}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.brand}
                </dt>
                <dd className="font-semibold text-ink sm:col-span-2">
                  {COMPANY.brandName}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.address}
                </dt>
                <dd className="text-ink sm:col-span-2">
                  {COMPANY.address.fullTr}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.taxOffice}
                </dt>
                <dd className="font-mono font-semibold text-ink sm:col-span-2">
                  {COMPANY.taxOffice}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.taxNumber}
                </dt>
                <dd className="font-mono font-semibold tabular-nums text-ink sm:col-span-2">
                  {COMPANY.taxNumber}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.emails}
                </dt>
                <dd className="font-mono text-xs sm:text-sm space-y-1 text-ink sm:col-span-2">
                  <div>
                    <a
                      href={`mailto:${COMPANY.contact.emailGeneral}`}
                      className="hover:text-brand-gold-text underline decoration-line underline-offset-4"
                    >
                      {COMPANY.contact.emailGeneral}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${COMPANY.contact.emailExport}`}
                      className="hover:text-brand-gold-text underline decoration-line underline-offset-4"
                    >
                      {COMPANY.contact.emailExport}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${COMPANY.contact.emailAccounting}`}
                      className="hover:text-brand-gold-text underline decoration-line underline-offset-4"
                    >
                      {COMPANY.contact.emailAccounting}
                    </a>
                  </div>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3">
                <dt className="font-semibold text-ink-secondary">
                  {dict.about.legalLabels.web}
                </dt>
                <dd className="font-mono text-ink sm:col-span-2">
                  {COMPANY.domain}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

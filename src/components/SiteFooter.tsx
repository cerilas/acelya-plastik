import React from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { CATEGORIES, tText } from "@/data/catalog";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  return (
    <footer className="bg-obsidian text-white border-t border-line-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Legal Summary */}
          <div className="lg:col-span-4">
            <Link href={localePath(locale)} className="inline-block">
              <img
                src="/brand/logo-dark.svg"
                alt="Açelya Outdoor"
                width={150}
                height={110}
                loading="lazy"
                className="h-22 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-neutral-400">
              {dict.footer.tagline}
            </p>
            <div className="mt-6 border-l-2 border-brand-gold pl-3.5 text-xs leading-relaxed text-neutral-300">
              <p className="font-semibold tracking-wide text-white">
                {COMPANY.legalName}
              </p>
              <p className="mt-1 text-neutral-400 tabular-nums">
                {dict.footer.taxInfoPrefix}: {COMPANY.taxOffice} ·{" "}
                {dict.footer.taxNoPrefix}: {COMPANY.taxNumber}
              </p>
            </div>
          </div>

          {/* Column 2: Product Collections */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              {dict.footer.colCollections}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-neutral-300">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={localePath(locale, `/products/${cat.slug}`)}
                    className="transition-colors hover:text-brand-gold"
                  >
                    {tText(cat.name, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              {dict.footer.colCorporate}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-neutral-300">
              <li>
                <Link
                  href={localePath(locale, "/about")}
                  className="transition-colors hover:text-brand-gold"
                >
                  {dict.nav.about}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/products")}
                  className="transition-colors hover:text-brand-gold"
                >
                  {dict.nav.allProducts}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/catalog")}
                  className="transition-colors hover:text-brand-gold"
                >
                  {dict.nav.catalog}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/news")}
                  className="transition-colors hover:text-brand-gold"
                >
                  {dict.nav.news}
                </Link>
              </li>
              <li>
                <Link
                  href={localePath(locale, "/contact")}
                  className="transition-colors hover:text-brand-gold"
                >
                  {dict.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Factory & Headquarters */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
              {dict.footer.colContact}
            </h2>
            <address className="mt-5 not-italic space-y-3.5 text-sm text-neutral-300">
              <p className="leading-relaxed">
                {locale === "tr"
                  ? COMPANY.address.fullTr
                  : COMPANY.address.fullEn}
              </p>
              <div className="space-y-1.5 font-mono text-xs">
                <p>
                  <a
                    href={`mailto:${COMPANY.contact.emailGeneral}`}
                    className="text-white underline decoration-brand-gold/60 underline-offset-4 hover:text-brand-gold"
                  >
                    {COMPANY.contact.emailGeneral}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${COMPANY.contact.emailExport}`}
                    className="text-neutral-300 underline decoration-neutral-600 underline-offset-4 hover:text-brand-gold"
                  >
                    {COMPANY.contact.emailExport}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${COMPANY.contact.emailAccounting}`}
                    className="text-neutral-300 underline decoration-neutral-600 underline-offset-4 hover:text-brand-gold"
                  >
                    {COMPANY.contact.emailAccounting}
                  </a>
                </p>
              </div>
              <p className="text-xs text-neutral-400">
                {locale === "tr"
                  ? COMPANY.contact.workingHoursTr
                  : COMPANY.contact.workingHoursEn}
              </p>
            </address>
          </div>
        </div>

        {/* Bottom Legal Hairline */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line-dark pt-8 text-xs text-neutral-400 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            © 2026 {COMPANY.legalName} · {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={COMPANY.catalogPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-gold"
            >
              PDF {dict.nav.catalog}
            </a>
            <a href="/sitemap.xml" className="hover:text-brand-gold">
              Sitemap
            </a>
            <a href="/llms.txt" className="hover:text-brand-gold">
              LLMs / GEO
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface InnerPageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  backgroundImage?: string;
}

export function InnerPageHeader({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  backgroundImage = "/images/hero/hero-terrace.webp",
}: InnerPageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-obsidian pt-32 pb-14 text-white border-b border-line-dark">
      <div className="absolute inset-0 opacity-22">
        <img
          src={backgroundImage}
          alt=""
          width={1600}
          height={600}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/92 to-obsidian/75" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-neutral-400">
            {breadcrumbs.map((bc, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={bc.label} className="flex items-center gap-2">
                  {bc.href && !isLast ? (
                    <Link
                      href={bc.href}
                      className="transition-colors hover:text-brand-gold"
                    >
                      {bc.label}
                    </Link>
                  ) : (
                    <span
                      className="text-neutral-200 font-medium"
                      aria-current={isLast ? "page" : undefined}
                    >
                      {bc.label}
                    </span>
                  )}
                  {!isLast && (
                    <span className="text-neutral-600" aria-hidden="true">
                      /
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="inline-flex items-center gap-2.5">
          <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold">
            {eyebrow}
          </p>
        </div>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

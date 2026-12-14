"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { ArrowRightIcon, DownloadIcon } from "./Icons";

interface HeroSliderProps {
  locale: Locale;
  dict: Dictionary["hero"];
}

export function HeroSlider({ locale, dict }: HeroSliderProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % dict.slides.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused, dict.slides.length]);

  const currentSlide = dict.slides[active] ?? dict.slides[0];

  return (
    <section
      className="relative min-h-[86dvh] w-full overflow-hidden bg-obsidian text-white flex items-end"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Slides with Modern Web Guidance LCP Image Prioritization */}
      {dict.slides.map((slide, idx) => {
        const isCurrent = idx === active;
        return (
          <div
            key={slide.image}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isCurrent ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
            aria-hidden={!isCurrent}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              width={2688}
              height={1512}
              {...(idx === 0
                ? { fetchPriority: "high" as const }
                : { fetchPriority: "low" as const, loading: "lazy" as const })}
              className="h-full w-full object-cover object-center"
            />
            {/* Restrained architectural dark scrim — no purple or neon tint */}
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian/90 via-obsidian/62 to-obsidian/28" />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-obsidian/35" />
          </div>
        );
      })}

      {/* Editorial Copy Block */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span className="h-[2px] w-8 bg-brand-gold" aria-hidden="true" />
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
              {currentSlide.eyebrow}
            </p>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            {currentSlide.title}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-200 sm:text-lg">
            {currentSlide.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={localePath(locale, "/products")}
              className="inline-flex items-center gap-2.5 rounded bg-brand-gold px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-brand-gold-hover"
            >
              <span>{dict.ctaPrimary}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>

            <a
              href={COMPANY.catalogPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded border border-white/35 bg-obsidian/40 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:border-brand-gold hover:text-brand-gold"
            >
              <DownloadIcon className="h-4 w-4" />
              <span>{dict.ctaSecondary}</span>
            </a>
          </div>
        </div>

        {/* Slide Index Controls */}
        <div className="mt-14 flex items-center justify-between border-t border-white/15 pt-6">
          <div className="flex items-center gap-3" role="tablist" aria-label="Hero slides">
            {dict.slides.map((s, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`${dict.slideAria} ${idx + 1}`}
                  onClick={() => setActive(idx)}
                  className="group flex items-center gap-2 py-1 text-left cursor-pointer"
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? "text-brand-gold font-bold" : "text-white/55"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`h-[2px] transition-all duration-300 ${
                      isSelected
                        ? "w-12 bg-brand-gold"
                        : "w-6 bg-white/30 group-hover:bg-white/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <p className="hidden sm:block font-mono text-xs tracking-wider text-neutral-300">
            www.acelyaplastik.com
          </p>
        </div>
      </div>
    </section>
  );
}

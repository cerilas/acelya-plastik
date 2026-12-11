import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function LocaleNotFound() {
  return (
    <section className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col items-center justify-center px-4 pt-28 pb-20 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-brand-gold-text">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Aradığınız Sayfa Bulunamadı
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
        İlgili ürün veya sayfa taşınmış olabilir. Koleksiyonlarımıza ana sayfa üzerinden ulaşabilirsiniz.
      </p>
      <div className="mt-7 flex items-center gap-3">
        <Link
          href="/tr"
          className="inline-flex items-center gap-2 rounded bg-obsidian px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-gold hover:text-obsidian"
        >
          <span>Ana Sayfa (TR)</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="/en"
          className="inline-flex items-center gap-2 rounded border border-line bg-surface px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink hover:border-brand-gold"
        >
          <span>Homepage (EN)</span>
        </Link>
      </div>
    </section>
  );
}

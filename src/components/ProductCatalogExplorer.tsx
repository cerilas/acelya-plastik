"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  CATEGORIES,
  type Product,
  tText,
} from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { SearchIcon } from "./Icons";

interface ProductCatalogExplorerProps {
  locale: Locale;
  products: Product[];
  activeCategorySlug?: string;
  dictProducts: Dictionary["products"];
}

export function ProductCatalogExplorer({
  locale,
  products,
  activeCategorySlug,
  dictProducts,
}: ProductCatalogExplorerProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const name = tText(p.name, locale).toLowerCase();
      const sub = tText(p.subtitle, locale).toLowerCase();
      const sku = p.sku.toLowerCase();
      return name.includes(q) || sub.includes(q) || sku.includes(q);
    });
  }, [products, query, locale]);

  return (
    <div>
      {/* Filter Bar + SKU/Model Search */}
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-center">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={localePath(locale, "/products")}
            className={`rounded px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
              !activeCategorySlug
                ? "bg-obsidian text-white"
                : "border border-line bg-surface text-ink-secondary hover:border-brand-gold hover:text-ink"
            }`}
          >
            {dictProducts.filterAll}
          </Link>
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategorySlug === cat.slug;
            return (
              <Link
                key={cat.slug}
                href={localePath(locale, `/products/${cat.slug}`)}
                className={`rounded px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  isSelected
                    ? "bg-obsidian text-white"
                    : "border border-line bg-surface text-ink-secondary hover:border-brand-gold hover:text-ink"
                }`}
              >
                {tText(cat.name, locale)}
              </Link>
            );
          })}
        </div>

        {/* Live Search Box */}
        <div className="relative w-full lg:w-80">
          <label htmlFor="catalog-search" className="visually-hidden">
            {dictProducts.searchLabel}
          </label>
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dictProducts.searchPlaceholder}
            className="w-full rounded border border-line bg-surface py-2.5 pr-3.5 pl-10 text-sm text-ink placeholder:text-ink-muted"
          />
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard
              key={product.sku}
              product={product}
              locale={locale}
              dictProducts={dictProducts}
            />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded border border-line bg-surface p-10 text-center">
          <p className="text-sm text-ink-secondary">{dictProducts.noResults}</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="mt-4 inline-flex cursor-pointer items-center rounded bg-obsidian px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-brand-gold hover:text-obsidian"
          >
            {dictProducts.clearFilter}
          </button>
        </div>
      )}
    </div>
  );
}

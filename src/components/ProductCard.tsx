import React from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { type Product, tText } from "@/data/catalog";
import { ArrowRightIcon } from "./Icons";

interface ProductCardProps {
  product: Product;
  locale: Locale;
  dictProducts: Dictionary["products"];
}

export function ProductCard({
  product,
  locale,
  dictProducts,
}: ProductCardProps) {
  const detailHref = localePath(
    locale,
    `/products/${product.categorySlug}/${product.slug}`
  );

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-md border border-line bg-surface transition-colors hover:border-brand-gold">
      <div>
        <Link href={detailHref} className="block aspect-[16/11] overflow-hidden bg-canvas">
          <img
            src={product.images[0]}
            alt={`${tText(product.name, locale)} (${product.sku})`}
            width={640}
            height={440}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold tracking-wider text-brand-gold-text">
              {product.sku}
            </span>
            <div className="flex items-center gap-1.5" aria-label={dictProducts.availableColors}>
              {product.colors.map((c) => (
                <span
                  key={c.id}
                  title={tText(c.name, locale)}
                  className="h-3 w-3 rounded-full border border-black/15"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <h3 className="mt-2 text-lg font-bold tracking-tight text-ink">
            <Link href={detailHref} className="hover:text-brand-gold-text">
              {tText(product.name, locale)}
            </Link>
          </h3>

          <p className="mt-1 text-xs text-ink-secondary line-clamp-2">
            {tText(product.subtitle, locale)}
          </p>

          {/* Compact 2x2 Tabular Logistics Metrics */}
          <dl className="mt-4 grid grid-cols-2 gap-2.5 border-t border-line pt-3.5 text-xs tabular-nums">
            <div>
              <dt className="text-[10px] font-mono uppercase text-ink-muted">
                {dictProducts.dimensions}
              </dt>
              <dd className="font-semibold text-ink">
                {product.specs.dimensionsLabel}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase text-ink-muted">
                {dictProducts.unitWeight} / {dictProducts.stackCapacity}
              </dt>
              <dd className="font-semibold text-ink">
                {product.specs.weightKg} · {product.specs.stackQty}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase text-ink-muted">
                {dictProducts.container40}
              </dt>
              <dd className="font-semibold text-ink">
                {product.specs.container40Hc}
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-mono uppercase text-ink-muted">
                {dictProducts.volumeCbm}
              </dt>
              <dd className="font-semibold text-ink">{product.specs.cbm}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="px-5 pb-5">
        <Link
          href={detailHref}
          className="flex w-full items-center justify-between rounded bg-canvas border border-line px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-ink transition-colors group-hover:border-obsidian group-hover:bg-obsidian group-hover:text-white"
        >
          <span>{dictProducts.viewDetails}</span>
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

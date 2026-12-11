"use client";

import React, { useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { type Product, tText } from "@/data/catalog";
import { ProductCadDiagram } from "./ProductCadDiagram";

interface ProductDetailGalleryProps {
  product: Product;
  locale: Locale;
  dictProducts: Dictionary["products"];
}

export function ProductDetailGallery({
  product,
  locale,
  dictProducts,
}: ProductDetailGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const cadIndex = product.images.length;
  const isCad = activeIdx === cadIndex;

  return (
    <div>
      <div className="aspect-[4/3] w-full overflow-hidden rounded-md border border-line bg-surface">
        {isCad ? (
          <ProductCadDiagram product={product} />
        ) : (
          <img
            src={product.images[activeIdx] ?? product.images[0]}
            alt={`${tText(product.name, locale)} - ${product.sku}`}
            width={1000}
            height={750}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {product.images.map((img, idx) => {
          const active = !isCad && activeIdx === idx;
          return (
            <button
              key={img}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`${dictProducts.photoView} ${idx + 1}`}
              className={`aspect-[4/3] cursor-pointer overflow-hidden rounded border transition-all ${
                active
                  ? "border-brand-gold ring-2 ring-brand-gold/40"
                  : "border-line opacity-80 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt=""
                width={240}
                height={180}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setActiveIdx(cadIndex)}
          aria-label={dictProducts.technicalBlueprint}
          className={`aspect-[4/3] cursor-pointer flex flex-col items-center justify-center rounded border bg-[#FAFAF7] p-2 text-center transition-all ${
            isCad
              ? "border-brand-gold ring-2 ring-brand-gold/40"
              : "border-line opacity-85 hover:opacity-100"
          }`}
        >
          <span className="font-mono text-xs font-bold text-brand-gold-text">
            CAD
          </span>
          <span className="mt-1 font-mono text-[10px] text-ink-secondary tabular-nums">
            {product.specs.widthCm}×{product.specs.depthCm}×{product.specs.heightCm}
          </span>
        </button>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { type Product, tText } from "@/data/catalog";
import { ProductCadDiagram } from "./ProductCadDiagram";
import { ArrowRightIcon } from "./Icons";

interface SignatureShowcaseProps {
  locale: Locale;
  products: Product[];
  dictProducts: Dictionary["products"];
}

export function SignatureShowcase({
  locale,
  products,
  dictProducts,
}: SignatureShowcaseProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  // mediaIdx: 0..images.length-1 are photos, images.length is CAD diagram
  const [mediaIdx, setMediaIdx] = useState(0);

  const product = products[selectedIdx] ?? products[0];
  if (!product) return null;

  const totalPhotos = product.images.length;
  const isCadActive = mediaIdx >= totalPhotos;

  const handleTabSelect = (idx: number) => {
    setSelectedIdx(idx);
    setMediaIdx(0);
  };

  return (
    <div>
      {/* Numbered Horizontal Model Tabs */}
      <div
        className="flex flex-wrap items-center gap-2 border-b border-line"
        role="tablist"
      >
        {products.map((item, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={item.sku}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleTabSelect(idx)}
              className={`relative cursor-pointer px-4 py-3.5 text-sm font-semibold transition-colors ${
                active
                  ? "text-ink"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <span className="mr-2 font-mono text-xs text-brand-gold-text tabular-nums">
                0{idx + 1}
              </span>
              <span>{tText(item.name, locale)}</span>
              {active && (
                <span
                  className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-brand-gold"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* 2-Column Technical Showcase Card */}
      <div className="mt-8 grid grid-cols-1 gap-8 rounded-md border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Main Visual + Thumbnails (Photos + Vector CAD Schematic) */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="aspect-[4/3] w-full overflow-hidden rounded border border-line bg-canvas">
            {isCadActive ? (
              <ProductCadDiagram product={product} />
            ) : (
              <img
                src={product.images[mediaIdx] ?? product.images[0]}
                alt={`${tText(product.name, locale)} - ${product.sku}`}
                width={960}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            )}
          </div>

          {/* Thumbnail Selector Row */}
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images.slice(0, 3).map((imgSrc, idx) => {
              const selected = !isCadActive && mediaIdx === idx;
              return (
                <button
                  key={imgSrc}
                  type="button"
                  onClick={() => setMediaIdx(idx)}
                  aria-label={`${dictProducts.photoView} ${idx + 1}`}
                  className={`aspect-[4/3] cursor-pointer overflow-hidden rounded border transition-all ${
                    selected
                      ? "border-brand-gold ring-2 ring-brand-gold/40"
                      : "border-line opacity-80 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt=""
                    width={240}
                    height={180}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}

            {/* Technical CAD Blueprint Thumbnail */}
            <button
              type="button"
              onClick={() => setMediaIdx(totalPhotos)}
              aria-label={dictProducts.technicalBlueprint}
              className={`aspect-[4/3] cursor-pointer flex flex-col items-center justify-center rounded border bg-[#FAFAF7] p-2 text-center transition-all ${
                isCadActive
                  ? "border-brand-gold ring-2 ring-brand-gold/40"
                  : "border-line opacity-85 hover:opacity-100"
              }`}
            >
              <span className="font-mono text-[11px] font-bold text-brand-gold-text">
                CAD / CM
              </span>
              <span className="mt-1 text-[11px] leading-tight text-ink-secondary">
                {product.specs.widthCm}×{product.specs.depthCm}×{product.specs.heightCm}
              </span>
            </button>
          </div>
        </div>

        {/* Right: SKU, Narrative, Color Swatches & B2B Export Container Grid */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[2px] w-6 bg-brand-gold" aria-hidden="true" />
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold-text">
                {product.sku}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {tText(product.name, locale)}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-muted">
              {tText(product.subtitle, locale)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              {tText(product.description, locale)}
            </p>

            {/* Colorway Swatches */}
            <div className="mt-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-ink-muted">
                {dictProducts.availableColors}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {product.colors.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-2 rounded border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    <span
                      className="h-3 w-3 rounded-full border border-black/15"
                      style={{ backgroundColor: c.hex }}
                      aria-hidden="true"
                    />
                    <span>{tText(c.name, locale)}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Technical & Export Logistics Grid */}
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 text-sm sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  {dictProducts.dimensions}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink">
                  {product.specs.dimensionsLabel}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  {dictProducts.container40}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink">
                  {product.specs.container40Hc}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  {dictProducts.truckLoad}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink">
                  {product.specs.truckCapacity}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  {dictProducts.stackCapacity}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink">
                  {product.specs.stackQty}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  {dictProducts.unitWeight}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink">
                  {product.specs.weightKg}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase text-ink-muted">
                  {dictProducts.volumeCbm}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-ink">
                  {product.specs.cbm}
                </dd>
              </div>
            </dl>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={localePath(
                locale,
                `/products/${product.categorySlug}/${product.slug}`
              )}
              className="inline-flex items-center gap-2 rounded bg-obsidian px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-gold hover:text-obsidian"
            >
              <span>{dictProducts.viewDetails}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </Link>

            <Link
              href={`${localePath(locale, "/contact")}?product=${encodeURIComponent(
                `${product.sku} - ${tText(product.name, locale)}`
              )}`}
              className="inline-flex items-center gap-2 rounded border border-line bg-canvas px-5 py-3 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-brand-gold hover:bg-brand-gold-soft"
            >
              <span>{dictProducts.requestExportQuote}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

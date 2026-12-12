import React from "react";
import type { Product } from "@/data/catalog";

interface ProductCadDiagramProps {
  product: Product;
  className?: string;
}

export function ProductCadDiagram({
  product,
  className = "w-full h-full",
}: ProductCadDiagramProps) {
  const { widthCm, depthCm, heightCm, seatHeightCm, cadProfile } = product.specs;

  return (
    <div
      className={`relative flex flex-col justify-between bg-[#FAFAF7] p-5 border border-line select-none ${className}`}
    >
      {/* Top Blueprint Header */}
      <div className="flex items-center justify-between border-b border-line pb-2.5 text-[11px] font-mono text-ink-secondary">
        <span className="font-semibold text-ink">{product.sku} · CAD SPEC</span>
        <span>SCALE 1:10 · UNIT: CM</span>
      </div>

      {/* Main Orthographic Technical Drawing SVG */}
      <svg
        viewBox="0 0 360 220"
        className="my-auto w-full h-auto max-h-60"
        role="img"
        aria-label={`${product.sku} technical dimension drawing: ${product.specs.dimensionsLabel}`}
      >
        <defs>
          <pattern id="cadGrid" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#ECE8DE" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="360" height="220" fill="url(#cadGrid)" />

        {/* Floor Baseline */}
        <line x1="32" y1="176" x2="328" y2="176" stroke="#A39E93" strokeWidth="1" strokeDasharray="3 3" />

        {cadProfile === "armchair" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Front Elevation (Left) */}
            <rect x="68" y="46" width="68" height="62" rx="6" />
            <line x1="80" y1="48" x2="80" y2="106" strokeWidth="0.9" stroke="#737068" />
            <line x1="91" y1="48" x2="91" y2="106" strokeWidth="0.9" stroke="#737068" />
            <line x1="102" y1="48" x2="102" y2="106" strokeWidth="0.9" stroke="#737068" />
            <line x1="113" y1="48" x2="113" y2="106" strokeWidth="0.9" stroke="#737068" />
            <line x1="124" y1="48" x2="124" y2="106" strokeWidth="0.9" stroke="#737068" />
            {/* Curved Armrests */}
            <path d="M68 84 L56 86 L61 116 L143 116 L148 86 L136 84" />
            {/* Legs */}
            <line x1="65" y1="116" x2="60" y2="176" />
            <line x1="139" y1="116" x2="144" y2="176" />

            {/* Side Elevation (Right) */}
            <path d="M222 46 L234 114 L290 114" />
            <path d="M230 85 L282 85 L286 114" stroke="#52504A" />
            <line x1="234" y1="114" x2="225" y2="176" />
            <line x1="286" y1="114" x2="294" y2="176" />
          </g>
        )}

        {cadProfile === "armless" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Front Elevation */}
            <rect x="74" y="44" width="56" height="64" rx="5" />
            <line x1="86" y1="54" x2="118" y2="54" stroke="#8A681B" strokeWidth="0.9" />
            <line x1="86" y1="68" x2="118" y2="68" stroke="#8A681B" strokeWidth="0.9" />
            <line x1="86" y1="82" x2="118" y2="82" stroke="#8A681B" strokeWidth="0.9" />
            <line x1="72" y1="114" x2="132" y2="114" />
            <line x1="76" y1="114" x2="70" y2="176" />
            <line x1="128" y1="114" x2="134" y2="176" />
            {/* Side Elevation */}
            <path d="M226 44 L238 114 L288 114" />
            <line x1="238" y1="114" x2="229" y2="176" />
            <line x1="285" y1="114" x2="292" y2="176" />
          </g>
        )}

        {cadProfile === "table-square" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Side Elevation */}
            <rect x="54" y="68" width="102" height="8" />
            <line x1="62" y1="76" x2="60" y2="176" />
            <line x1="148" y1="76" x2="150" y2="176" />
            {/* Top Plan View */}
            <rect x="218" y="62" width="84" height="84" rx="3" />
            <line x1="218" y1="83" x2="302" y2="83" stroke="#A39E93" strokeWidth="0.8" />
            <line x1="218" y1="104" x2="302" y2="104" stroke="#A39E93" strokeWidth="0.8" />
            <line x1="218" y1="125" x2="302" y2="125" stroke="#A39E93" strokeWidth="0.8" />
          </g>
        )}

        {cadProfile === "table-rect" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Long Elevation */}
            <rect x="46" y="72" width="136" height="8" />
            <line x1="54" y1="80" x2="52" y2="176" />
            <line x1="174" y1="80" x2="176" y2="176" />
            {/* Plan View */}
            <rect x="214" y="70" width="106" height="68" rx="3" />
            <line x1="214" y1="92" x2="320" y2="92" stroke="#A39E93" strokeWidth="0.8" />
            <line x1="214" y1="114" x2="320" y2="114" stroke="#A39E93" strokeWidth="0.8" />
          </g>
        )}

        {cadProfile === "rattan" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* 2-Seater Sofa Front */}
            <rect x="48" y="62" width="122" height="52" rx="4" />
            <line x1="109" y1="62" x2="109" y2="114" stroke="#8A681B" strokeWidth="0.9" />
            <rect x="54" y="102" width="110" height="14" fill="#F6EFE0" stroke="#8A681B" strokeWidth="1" />
            <path d="M48 86 L42 86 L42 156 L176 156 L176 86 L170 86" />
            <line x1="48" y1="156" x2="48" y2="176" />
            <line x1="170" y1="156" x2="170" y2="176" />
            {/* Side Lounge Chair */}
            <path d="M226 62 L234 116 L292 116 L292 156 L226 156 Z" />
            <line x1="230" y1="156" x2="230" y2="176" />
            <line x1="288" y1="156" x2="288" y2="176" />
          </g>
        )}

        {cadProfile === "lounger" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Recline Profile */}
            <path d="M52 82 L116 136 L298 136" strokeWidth="2" />
            <path d="M58 72 L116 136" stroke="#CDA140" strokeDasharray="3 3" strokeWidth="1.1" />
            <path d="M72 64 L116 136" stroke="#CDA140" strokeDasharray="3 3" strokeWidth="1.1" />
            <rect x="114" y="136" width="184" height="10" />
            <circle cx="88" cy="169" r="7" />
            <line x1="88" y1="142" x2="88" y2="162" />
            <line x1="278" y1="146" x2="282" y2="176" />
          </g>
        )}

        {cadProfile === "swing" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Arch Stand & Circular Base */}
            <ellipse cx="145" cy="171" rx="58" ry="5" />
            <path d="M185 170 C215 110, 195 36, 138 30" strokeWidth="2" />
            <line x1="138" y1="30" x2="138" y2="54" stroke="#8A681B" strokeDasharray="3 2" />
            {/* Cocoon Basket */}
            <ellipse cx="138" cy="100" rx="38" ry="46" strokeWidth="1.6" />
            <path d="M108 112 C122 128, 154 128, 168 112" stroke="#8A681B" strokeWidth="1.1" />
            {/* Side Profile */}
            <ellipse cx="268" cy="100" rx="28" ry="44" stroke="#52504A" />
            <line x1="268" y1="30" x2="268" y2="56" stroke="#8A681B" strokeDasharray="3 2" />
            <line x1="238" y1="172" x2="298" y2="172" strokeWidth="2" />
          </g>
        )}

        {cadProfile === "stool" && (
          <g stroke="#181817" strokeWidth="1.5" fill="none">
            {/* Front Elevation */}
            <path d="M84 96 L136 96 L144 176 L132 176 L128 112 L92 112 L88 176 L76 176 Z" />
            <line x1="90" y1="120" x2="130" y2="164" stroke="#8A681B" strokeWidth="1" />
            <line x1="130" y1="120" x2="90" y2="164" stroke="#8A681B" strokeWidth="1" />
            {/* Top Plan View */}
            <rect x="228" y="88" width="64" height="64" rx="5" />
            <rect x="236" y="96" width="48" height="48" rx="3" stroke="#A39E93" strokeWidth="0.9" />
          </g>
        )}

        {/* Dimension Callout Lines in Brand Gold */}
        <g stroke="#886518" fill="#886518" fontSize="9.5" fontFamily="monospace">
          {/* Width Line */}
          <line x1="54" y1="194" x2="156" y2="194" strokeWidth="1" />
          <line x1="54" y1="190" x2="54" y2="198" strokeWidth="1" />
          <line x1="156" y1="190" x2="156" y2="198" strokeWidth="1" />
          <text x="105" y="207" textAnchor="middle" stroke="none" fontWeight="600">
            W: {widthCm} cm
          </text>

          {/* Depth Line */}
          <line x1="220" y1="194" x2="300" y2="194" strokeWidth="1" />
          <line x1="220" y1="190" x2="220" y2="198" strokeWidth="1" />
          <line x1="300" y1="190" x2="300" y2="198" strokeWidth="1" />
          <text x="260" y="207" textAnchor="middle" stroke="none" fontWeight="600">
            D: {depthCm} cm
          </text>

          {/* Height Line */}
          <line x1="334" y1="48" x2="334" y2="176" strokeWidth="1" />
          <line x1="330" y1="48" x2="338" y2="48" strokeWidth="1" />
          <line x1="330" y1="176" x2="338" y2="176" strokeWidth="1" />
          <text
            x="346"
            y="115"
            textAnchor="middle"
            stroke="none"
            fontWeight="600"
            transform="rotate(-90 346 115)"
          >
            H: {heightCm} cm
          </text>
        </g>
      </svg>

      {/* Bottom Engineering Spec Strip */}
      <div className="grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[11px] font-mono tabular-nums text-ink-secondary">
        <div>
          <span className="text-ink-muted">STACK:</span>{" "}
          <strong className="text-ink">{product.specs.stackQty}</strong>
        </div>
        <div className="text-center">
          <span className="text-ink-muted">WT:</span>{" "}
          <strong className="text-ink">{product.specs.weightKg}</strong>
        </div>
        <div className="text-right">
          <span className="text-ink-muted">
            {seatHeightCm ? "SEAT H:" : "40'HC:"}
          </span>{" "}
          <strong className="text-ink">
            {seatHeightCm ? `${seatHeightCm} cm` : product.specs.container40Hc}
          </strong>
        </div>
      </div>
    </div>
  );
}

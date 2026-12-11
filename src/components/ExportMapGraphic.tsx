import React from "react";
import type { Locale } from "@/i18n/config";

export function ExportMapGraphic({ locale }: { locale: Locale }) {
  const hubLabel =
    locale === "tr"
      ? "GAZİANTEP BAŞPINAR 3. OSB"
      : "GAZİANTEP BAŞPINAR 3RD OSB";

  return (
    <div className="relative overflow-hidden rounded-md border border-line-dark bg-obsidian p-6 sm:p-8 text-white">
      <div className="flex items-center justify-between border-b border-line-dark pb-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-gold">
            37.1585° N · 37.3064° E
          </p>
          <p className="mt-1 text-sm font-semibold text-white">{hubLabel}</p>
        </div>
        <span className="rounded border border-brand-gold/40 bg-brand-gold/10 px-2.5 py-1 font-mono text-[11px] text-brand-gold">
          MERSİN &amp; İSKENDERUN PORTS
        </span>
      </div>

      {/* Minimalist Architectural Export Corridor SVG */}
      <svg
        viewBox="0 0 560 300"
        className="mt-6 w-full h-auto"
        role="img"
        aria-label={hubLabel}
      >
        <defs>
          <pattern id="mapDots" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#2A2925" />
          </pattern>
        </defs>
        <rect width="560" height="300" fill="url(#mapDots)" />

        {/* Stylized Continental Landmass Outlines (Europe, Anatolia, MENA, Africa) */}
        <g stroke="#2F2E29" strokeWidth="1.2" fill="#181816">
          {/* Europe */}
          <path d="M90 110 L130 75 L195 62 L255 68 L295 95 L270 130 L215 135 L165 128 L118 134 Z" />
          {/* Anatolia / Turkiye */}
          <path d="M276 134 L352 130 L364 154 L282 158 Z" fill="#22211D" stroke="#46433A" />
          {/* MENA & Gulf */}
          <path d="M325 158 L395 160 L445 198 L412 238 L345 224 L322 184 Z" />
          {/* North & East Africa */}
          <path d="M128 158 L268 164 L315 196 L305 275 L195 275 L122 212 Z" />
          {/* Central Asia / Caucasus */}
          <path d="M366 105 L475 95 L515 145 L420 156 L366 142 Z" />
        </g>

        {/* Export Freight Arcs Radiating from Gaziantep (x=335, y=150) */}
        <g fill="none" stroke="#CDA140" strokeWidth="1.4" strokeDasharray="4 3">
          {/* To Western Europe (Hamburg / Rotterdam) */}
          <path d="M335 150 Q 240 65 152 96" />
          {/* To Southern Europe / Mediterranean (Italy / Spain) */}
          <path d="M335 150 Q 225 142 132 132" />
          {/* To Balkans & Central Europe */}
          <path d="M335 150 Q 282 110 232 112" />
          {/* To North Africa */}
          <path d="M335 150 Q 250 185 178 182" />
          {/* To Gulf / Middle East */}
          <path d="M335 150 Q 388 175 415 208" />
          {/* To Caucasus / Central Asia */}
          <path d="M335 150 Q 405 118 458 124" />
        </g>

        {/* Destination Nodes */}
        <g fill="#CDA140">
          <circle cx="152" cy="96" r="3" />
          <circle cx="132" cy="132" r="3" />
          <circle cx="232" cy="112" r="3" />
          <circle cx="178" cy="182" r="3" />
          <circle cx="415" cy="208" r="3" />
          <circle cx="458" cy="124" r="3" />
        </g>

        {/* Gaziantep Manufacturing Hub Pulse Marker */}
        <circle cx="335" cy="150" r="14" fill="#CDA140" fillOpacity="0.16" />
        <circle cx="335" cy="150" r="8" fill="#CDA140" fillOpacity="0.32" />
        <circle cx="335" cy="150" r="4" fill="#CDA140" />

        {/* Hub Callout Label */}
        <rect x="278" y="164" width="114" height="20" rx="2" fill="#121211" stroke="#CDA140" strokeWidth="0.8" />
        <text
          x="335"
          y="177"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="8.5"
          fontFamily="monospace"
          fontWeight="700"
        >
          GAZİANTEP · TR
        </text>
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line-dark pt-4 text-xs text-neutral-400">
        <div>
          <span className="block font-mono text-[11px] text-brand-gold">SEA FREIGHT</span>
          <span>20&apos; DC / 40&apos; HC</span>
        </div>
        <div>
          <span className="block font-mono text-[11px] text-brand-gold">OVERLAND</span>
          <span>FTL Tautliner</span>
        </div>
        <div>
          <span className="block font-mono text-[11px] text-brand-gold">PACKAGING</span>
          <span>Pallet &amp; KD Carton</span>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import type { Locale } from "@/i18n/config";
import { type FaqItem } from "@/data/faqs";
import { tText } from "@/data/catalog";
import { ChevronDownIcon } from "./Icons";

export function FaqAccordion({
  items,
  locale,
}: {
  items: FaqItem[];
  locale: Locale;
}) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-line rounded-md border border-line bg-surface">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const btnId = `faq-btn-${item.id}`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-canvas"
              >
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono text-xs font-bold text-brand-gold-text tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-ink sm:text-base">
                    {tText(item.question, locale)}
                  </span>
                </span>
                <ChevronDownIcon
                  className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-brand-gold-text" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-6 pb-5 pl-14 text-sm leading-relaxed text-ink-secondary"
            >
              {tText(item.answer, locale)}
            </div>
          </div>
        );
      })}
    </div>
  );
}

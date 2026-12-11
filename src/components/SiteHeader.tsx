"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { CATEGORIES, tText } from "@/data/catalog";
import { ArrowRightIcon, ChevronDownIcon, MenuIcon } from "./Icons";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary["nav"];
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`;

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const submenuRef = useRef<HTMLUListElement>(null);
  const dropdownLiRef = useRef<HTMLLIElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const hoverPreviewRef = useRef(false);
  const lastHeaderWidthRef = useRef(0);

  const [scrolled, setScrolled] = useState(false);

  // Conditionally load Popover polyfill only if missing natively (Modern Web Guidance)
  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      !Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      import("@oddbird/popover-polyfill");
    }
  }, []);

  // Scroll listener for transparent hero overlay -> crisp solid surface transition
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close open popovers on route change
  useEffect(() => {
    const menu = menuRef.current;
    const sub = submenuRef.current;
    try {
      if (sub?.matches(":popover-open")) sub.hidePopover();
      if (menu?.matches(":popover-open")) menu.hidePopover();
    } catch {
      // Ignore when popover is inactive
    }
  }, [pathname]);

  // Measure inline row width vs available container width (Modern Web Guidance navbar pattern)
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    const submenu = submenuRef.current;
    const trigger = dropdownTriggerRef.current;
    if (!header || !inner || !menu || !submenu || !trigger) return;

    let rafId = 0;

    const syncLayout = () => {
      const currentWidth = header.clientWidth;
      const wasWide = header.classList.contains("is-wide");

      if (!wasWide && currentWidth < lastHeaderWidthRef.current) {
        lastHeaderWidthRef.current = currentWidth;
        return;
      }
      lastHeaderWidthRef.current = currentWidth;

      let wasMenuOpen = false;
      try {
        wasMenuOpen = !wasWide && menu.matches(":popover-open");
      } catch {
        wasMenuOpen = false;
      }

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");
      submenu.setAttribute("popover", "auto");

      const fitsInline =
        inner.scrollWidth <= inner.clientWidth && window.innerWidth >= 900;

      if (fitsInline) {
        header.classList.add("is-wide");
        menu.removeAttribute("popover");
        submenu.setAttribute("popover", "auto");
        submenu.hidden = false;
        trigger.setAttribute("aria-expanded", "false");
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        submenu.removeAttribute("popover");
        submenu.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        if (wasMenuOpen) {
          try {
            menu.showPopover();
          } catch {
            // Ignore if polyfill still initializing
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout();

    let roRaf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(roRaf);
      roRaf = requestAnimationFrame(() => syncLayout());
    });
    ro.observe(header);
    ro.observe(menu);

    const onSubmenuToggle = (e: Event) => {
      const te = e as ToggleEvent;
      if (!header.classList.contains("is-wide")) return;
      const isOpen = te.newState === "open";
      trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");

      if (
        isOpen &&
        typeof CSS !== "undefined" &&
        !CSS.supports("position-area", "block-end")
      ) {
        const trRect = trigger.getBoundingClientRect();
        const subRect = submenu.getBoundingClientRect();
        let top = trRect.bottom + 8;
        if (top + subRect.height > window.innerHeight) {
          top = Math.max(8, trRect.top - subRect.height - 8);
        }
        const left = Math.min(
          Math.max(8, trRect.left),
          Math.max(8, window.innerWidth - subRect.width - 8)
        );
        submenu.style.top = `${top}px`;
        submenu.style.left = `${left}px`;
      }
    };

    submenu.addEventListener("toggle", onSubmenuToggle);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(roRaf);
      ro.disconnect();
      submenu.removeEventListener("toggle", onSubmenuToggle);
    };
  }, []);

  const handleDropdownClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const header = headerRef.current;
    const submenu = submenuRef.current;
    const trigger = dropdownTriggerRef.current;
    if (!header || !submenu || !trigger) return;

    if (header.classList.contains("is-wide")) {
      if (hoverPreviewRef.current) {
        hoverPreviewRef.current = false;
        e.preventDefault();
      }
      return;
    }

    // Narrow inline disclosure mode
    e.preventDefault();
    const nextHidden = !submenu.hidden;
    submenu.hidden = nextHidden;
    trigger.setAttribute("aria-expanded", nextHidden ? "false" : "true");
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType === "touch") return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    const header = headerRef.current;
    const submenu = submenuRef.current;
    const trigger = dropdownTriggerRef.current;
    if (!header?.classList.contains("is-wide") || !submenu || !trigger) return;

    try {
      if (!submenu.matches(":popover-open")) {
        hoverPreviewRef.current = true;
        (
          submenu as HTMLElement & {
            showPopover: (opts?: { source?: HTMLElement }) => void;
          }
        ).showPopover({ source: trigger });
      }
    } catch {
      try {
        submenu.showPopover();
      } catch {
        // Ignore
      }
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType === "touch") return;
    const header = headerRef.current;
    const submenu = submenuRef.current;
    if (!header?.classList.contains("is-wide") || !submenu) return;
    if (hoverPreviewRef.current) {
      hoverPreviewRef.current = false;
      try {
        if (submenu.matches(":popover-open")) submenu.hidePopover();
      } catch {
        // Ignore
      }
    }
  };

  const handleDropdownFocusOut = (e: React.FocusEvent<HTMLLIElement>) => {
    const header = headerRef.current;
    const submenu = submenuRef.current;
    const li = dropdownLiRef.current;
    if (!header?.classList.contains("is-wide") || !submenu || !li) return;
    const next = e.relatedTarget as Node | null;
    if (next && !li.contains(next)) {
      hoverPreviewRef.current = false;
      try {
        if (submenu.matches(":popover-open")) submenu.hidePopover();
      } catch {
        // Ignore
      }
    }
  };

  // Switch locale while preserving current route segment
  const otherLocale: Locale = locale === "tr" ? "en" : "tr";
  const switchedPath = pathname.startsWith(`/${locale}`)
    ? `/${otherLocale}${pathname.slice(locale.length + 1)}`
    : `/${otherLocale}`;

  const onDarkHero = isHome && !scrolled;

  const isCurrent = (target: string, exact = false) => {
    if (exact) return pathname === target || pathname === `${target}/`;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header is-wide fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        onDarkHero
          ? "bg-obsidian/55 backdrop-blur-md border-b border-white/12 text-white"
          : "bg-surface/95 backdrop-blur-md border-b border-line text-ink"
      }`}
    >
      <div
        ref={innerRef}
        className="header-inner mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo Lockup */}
        <Link
          href={localePath(locale)}
          className="flex items-center gap-3 py-1"
          aria-label="Açelya Outdoor - Açelya Plastik"
        >
          <img
            src={onDarkHero ? "/brand/logo-dark.svg" : "/brand/logo.svg"}
            alt="Açelya Outdoor"
            width={92}
            height={68}
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Single Semantic Navigation Tree */}
        <nav className="site-nav flex items-center gap-3" aria-label={dict.primaryAria}>
          <button
            className={`menu-button inline-flex items-center gap-2 rounded border px-3 py-2 text-sm font-medium ${
              onDarkHero
                ? "border-white/25 bg-white/10 text-white hover:bg-white/15"
                : "border-line bg-canvas text-ink hover:bg-stone"
            }`}
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <MenuIcon className="h-4 w-4" />
            <span>{dict.menuButton}</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu">
            <li>
              <Link
                href={localePath(locale)}
                className="nav-link"
                aria-current={isCurrent(localePath(locale), true) ? "page" : undefined}
              >
                {dict.home}
              </Link>
            </li>

            <li
              ref={dropdownLiRef}
              className="nav-dropdown relative"
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onBlur={handleDropdownFocusOut}
            >
              <button
                ref={dropdownTriggerRef}
                type="button"
                className="nav-link cursor-pointer"
                aria-expanded="false"
                aria-controls="collections-submenu"
                popoverTarget="collections-submenu"
                onClick={handleDropdownClick}
              >
                <span>{dict.products}</span>
                <ChevronDownIcon className="h-3.5 w-3.5 opacity-75" />
              </button>

              <ul
                id="collections-submenu"
                ref={submenuRef}
                className="dropdown-list"
              >
                <li>
                  <Link
                    href={localePath(locale, "/products")}
                    className="flex items-center justify-between rounded px-3 py-2 text-sm font-semibold text-ink hover:bg-canvas"
                    aria-current={
                      isCurrent(localePath(locale, "/products"), true)
                        ? "page"
                        : undefined
                    }
                  >
                    <span>{dict.allProducts}</span>
                    <ArrowRightIcon className="h-3.5 w-3.5 text-brand-gold-text" />
                  </Link>
                </li>
                <li role="separator" className="my-1 border-t border-line" />
                {CATEGORIES.map((cat) => {
                  const catHref = localePath(locale, `/products/${cat.slug}`);
                  return (
                    <li key={cat.slug}>
                      <Link
                        href={catHref}
                        className="flex items-center justify-between gap-4 rounded px-3 py-2 text-sm text-ink-secondary hover:bg-canvas hover:text-ink"
                        aria-current={isCurrent(catHref, true) ? "page" : undefined}
                      >
                        <span>{tText(cat.name, locale)}</span>
                        <span className="font-mono text-[11px] text-ink-muted">
                          {cat.code}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>

            <li>
              <Link
                href={localePath(locale, "/about")}
                className="nav-link"
                aria-current={
                  isCurrent(localePath(locale, "/about")) ? "page" : undefined
                }
              >
                {dict.about}
              </Link>
            </li>

            <li>
              <Link
                href={localePath(locale, "/catalog")}
                className="nav-link"
                aria-current={
                  isCurrent(localePath(locale, "/catalog")) ? "page" : undefined
                }
              >
                {dict.catalog}
              </Link>
            </li>

            <li>
              <Link
                href={localePath(locale, "/news")}
                className="nav-link"
                aria-current={
                  isCurrent(localePath(locale, "/news")) ? "page" : undefined
                }
              >
                {dict.news}
              </Link>
            </li>

            <li>
              <Link
                href={localePath(locale, "/contact")}
                className="nav-link"
                aria-current={
                  isCurrent(localePath(locale, "/contact")) ? "page" : undefined
                }
              >
                {dict.contact}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right Actions: Language Switcher + Quote CTA */}
        <div className="flex items-center gap-2.5">
          <div
            className={`inline-flex items-center rounded border text-xs font-semibold tracking-wider ${
              onDarkHero
                ? "border-white/25 bg-white/10 text-white"
                : "border-line bg-canvas text-ink"
            }`}
            role="group"
            aria-label={dict.languageLabel}
          >
            <Link
              href={locale === "tr" ? pathname : switchedPath}
              onClick={() => {
                document.cookie = "ACELYA_LOCALE=tr; path=/; max-age=31536000; SameSite=Lax";
              }}
              aria-current={locale === "tr" ? "true" : undefined}
              className={`px-2.5 py-1.5 transition-colors ${
                locale === "tr"
                  ? "bg-brand-gold text-obsidian font-bold"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              TR
            </Link>
            <Link
              href={locale === "en" ? pathname : switchedPath}
              onClick={() => {
                document.cookie = "ACELYA_LOCALE=en; path=/; max-age=31536000; SameSite=Lax";
              }}
              aria-current={locale === "en" ? "true" : undefined}
              className={`px-2.5 py-1.5 transition-colors ${
                locale === "en"
                  ? "bg-brand-gold text-obsidian font-bold"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              EN
            </Link>
          </div>

          <Link
            href={localePath(locale, "/contact")}
            className="hidden sm:inline-flex items-center gap-2 rounded bg-brand-gold px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-brand-gold-hover"
          >
            <span>{dict.requestQuote}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}

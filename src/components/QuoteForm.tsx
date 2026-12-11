"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionaries";
import { COMPANY } from "@/data/company";
import { AlertIcon, ArrowRightIcon, CheckIcon, MailIcon } from "./Icons";

interface QuoteFormProps {
  dictContact: Dictionary["contact"];
}

export function QuoteForm({ dictContact }: QuoteFormProps) {
  const searchParams = useSearchParams();
  const initialProduct = searchParams.get("product") ?? "";

  const formRef = useRef<HTMLFormElement>(null);
  const announcerRef = useRef<HTMLDivElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<{
    referenceId: string;
    mailtoHref: string;
  } | null>(null);

  // Modern Web Guidance: Synchronize :user-invalid / fallback with aria-invalid,
  // dynamic aria-describedby error linking, and polite live-region announcements.
  useEffect(() => {
    const form = formRef.current;
    const announcer = announcerRef.current;
    if (!form || !announcer) return;

    const dirtyState = new WeakMap<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement,
      { hasInteracted: boolean; hasBlurred: boolean }
    >();
    const flagged = new WeakSet<Element>();
    const announced = new WeakSet<Element>();
    const supportsUserInvalid =
      typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");

    let announceTimer: number | undefined;
    let announcedField: Element | null = null;

    const linkError = (el: HTMLElement, shown: boolean) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const spokenText = (node: HTMLElement) => {
      const copy = node.cloneNode(true) as HTMLElement;
      copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
      copy
        .querySelectorAll('[role="img"][aria-label]')
        .forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
      return (copy.textContent || "").replace(/\s+/g, " ").trim();
    };

    const announceError = (
      el: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    ) => {
      const errId = el.dataset.error;
      if (!errId) return;
      const errorNode = document.getElementById(errId);
      if (!errorNode) return;
      const labelNode = el.labels?.[0];
      const labelPrefix = labelNode ? `${spokenText(labelNode)}: ` : "";
      window.clearTimeout(announceTimer);
      announcer.textContent = "";
      announcedField = el;
      announceTimer = window.setTimeout(() => {
        announcer.textContent = labelPrefix + spokenText(errorNode);
      }, 500);
    };

    const syncField = (target: EventTarget | null, shouldAnnounce = false) => {
      if (
        !(
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement
        )
      ) {
        return;
      }
      if (!form.contains(target)) return;

      let isUserInvalid = false;
      if (supportsUserInvalid) {
        isUserInvalid = target.matches(":user-invalid");
      } else {
        const st = dirtyState.get(target);
        if (st?.hasInteracted && st?.hasBlurred) {
          isUserInvalid = !target.validity.valid;
          target.classList.toggle("user-invalid-fallback", isUserInvalid);
          target.classList.toggle("user-valid-fallback", !isUserInvalid);
        }
      }

      if (isUserInvalid) {
        if (shouldAnnounce && !announced.has(target)) {
          announceError(target);
          announced.add(target);
        }
        target.setAttribute("aria-invalid", "true");
        linkError(target, true);
        flagged.add(target);
      } else if (
        flagged.has(target) ||
        target.getAttribute("aria-invalid") !== "true"
      ) {
        target.setAttribute("aria-invalid", "false");
        linkError(target, false);
        flagged.delete(target);
        announced.delete(target);
        if (announcedField === target) {
          window.clearTimeout(announceTimer);
          announcer.textContent = "";
        }
      }
    };

    form
      .querySelectorAll("input, select, textarea")
      .forEach((el) => syncField(el, false));

    const onBlur = (e: Event) => {
      const t = e.target;
      if (
        !supportsUserInvalid &&
        (t instanceof HTMLInputElement ||
          t instanceof HTMLTextAreaElement ||
          t instanceof HTMLSelectElement)
      ) {
        const st = dirtyState.get(t) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        st.hasBlurred = true;
        dirtyState.set(t, st);
      }
      syncField(t, true);
    };

    const onInput = (e: Event) => {
      const t = e.target;
      if (
        !supportsUserInvalid &&
        (t instanceof HTMLInputElement ||
          t instanceof HTMLTextAreaElement ||
          t instanceof HTMLSelectElement)
      ) {
        const st = dirtyState.get(t) || {
          hasInteracted: false,
          hasBlurred: false,
        };
        st.hasInteracted = true;
        dirtyState.set(t, st);
      }
      syncField(t, false);
    };

    const onChange = (e: Event) => syncField(e.target, true);

    const onInvalid = (e: Event) => {
      const t = e.target;
      if (
        t instanceof HTMLInputElement ||
        t instanceof HTMLTextAreaElement ||
        t instanceof HTMLSelectElement
      ) {
        dirtyState.set(t, { hasInteracted: true, hasBlurred: true });
        announced.add(t);
        syncField(t, false);
      }
    };

    form.addEventListener("blur", onBlur, true);
    form.addEventListener("input", onInput);
    form.addEventListener("change", onChange);
    form.addEventListener("invalid", onInvalid, true);

    return () => {
      window.clearTimeout(announceTimer);
      form.removeEventListener("blur", onBlur, true);
      form.removeEventListener("input", onInput);
      form.removeEventListener("change", onChange);
      form.removeEventListener("invalid", onInvalid, true);
    };
  }, [submittedData]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(
        ":invalid"
      );
      firstInvalid?.focus();
      return;
    }

    setSubmitting(true);
    const fd = new FormData(form);
    const payload = {
      fullName: String(fd.get("fullName") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      phone: String(fd.get("phone") ?? "").trim(),
      countryCity: String(fd.get("countryCity") ?? "").trim(),
      orderVolume: String(fd.get("orderVolume") ?? "").trim(),
      productCode: String(fd.get("productCode") ?? "").trim(),
      details: String(fd.get("details") ?? "").trim(),
    };

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        referenceId?: string;
        mailtoHref?: string;
      };
      setSubmittedData({
        referenceId: json.referenceId ?? "ACL-2026-REQ",
        mailtoHref:
          json.mailtoHref ?? `mailto:${COMPANY.contact.emailExport}`,
      });
    } catch {
      const subject = encodeURIComponent(
        `[Acelya Outdoor Quote] ${payload.company} - ${payload.orderVolume}`
      );
      const body = encodeURIComponent(
        `Full Name: ${payload.fullName}\nCompany: ${payload.company}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nDestination: ${payload.countryCity}\nOrder Scale: ${payload.orderVolume}\nTarget SKU: ${payload.productCode || "-"}\n\nDetails:\n${payload.details}`
      );
      setSubmittedData({
        referenceId: "ACL-DIRECT",
        mailtoHref: `mailto:${COMPANY.contact.emailExport}?subject=${subject}&body=${body}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const f = dictContact.fields;

  if (submittedData) {
    return (
      <div className="rounded-md border border-line bg-surface p-8 sm:p-10">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded bg-brand-gold-soft text-brand-gold-text border border-brand-gold/40">
          <CheckIcon className="h-5 w-5" />
        </div>
        <h2 className="mt-4 text-2xl font-bold text-ink">
          {dictContact.successTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
          {dictContact.successBody}
        </p>

        <div className="mt-6 rounded border border-line bg-canvas p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
            {dictContact.referenceLabel}
          </p>
          <p className="mt-1 font-mono text-lg font-bold text-ink tabular-nums">
            {submittedData.referenceId}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={submittedData.mailtoHref}
            className="inline-flex items-center gap-2 rounded bg-obsidian px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-gold hover:text-obsidian"
          >
            <MailIcon className="h-4 w-4" />
            <span>{dictContact.sendViaEmailBtn}</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="inline-flex cursor-pointer items-center rounded border border-line bg-canvas px-4 py-3 text-xs font-bold uppercase tracking-wider text-ink hover:border-brand-gold"
          >
            {dictContact.newRequestBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-md border border-line bg-surface p-6 sm:p-10">
      <div
        ref={announcerRef}
        aria-live="polite"
        className="visually-hidden"
      />

      <h2 className="text-2xl font-bold tracking-tight text-ink">
        {dictContact.formTitle}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
        {dictContact.formSubtitle}
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="mt-7 space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label
              htmlFor="quote-fullname"
              className="block text-xs font-bold uppercase tracking-wider text-ink"
            >
              {f.fullName} *
            </label>
            <span
              id="quote-fullname-hint"
              className="mt-1 mb-1.5 block text-xs text-ink-muted"
            >
              {f.fullNameHint}
            </span>
            <input
              id="quote-fullname"
              name="fullName"
              type="text"
              required
              minLength={2}
              autoComplete="name"
              aria-describedby="quote-fullname-hint"
              data-error="quote-fullname-error"
              className="form-control"
            />
            <div id="quote-fullname-error" className="error-msg">
              <AlertIcon label={f.errorPrefix} />
              <span>{f.fullNameError}</span>
            </div>
          </div>

          {/* Company */}
          <div>
            <label
              htmlFor="quote-company"
              className="block text-xs font-bold uppercase tracking-wider text-ink"
            >
              {f.company} *
            </label>
            <span
              id="quote-company-hint"
              className="mt-1 mb-1.5 block text-xs text-ink-muted"
            >
              {f.companyHint}
            </span>
            <input
              id="quote-company"
              name="company"
              type="text"
              required
              minLength={2}
              autoComplete="organization"
              aria-describedby="quote-company-hint"
              data-error="quote-company-error"
              className="form-control"
            />
            <div id="quote-company-error" className="error-msg">
              <AlertIcon label={f.errorPrefix} />
              <span>{f.companyError}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Business Email */}
          <div>
            <label
              htmlFor="quote-email"
              className="block text-xs font-bold uppercase tracking-wider text-ink"
            >
              {f.email} *
            </label>
            <span
              id="quote-email-hint"
              className="mt-1 mb-1.5 block text-xs text-ink-muted"
            >
              {f.emailHint}
            </span>
            <input
              id="quote-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              aria-describedby="quote-email-hint"
              data-error="quote-email-error"
              className="form-control"
            />
            <div id="quote-email-error" className="error-msg">
              <AlertIcon label={f.errorPrefix} />
              <span>{f.emailError}</span>
            </div>
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor="quote-phone"
              className="block text-xs font-bold uppercase tracking-wider text-ink"
            >
              {f.phone} *
            </label>
            <span
              id="quote-phone-hint"
              className="mt-1 mb-1.5 block text-xs text-ink-muted"
            >
              {f.phoneHint}
            </span>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              required
              minLength={7}
              autoComplete="tel"
              aria-describedby="quote-phone-hint"
              data-error="quote-phone-error"
              className="form-control"
            />
            <div id="quote-phone-error" className="error-msg">
              <AlertIcon label={f.errorPrefix} />
              <span>{f.phoneError}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Country / City */}
          <div>
            <label
              htmlFor="quote-destination"
              className="block text-xs font-bold uppercase tracking-wider text-ink"
            >
              {f.countryCity} *
            </label>
            <span
              id="quote-destination-hint"
              className="mt-1 mb-1.5 block text-xs text-ink-muted"
            >
              {f.countryCityHint}
            </span>
            <input
              id="quote-destination"
              name="countryCity"
              type="text"
              required
              minLength={2}
              autoComplete="country-name"
              aria-describedby="quote-destination-hint"
              data-error="quote-destination-error"
              className="form-control"
            />
            <div id="quote-destination-error" className="error-msg">
              <AlertIcon label={f.errorPrefix} />
              <span>{f.countryCityError}</span>
            </div>
          </div>

          {/* Order Scale */}
          <div>
            <label
              htmlFor="quote-volume"
              className="block text-xs font-bold uppercase tracking-wider text-ink"
            >
              {f.orderVolume} *
            </label>
            <span className="mt-1 mb-1.5 block text-xs text-ink-muted">
              20&apos; DC / 40&apos; HC / FTL / Project
            </span>
            <select
              id="quote-volume"
              name="orderVolume"
              required
              defaultValue={f.orderVolumeOptions[0]}
              className="form-control"
            >
              {f.orderVolumeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Target Product SKU */}
        <div>
          <label
            htmlFor="quote-sku"
            className="block text-xs font-bold uppercase tracking-wider text-ink"
          >
            {f.productCode}
          </label>
          <span
            id="quote-sku-hint"
            className="mt-1 mb-1.5 block text-xs text-ink-muted"
          >
            {f.productCodeHint}
          </span>
          <input
            key={initialProduct}
            id="quote-sku"
            name="productCode"
            type="text"
            defaultValue={initialProduct}
            aria-describedby="quote-sku-hint"
            className="form-control font-mono text-sm"
          />
        </div>

        {/* Details */}
        <div>
          <label
            htmlFor="quote-details"
            className="block text-xs font-bold uppercase tracking-wider text-ink"
          >
            {f.details} *
          </label>
          <span
            id="quote-details-hint"
            className="mt-1 mb-1.5 block text-xs text-ink-muted"
          >
            {f.detailsHint}
          </span>
          <textarea
            id="quote-details"
            name="details"
            required
            minLength={10}
            rows={4}
            aria-describedby="quote-details-hint"
            data-error="quote-details-error"
            className="form-control"
          />
          <div id="quote-details-error" className="error-msg">
            <AlertIcon label={f.errorPrefix} />
            <span>{f.detailsError}</span>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex cursor-pointer items-center gap-2.5 rounded bg-brand-gold px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-obsidian transition-colors hover:bg-brand-gold-hover disabled:opacity-60"
          >
            <span>{submitting ? f.submitting : f.submit}</span>
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}

"use client";

// Cookie banner. Optional analytics (see lib/analytics-config.ts) load only after the visitor clicks "Accept".
// The choice is kept in the visitor's own browser. "Cookie settings" in the footer reopens this banner.

import { useEffect, useState } from "react";
import { analyticsConfig, hasOptionalAnalytics, CONSENT_KEY, OPEN_COOKIE_SETTINGS, COOKIE_CHOICE_MADE } from "@/lib/analytics-config";

type Choice = "accepted" | "declined";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

function readChoice(): Choice | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { choice?: Choice };
    return parsed.choice === "accepted" || parsed.choice === "declined" ? parsed.choice : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, at: new Date().toISOString() }));
  } catch {
    /* storage blocked: the banner will simply ask again next visit */
  }
}

let loaded = false;
function loadAnalytics() {
  if (loaded) return;
  loaded = true;
  const { GA4_ID, CLARITY_ID } = analyticsConfig;

  if (GA4_ID) {
    window[`ga-disable-${GA4_ID}`] = false;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GA4_ID);
  }

  if (CLARITY_ID) {
    const c = function (...args: unknown[]) {
      (c.q = c.q || []).push(args);
    } as ((...args: unknown[]) => void) & { q?: unknown[] };
    window.clarity = window.clarity || c;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.clarity.ms/tag/${encodeURIComponent(CLARITY_ID)}`;
    document.head.appendChild(s);
    window.clarity("consent");
  }
}

// Removes analytics cookies this site set, for when a visitor changes their mind.
function clearAnalyticsCookies() {
  const names = document.cookie.split(";").map((c) => c.split("=")[0].trim());
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const name of names) {
    if (!/^(_ga|_gid|_gat|_clck|_clsk|CLID)/.test(name)) continue;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
    }
  }
}

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Choice | null>(null);

  useEffect(() => {
    if (!hasOptionalAnalytics) return;
    const choice = readChoice();
    setCurrent(choice);
    if (choice === "accepted") loadAnalytics();
    if (!choice) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  if (!hasOptionalAnalytics || !open) return null;

  const accept = () => {
    saveChoice("accepted");
    setCurrent("accepted");
    setOpen(false);
    window.dispatchEvent(new Event(COOKIE_CHOICE_MADE));
    loadAnalytics();
  };

  const decline = () => {
    const wasAccepted = current === "accepted";
    saveChoice("declined");
    setCurrent("declined");
    setOpen(false);
    window.dispatchEvent(new Event(COOKIE_CHOICE_MADE));
    if (wasAccepted) {
      if (analyticsConfig.GA4_ID) window[`ga-disable-${analyticsConfig.GA4_ID}`] = true;
      try { window.clarity?.("consent", false); } catch { /* ignore */ }
      clearAnalyticsCookies();
      window.location.reload();
    }
  };

  return (
    <div
      role="dialog"
      data-cookie-banner=""
      aria-live="polite"
      aria-label="Your privacy choices"
      className="fixed inset-x-3 bottom-3 sm:inset-x-auto sm:left-5 sm:bottom-5 sm:max-w-md z-[60] rounded-2xl border border-primary/20 bg-card text-foreground shadow-2xl p-5"
    >
      <p className="font-semibold text-foreground mb-1.5">Your privacy choices</p>
      <p className="text-sm leading-6 text-muted-foreground">
        We use optional analytics cookies to understand how visitors use our website and to improve our services. They
        are only switched on if you accept. You can change your choice at any time under &ldquo;Cookie settings&rdquo;
        at the bottom of the page.{" "}
        <a href="/cookie-policy" className="text-primary underline underline-offset-2 hover:text-gold">
          Cookie Policy
        </a>
      </p>
      <div className="flex gap-2.5 mt-4">
        <button
          type="button"
          onClick={decline}
          className="flex-1 rounded-full border border-primary/30 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/5 transition-colors"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={accept}
          className="flex-1 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
        >
          Accept
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsLink({ className = "" }: { className?: string }) {
  if (!hasOptionalAnalytics) return null;
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
      className={className}
    >
      Cookie settings
    </button>
  );
}

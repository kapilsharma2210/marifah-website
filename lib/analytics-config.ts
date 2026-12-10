// Optional analytics tools. They load ONLY after a visitor clicks "Accept" on the cookie banner.
// Leave an ID empty to switch that tool off. If both are empty, no cookie banner is shown at all.
//
// GA4_ID:     Google Analytics 4 "Measurement ID" (looks like G-XXXXXXXXXX)
//             analytics.google.com → Admin → Data streams → your web stream
// CLARITY_ID: Microsoft Clarity "Project ID" (about 10 letters/numbers)
//             clarity.microsoft.com → your project → Settings → Overview
//
// Vercel Web Analytics (already on the site) sets no cookies, so it runs without the banner.

export const analyticsConfig = {
  GA4_ID: process.env.NEXT_PUBLIC_GA4_ID ?? "G-Q54HLQ92QY",
  CLARITY_ID: process.env.NEXT_PUBLIC_CLARITY_ID ?? "zqv31txptq",
};

export const hasOptionalAnalytics = Boolean(analyticsConfig.GA4_ID || analyticsConfig.CLARITY_ID);

// Bump the version if the cookie notice changes in a way that needs visitors to choose again.
export const CONSENT_KEY = "marifah-cookie-consent-v1";
export const OPEN_COOKIE_SETTINGS = "marifah:open-cookie-settings";
// Fired when a visitor clicks Accept or Decline, so other pop-ups can wait for the cookie banner.
export const COOKIE_CHOICE_MADE = "marifah:cookie-choice-made";

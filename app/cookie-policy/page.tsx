import type { Metadata } from "next";
import { SiteShell } from "@/components/site-app";
import { CookieSettingsLink } from "@/components/cookie-consent";

const PATH = "/cookie-policy";
const UPDATED = "10 December 2026";

export const metadata: Metadata = {
  title: "Cookie Policy | Marifah Tax Advisory",
  description: "How Marifah Tax Advisory uses cookies and browser storage on marifahtax.com, which ones are optional, and how to change your choice.",
  alternates: { canonical: PATH },
};

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xl md:text-2xl font-bold text-foreground mt-10 mb-3">{children}</h2>;
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="text-muted-foreground leading-7 mb-4">{children}</p>;
}

export default function CookiePolicyPage() {
  return (
    <SiteShell>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <p className="text-xs font-bold tracking-widest uppercase text-gold mb-3">Legal</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Cookie Policy</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: {UPDATED}</p>

        <P>
          This page explains how Marifah Tax Advisory uses cookies and similar browser storage on www.marifahtax.com, and
          the choices you have. Cookies are small files a website saves in your browser. Browser storage works in a
          similar way but stays on your device.
        </P>

        <H>1. Essential storage (always on)</H>
        <P>
          Some information is saved in your browser so the website works properly. For example, it keeps the services you
          add to your cart so they are not lost if you reload the page, remembers that you have already sent an enquiry,
          and remembers your cookie choice. This information stays on your device and is not used to track you. Because
          the website needs it to work, it cannot be switched off from the cookie banner, but you can clear it at any time
          in your browser settings.
        </P>

        <H>2. Basic visitor statistics (no cookies)</H>
        <P>
          We count page visits with our hosting provider&apos;s privacy-friendly analytics. It does not use cookies and does
          not identify you personally. It only tells us things like which pages are visited most.
        </P>

        <H>3. Optional analytics cookies (only if you accept)</H>
        <P>
          If you click &ldquo;Accept&rdquo; on the cookie banner, we switch on analytics tools from trusted third-party
          providers. They help us understand how visitors use the website, for example which pages people read, where
          they click and scroll, which device and browser they use, their approximate location (country or city) and how
          they found us. Some of these tools can also produce anonymous replays and heat maps of how pages are used. We
          use this information only to improve the website and our services. What you type into forms on our website is
          not recorded by these tools.
        </P>
        <P>
          These tools are not switched on unless you accept. If you click &ldquo;Decline&rdquo;, they stay off. The
          providers keep the data they collect for a limited period under their own retention rules and privacy policies.
        </P>

        <H>4. Changing your choice</H>
        <P>
          You can change your choice at any time with the &ldquo;Cookie settings&rdquo; link at the bottom of every page.
          If you withdraw your consent, the optional analytics tools are switched off and the analytics cookies this
          website set are removed from your browser. You can also block or delete cookies in your browser settings.
        </P>
        <div className="mb-4">
          <CookieSettingsLink className="rounded-full border border-primary/30 px-5 py-2 text-sm font-medium text-primary hover:bg-primary/5 transition-colors" />
        </div>

        <H>5. Contact us</H>
        <P>
          If you have any questions about this Cookie Policy, email us at{" "}
          <a href="mailto:info@marifahtax.com" className="text-primary underline underline-offset-2">info@marifahtax.com</a>.
        </P>
      </article>
    </SiteShell>
  );
}

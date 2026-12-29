import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/site-app";
import { formatDate } from "@/components/content/types";
import { GUIDES } from "@/lib/guides";
import { RichText, plainText } from "./rich-text";

// Layout for the standalone topic pages (/taxes-in-uae, /e-invoicing-uae and so on).
// Everything here is server-rendered, so search engines read the full page without JavaScript.

const BASE = "https://www.marifahtax.com";
const WHATSAPP = "971505815245";

export type GuideSection = { id: string; heading: string; intro?: string } & (
  | { kind: "text"; paragraphs: string[] }
  | { kind: "list"; items: string[]; outro?: string }
  | { kind: "steps"; steps: { title: string; body: string }[]; outro?: string }
  | { kind: "table"; columns: string[]; rows: string[][]; note?: string }
  | { kind: "articles"; articles: { title: string; body: string; href: string }[] }
);

export type GuideConfig = {
  slug: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** The direct answer, shown before anything else. */
  answer: { heading: string; paragraphs: string[] };
  toolHeading?: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  sources: string;
  /** yyyy-mm-dd */
  checked: string;
  /** Replaces the default "Based on UAE law…" line under the introduction. */
  basis?: string;
  cta: { title: string; body: string; whatsapp: string; service?: { label: string; href: string } };
  /** Set for pages whose main feature is a calculator or checker. */
  appName?: string;
};

export function guideMetadata(c: GuideConfig, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `/${c.slug}` },
    openGraph: { type: "website", url: `/${c.slug}`, title, description },
  };
}

function Section({ s }: { s: GuideSection }) {
  return (
    <section id={s.id} className="scroll-mt-28">
      <h2 className="text-2xl font-bold text-foreground leading-snug mb-4">{s.heading}</h2>
      {s.intro && <p className="text-base leading-7 text-foreground/80 mb-5"><RichText text={s.intro} /></p>}

      {s.kind === "text" && (
        <div className="space-y-4">
          {s.paragraphs.map((p) => <p key={p} className="text-base leading-7 text-foreground/80"><RichText text={p} /></p>)}
        </div>
      )}

      {s.kind === "list" && (
        <>
          <ul className="space-y-3">
            {s.items.map((it) => (
              <li key={it} className="flex items-start gap-3 text-base leading-7 text-foreground/80">
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-1" aria-hidden /><span><RichText text={it} /></span>
              </li>
            ))}
          </ul>
          {s.outro && <p className="mt-5 text-base leading-7 text-foreground/80"><RichText text={s.outro} /></p>}
        </>
      )}

      {s.kind === "steps" && (
        <>
          <ol className="space-y-6">
            {s.steps.map((st, i) => (
              <li key={st.title} className="flex gap-4">
                <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                <div>
                  <h3 className="text-base font-semibold text-foreground pt-1 mb-1">{st.title}</h3>
                  <p className="text-base leading-7 text-foreground/80"><RichText text={st.body} /></p>
                </div>
              </li>
            ))}
          </ol>
          {s.outro && <p className="mt-5 text-base leading-7 text-foreground/80"><RichText text={s.outro} /></p>}
        </>
      )}

      {s.kind === "table" && (
        <>
          <div className="rounded-2xl border border-border overflow-x-auto bg-card">
            <table className="w-full text-sm">
              <thead className="bg-primary/5 text-left">
                <tr>{s.columns.map((c) => <th key={c} scope="col" className="px-4 sm:px-5 py-3 font-semibold text-foreground">{c}</th>)}</tr>
              </thead>
              <tbody>
                {s.rows.map((r) => (
                  <tr key={r[0]} className="border-t border-border align-top">
                    {r.map((cell, i) =>
                      i === 0
                        ? <th key={i} scope="row" className="px-4 sm:px-5 py-3 text-left font-medium text-foreground leading-6"><RichText text={cell} /></th>
                        : <td key={i} className="px-4 sm:px-5 py-3 text-foreground/80 leading-6"><RichText text={cell} /></td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.note && <p className="mt-3 text-sm text-muted-foreground leading-6"><RichText text={s.note} /></p>}
        </>
      )}

      {s.kind === "articles" && (
        <div className="grid sm:grid-cols-2 gap-3">
          {s.articles.map((a) => (
            <a key={a.href} href={a.href} className="group rounded-xl border border-border bg-card px-5 py-4 hover:border-primary/50 transition-colors">
              <span className="block text-base font-semibold text-foreground group-hover:text-primary leading-snug">{a.title}</span>
              <span className="mt-1 block text-sm leading-6 text-muted-foreground">{a.body}</span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

export function GuidePage({ config: c, tool }: { config: GuideConfig; tool?: ReactNode }) {
  const url = `${BASE}/${c.slug}`;
  const others = GUIDES.filter((g) => g.href !== `/${c.slug}`).slice(0, 6);
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(c.cta.whatsapp)}`;
  const schema = [
    c.appName
      ? {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: c.appName,
          url,
          applicationCategory: "FinanceApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: "0", priceCurrency: "AED" },
          provider: { "@id": `${BASE}/#organization` },
          description: c.intro,
        }
      : {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: c.h1,
          url,
          description: c.intro,
          dateModified: c.checked,
          publisher: { "@id": `${BASE}/#organization` },
        },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
        { "@type": "ListItem", position: 2, name: "Tools & Guides", item: `${BASE}/uae-tax-tools` },
        { "@type": "ListItem", position: 3, name: c.h1, item: url },
      ],
    },
  ];

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className="border-b border-primary/10 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-10 md:pt-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-5">
            <a href="/" className="hover:text-primary">Home</a><span className="mx-1.5">/</span>
            <a href="/uae-tax-tools" className="hover:text-primary">Tools &amp; Guides</a><span className="mx-1.5">/</span>
            <span className="text-foreground">{c.eyebrow}</span>
          </nav>
          <h1 className="max-w-3xl text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">{c.h1}</h1>
          <p className="max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed">{c.intro}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary" aria-hidden /> {c.basis ?? `Based on UAE law and FTA guidance as of ${formatDate(c.checked)}`}
          </p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        {tool && (
          <section id="tool" className="mb-14 scroll-mt-28">
            {c.toolHeading && <h2 className="text-2xl font-bold text-foreground mb-5">{c.toolHeading}</h2>}
            {tool}
          </section>
        )}

        <div className="grid lg:grid-cols-[minmax(0,1fr)_260px] gap-12 items-start">
          <div className="min-w-0 max-w-3xl space-y-14">
            <section id="answer" className="scroll-mt-28 rounded-2xl border border-gold/30 bg-gold/[0.06] px-5 py-6 sm:px-7">
              <h2 className="text-xl font-bold text-foreground mb-3">{c.answer.heading}</h2>
              <div className="space-y-3">
                {c.answer.paragraphs.map((p) => <p key={p} className="text-base leading-7 text-foreground/85"><RichText text={p} /></p>)}
              </div>
            </section>

            {c.sections.map((s) => <Section key={s.id} s={s} />)}

            <section id="faq" className="scroll-mt-28">
              <h2 className="text-2xl font-bold text-foreground mb-5">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {c.faqs.map((f) => (
                  <details key={f.q} className="group bg-card border border-border rounded-2xl overflow-hidden">
                    <summary className="flex items-center justify-between px-5 py-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <h3 className="text-base font-semibold text-foreground pr-4">{f.q}</h3>
                      <span className="text-primary transition-transform group-open:rotate-45 text-xl leading-none" aria-hidden>+</span>
                    </summary>
                    <p className="px-5 pb-5 text-base text-foreground/80 leading-7"><RichText text={f.a} /></p>
                  </details>
                ))}
              </div>
            </section>

            <section className="dark rounded-2xl bg-background border border-primary/20 p-7 sm:p-8">
              <h2 className="text-xl font-bold text-foreground mb-2">{c.cta.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground mb-6 max-w-xl">{c.cta.body}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="/contact" className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">Book a Free Consultation</a>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-6 py-3 rounded-full text-sm font-semibold hover:bg-primary/10 transition-colors">
                  <MessageCircle className="w-4 h-4" aria-hidden /> WhatsApp
                </a>
              </div>
              {c.cta.service && (
                <a href={c.cta.service.href} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline">
                  {c.cta.service.label} <ArrowRight className="w-4 h-4" aria-hidden />
                </a>
              )}
            </section>

            <p className="text-xs text-muted-foreground leading-6">
              Sources: {c.sources} This page is general information, not advice on your own situation. English versions of UAE laws are unofficial translations.
            </p>
          </div>

          <aside className="hidden lg:block sticky top-28 space-y-8">
            <div>
              <p className="text-sm font-semibold text-foreground mb-3">On this page</p>
              <ul className="space-y-1">
                {[...c.sections.map((s) => ({ id: s.id, heading: s.heading })), { id: "faq", heading: "Questions and answers" }].map((s) => (
                  <li key={s.id}><a href={`#${s.id}`} className="block border-l-2 border-border pl-3 py-1.5 text-sm leading-snug text-muted-foreground hover:text-primary hover:border-primary transition-colors">{s.heading}</a></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <section className="mt-16 border-t border-border pt-10">
          <h2 className="text-xl font-bold text-foreground mb-5">More tools and guides</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {others.map((g) => (
              <a key={g.href} href={g.href} className="group rounded-xl border border-border bg-card px-5 py-4 hover:border-primary/50 transition-colors">
                <span className="block text-base font-semibold text-foreground group-hover:text-primary">{g.label}</span>
                <span className="mt-1 block text-sm leading-6 text-muted-foreground">{g.desc}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </SiteShell>
  );
}

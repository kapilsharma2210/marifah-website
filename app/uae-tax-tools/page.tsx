import type { Metadata } from "next";
import { SiteShell } from "@/components/site-app";
import { GUIDES, GUIDE_GROUPS } from "@/lib/guides";

const title = "Free UAE Tax Calculators & Guides | Marifah Tax Advisory";
const description = "Free UAE tax tools: Corporate Tax, VAT, penalty and freelancer calculators, an e-invoicing deadline checker, and plain guides to UAE tax and business banking.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/uae-tax-tools" },
  openGraph: { type: "website", url: "/uae-tax-tools", title, description },
};

const EXTRA = [
  { href: "/services/vat-return-filing", label: "VAT Return Due Dates", desc: "The exact deadline for each VAT period, moved for weekends and public holidays.", group: "Calculators" },
];

export default function Page() {
  const all = [...GUIDES, ...EXTRA];
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free UAE Tax Calculators and Guides",
    url: "https://www.marifahtax.com/uae-tax-tools",
    description,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: all.map((g, i) => ({ "@type": "ListItem", position: i + 1, name: g.label, url: `https://www.marifahtax.com${g.href}` })),
    },
  };
  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="border-b border-primary/10 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-10 md:pt-14">
          <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground mb-5">
            <a href="/" className="hover:text-primary">Home</a><span className="mx-1.5">/</span><span className="text-foreground">Tools &amp; Guides</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">UAE Tax Calculators and Guides</h1>
          <p className="max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Free to use, with no sign-up. Each one follows the UAE tax law in force today and links to the detail if you want to read more.
          </p>
        </div>
      </header>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {GUIDE_GROUPS.map((group) => (
          <section key={group}>
            <h2 className="text-2xl font-bold text-foreground mb-5">{group}</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {all.filter((g) => g.group === group).map((g) => (
                <a key={g.href} href={g.href} className="group rounded-2xl border border-border bg-card px-6 py-5 hover:border-primary/50 transition-colors">
                  <span className="block text-lg font-semibold text-foreground group-hover:text-primary">{g.label}</span>
                  <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">{g.desc}</span>
                </a>
              ))}
            </div>
          </section>
        ))}
        <p className="text-base text-foreground/80">
          Looking for a longer explanation? Browse the <a href="/blog" className="font-medium text-primary underline underline-offset-4">UAE tax articles</a>, or{" "}
          <a href="/contact" className="font-medium text-primary underline underline-offset-4">ask us a question</a>.
        </p>
      </div>
    </SiteShell>
  );
}

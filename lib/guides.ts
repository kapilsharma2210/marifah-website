// Standalone tools and topic pages. One list used by the "Tools & Guides" menu, the footer,
// the /uae-tax-tools page, the sitemap and the "Useful tools" box under each blog article.
// Add a page here and it appears in all of those places.

export type Guide = {
  href: string;
  /** Short name for menus. */
  label: string;
  /** One line for the cards on /uae-tax-tools and under articles. */
  desc: string;
  group: "Calculators" | "Topic guides" | "Reference";
  /** Words in an article's title or category that make this page relevant to it. */
  match: RegExp;
  /** True if the page is new here and must be added to the sitemap by lib/guides. */
  inSitemap?: boolean;
};

export const GUIDES: Guide[] = [
  {
    href: "/corporate-tax-calculator-uae",
    label: "Corporate Tax Calculator",
    desc: "Work out your 9% Corporate Tax, with Small Business Relief, losses and your filing deadline.",
    group: "Calculators",
    match: /corporate tax|loss|dividend|holding|expenses|small business|sole prop|audited|restructuring|transfer pricing|r&d/i,
    inSitemap: true,
  },
  {
    href: "/vat-calculator-uae",
    label: "VAT Calculator",
    desc: "Add 5% VAT to a price or take it out, and check whether you need to register.",
    group: "Calculators",
    match: /vat|invoice|gold|property/i,
    inSitemap: true,
  },
  {
    href: "/uae-tax-penalty-calculator",
    label: "Tax Penalty Calculator",
    desc: "Late return, late payment or late registration: see the FTA penalty for your dates.",
    group: "Calculators",
    match: /penalt|deadline|reconsideration|voluntary|missed|deregistration|late/i,
  },
  {
    href: "/e-invoicing-uae",
    label: "E-Invoicing Deadline Checker",
    desc: "Four questions to find out whether e-invoicing applies to you and from which date.",
    group: "Topic guides",
    match: /invoic/i,
    inSitemap: true,
  },
  {
    href: "/freelancer-tax-uae",
    label: "Freelancer Tax",
    desc: "Corporate Tax, VAT and e-invoicing for freelancers and sole establishments, with a calculator.",
    group: "Topic guides",
    match: /freelanc|sole prop|personal income|individual/i,
    inSitemap: true,
  },
  {
    href: "/business-bank-account-uae",
    label: "Business Bank Account",
    desc: "Find the right route for residents and non-residents, with documents and bank fees compared.",
    group: "Topic guides",
    match: /bank|aml|non-resident|ifza|dmcc/i,
    inSitemap: true,
  },
  {
    href: "/taxes-in-uae",
    label: "Taxes in the UAE",
    desc: "Every UAE tax and its rate on one page, for companies, employees, landlords and freelancers.",
    group: "Topic guides",
    match: /personal income|residency|excise|dividend|non-resident|holding|small business/i,
    inSitemap: true,
  },
  {
    href: "/fta-contact-number-uae",
    label: "FTA Contact Number",
    desc: "The FTA's phone number, email, offices and which one to use for your question.",
    group: "Reference",
    match: /emaratax|registration|reconsideration/i,
  },
  {
    href: "/uae-tax-updates",
    label: "UAE Tax Updates",
    desc: "New laws, decisions and deadlines, with links to the official source.",
    group: "Reference",
    match: /amendments|decision|update/i,
  },
];

export const GUIDE_GROUPS = ["Calculators", "Topic guides", "Reference"] as const;

/** Up to `max` tools or guides that fit an article. Always returns at least one. */
export function guidesFor(text: string, max = 3): Guide[] {
  const hits = GUIDES.filter((g) => g.match.test(text));
  return (hits.length ? hits : GUIDES.filter((g) => g.href === "/taxes-in-uae")).slice(0, max);
}

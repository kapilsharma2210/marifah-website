// Adds links inside article text. The first time an article mentions one of these topics,
// the words become a link to the page about it. The article text itself stays as written.
// At most one link per page and MAX_LINKS per article; an article never links to itself.

import type { Block } from "./article-blocks";

const MAX_LINKS = 10;

// More specific phrases come first, so "Corporate Tax return filing" wins over "Corporate Tax return".
const TOPICS: [RegExp, string][] = [
  [/who is exempt from e-invoicing(?: in the UAE)?/i, "/blog/who-is-exempt-from-e-invoicing-uae"],
  [/Corporate Tax return filing/i, "/corporate-tax-return-filing-uae"],
  [/Corporate Tax registration deadline/i, "/blog/corporate-tax-registration-deadline-uae"],
  [/Corporate Tax registration/i, "/services/corporate-tax-registration"],
  [/Corporate Tax deregistration/i, "/blog/corporate-tax-deregistration-in-the-uae-deadline-steps-and-penalty"],
  [/Corporate Tax returns?/i, "/blog/uae-corporate-tax-return-filing-step-by-step"],
  [/VAT return filing/i, "/services/vat-return-filing"],
  [/VAT deregistration/i, "/blog/vat-deregistration-in-the-uae-deadlines-penalties-and-steps"],
  [/VAT registration/i, "/blog/vat-registration-requirements-uae"],
  [/register for VAT/i, "/blog/vat-registration-requirements-uae"],
  [/VAT returns?/i, "/blog/how-to-file-vat-return-uae-step-by-step"],
  [/VAT refunds?/i, "/blog/vat-refunds-in-the-uae-how-to-claim-back-excess-input-tax"],
  [/Small Business Relief/i, "/blog/small-business-relief-uae-who-qualifies-and-how-to-elect-it"],
  [/Tax Residency Certificate/i, "/blog/uae-tax-residency-certificate-trc-rules-documents-and-fees"],
  [/Qualifying Free Zone Persons?/i, "/blog/qualifying-free-zone-person-checklist-de-minimis-uae"],
  [/participation exemption/i, "/blog/uae-corporate-tax-dividends-capital-gains-participation-exemption"],
  [/reverse charge/i, "/blog/uae-vat-reverse-charge-imported-services"],
  [/voluntary disclosures?/i, "/blog/voluntary-disclosure-uae-correcting-vat-and-corporate-tax-errors"],
  [/transfer pricing/i, "/blog/transfer-pricing-in-the-uae-for-smes-related-parties-and-disclosure"],
  [/reconsideration request/i, "/blog/fta-reconsideration-request-uae"],
  [/bad debt relief/i, "/blog/vat-bad-debt-relief-uae"],
  [/permanent establishment/i, "/blog/uae-corporate-tax-non-residents-permanent-establishment-nexus"],
  [/audited financial statements/i, "/blog/audited-financial-statements-corporate-tax-uae"],
  [/(?:simplified )?tax invoices?/i, "/blog/uae-tax-invoice-requirements-full-simplified"],
  [/e-invoicing/i, "/e-invoicing-uae"],
  [/tax losses/i, "/blog/uae-corporate-tax-losses-carry-forward-transfer"],
  [/holding compan(?:y|ies)/i, "/blog/uae-corporate-tax-holding-companies"],
  [/(?:tax groups?|VAT groups?)/i, "/blog/tax-groups-uae-vat-corporate-tax"],
  [/goAML/, "/blog/aml-compliance-uae-goaml-registration-dnfbp"],
  [/freelancers?/i, "/freelancer-tax-uae"],
  [/sole (?:establishments?|proprietorships?)/i, "/blog/sole-proprietorship-tax-uae-corporate-tax-vat"],
  [/zero-rated/i, "/blog/difference-between-vat-exempt-and-zero-rated-in-uae"],
  [/(?:non-deductible|not deductible)/i, "/blog/deductible-non-deductible-expenses-uae-corporate-tax"],
  [/late (?:payment|registration|filing) penalt(?:y|ies)/i, "/uae-tax-penalty-calculator"],
  [/\bIFRS\b(?! for)/, "/blog/ifrs-in-uae-accounting-standards"],
  [/EmaraTax/, "/blog/how-to-open-emaratax-account-uae-step-by-step"],
  [/(?:business|company) bank account/i, "/business-bank-account-uae"],
  [/9% on (?:taxable income|profit|the rest|anything)[^.,;]{0,20}/i, "/corporate-tax-calculator-uae"],
  [/5% VAT/i, "/vat-calculator-uae"],
];

const hasLink = (s: string) => s.includes("](");

export function addInlineLinks(blocks: Block[], selfHref: string): Block[] {
  const used = new Set<string>([selfHref]);
  let count = 0;

  // One new link per paragraph keeps the text easy to read.
  const link = (text: string): string => {
    if (count >= MAX_LINKS || !text || hasLink(text) || text.length < 40) return text;
    for (const [re, href] of TOPICS) {
      if (used.has(href)) continue;
      const m = re.exec(text);
      if (!m) continue;
      // Whole words only.
      const before = text[m.index - 1];
      const after = text[m.index + m[0].length];
      if ((before && /[\w-]/.test(before)) || (after && /[\w-]/.test(after))) continue;
      used.add(href);
      count++;
      return `${text.slice(0, m.index)}[${m[0]}](${href})${text.slice(m.index + m[0].length)}`;
    }
    return text;
  };

  return blocks.map((b): Block => {
    switch (b.kind) {
      case "text":
        return { ...b, paragraphs: b.paragraphs.map(link) };
      case "list":
        return { ...b, items: b.items.map(link) };
      case "table":
        return { ...b, rows: b.rows.map(([l, v]) => [l, link(v)] as [string, string]) };
      case "steps":
        return { ...b, steps: b.steps.map((s) => ({ ...s, paragraphs: s.paragraphs.map(link) })) };
      case "faq":
        return { ...b, items: b.items.map((q) => ({ ...q, body: link(q.body) })) };
      default:
        return b;
    }
  });
}

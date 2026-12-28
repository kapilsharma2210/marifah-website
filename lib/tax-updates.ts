// UAE tax updates feed shown on /uae-tax-updates (and the latest three on the homepage).
//
// HOW TO ADD AN UPDATE: add an object at the top of UPDATES (newest first) and change LAST_REVIEWED.
// Give it a `short` headline too: the newest one appears in the homepage hero.
// Only add changes confirmed by an official source (tax.gov.ae, mof.gov.ae, uaelegislation.gov.ae,
// a customs authority) or, failing that, by two reputable advisers. Always include a source link.

import { slugify } from "./blog-data";

export const LAST_REVIEWED = "2026-12-28";

export type UpdateCategory = "vat" | "ct" | "excise" | "customs" | "einv" | "procedures";

export const CATEGORIES: { id: UpdateCategory; label: string }[] = [
  { id: "ct", label: "Corporate Tax" },
  { id: "vat", label: "VAT" },
  { id: "einv", label: "E-Invoicing" },
  { id: "excise", label: "Excise Tax" },
  { id: "customs", label: "Customs" },
  { id: "procedures", label: "Penalties & Procedures" },
];

export type UpdateKind =
  | "Federal Decree-Law" | "Cabinet Decision" | "Ministerial Decision" | "FTA Decision"
  | "Public Clarification" | "FTA Directive" | "Deadline" | "Announcement" | "Customs Notice";

export type TaxUpdate = {
  id: string;
  /** Date the change was issued, published or announced (YYYY-MM-DD). Used for ordering. */
  date: string;
  /** When it takes effect, if different from `date` (YYYY-MM-DD). */
  effective?: string;
  category: UpdateCategory;
  kind: UpdateKind;
  title: string;
  /** Optional short headline (about 60 characters) for the homepage "latest update" strip. */
  short?: string;
  summary: string;
  /** Who should act, in one line. */
  whoIsAffected?: string;
  sources: { label: string; url: string }[];
  /** A Marifah guide or tool that explains it further. */
  related?: { label: string; href: string };
};

const blog = (title: string) => `/blog/${slugify(title)}`;
const FTA_CT = "https://tax.gov.ae/en/legislation/corporate.tax.aspx";
const FTA_VAT = "https://tax.gov.ae/en/legislation/vat.legislation.aspx";
const EINV_GUIDE = { label: "Our e-invoicing guide", href: blog("E-Invoicing in the UAE: Deadlines, Requirements and Penalties") };

export const UPDATES: TaxUpdate[] = [
  // ── Upcoming deadlines ──
  {
    id: "toptax-first-return-deadline", date: "2027-06-30", category: "ct", kind: "Deadline",
    title: "First Top-up Tax returns due 30 June 2027 for groups with a 31 December 2025 year-end",
    short: "Top-up Tax: first returns due 30 June 2027 (Dec 2025 year-ends)",
    summary: "Cabinet Decision No. 194 of 2026 sets the filing deadlines for the UAE Domestic Minimum Top-up Tax. The Top-up Tax return and the Pillar Two information return are due 15 months after the end of the financial year, but a group gets 18 months for its first transition year. For a group whose first in-scope financial year ended on 31 December 2025, that means the first returns are due by 30 June 2027. Groups with a different year-end should count 18 months from the end of their own first transition year.",
    whoIsAffected: "Members of multinational groups with revenue of EUR 750 million or more",
    sources: [
      { label: "The National – key tax changes in 2027", url: "https://www.thenationalnews.com/business/economy/2026/12/25/key-tax-changes-coming-up-in-the-uae-in-2027/" },
      { label: "RegFollower", url: "https://regfollower.com/uae-amends-pillar-two-filing-deadlines-registration-requirements-compliance-obligations/" },
      { label: "Ministry of Finance – legislation", url: "https://mof.gov.ae/en/financial-legislation/" },
    ],
  },
  {
    id: "einv-phase-2", date: "2027-03-31", effective: "2027-07-01", category: "einv", kind: "Deadline",
    title: "E-invoicing Phase 2: appoint an Accredited Service Provider by 31 March 2027",
    summary: "Businesses with revenue below AED 50 million must appoint an Accredited Service Provider (ASP) by 31 March 2027 and start issuing e-invoices from 1 July 2027.",
    whoIsAffected: "All other VAT-registered and in-scope businesses",
    sources: [{ label: "Ministry of Finance – legislation", url: "https://mof.gov.ae/en/financial-legislation/" }],
    related: EINV_GUIDE,
  },
  {
    id: "einv-phase-1-golive", date: "2027-01-01", category: "einv", kind: "Deadline",
    title: "E-invoicing goes live for businesses with revenue of AED 50 million or more",
    summary: "From 1 January 2027, businesses with revenue of AED 50 million or more must issue and receive invoices through the UAE e-invoicing system via their Accredited Service Provider.",
    whoIsAffected: "Businesses with revenue of AED 50 million or more",
    sources: [{ label: "Ministry of Finance – legislation", url: "https://mof.gov.ae/en/financial-legislation/" }],
    related: EINV_GUIDE,
  },
  {
    id: "vat-old-credits-deadline", date: "2026-12-31", category: "procedures", kind: "Deadline",
    title: "Last day to claim old VAT credit balances under the transitional rule",
    summary: "Under Federal Decree-Law No. 17 of 2025, refunds of excess input tax are limited to five years. If your five-year period had expired by 1 January 2026, or expires during 2026, you have until 31 December 2026 to request the refund.",
    whoIsAffected: "Businesses with VAT credit balances from 2021 or earlier",
    sources: [{ label: "Ministry of Finance announcement", url: "https://mof.gov.ae/en/news/ministry-of-finance-to-implement-amendments-to-the-tax-procedures-law-starting-early-2026/" }],
    related: { label: "Our guide to the 31 December 2026 deadline", href: "/blog/uae-vat-credit-balance-deadline-31-december-2026" },
  },
  {
    id: "dubai-customs-fine-reduction-deadline", date: "2026-12-31", category: "customs", kind: "Deadline",
    title: "Last day to apply for the 80% cut on old Dubai Customs fines",
    short: "Dubai Customs: apply for 80% off old fines by 31 December",
    summary: "Under Dubai Customs Notice No. 15/2026, businesses can ask for an 80% reduction on eligible customs fines issued before 28 February 2026. Applications close on 31 December 2026. Only the fine is reduced: customs duty, service fees and other charges are not, fines already paid do not qualify, and cases before a court or other authority are excluded unless approved. The reduction is confirmed only once you pay the remaining 20% and any other amounts you owe (in exceptional cases the 20% can be paid in instalments by 30 June 2027). It cannot be combined with a settlement under Article 151 of the GCC Common Customs Law.",
    whoIsAffected: "Importers, exporters and clearing agents with unpaid Dubai Customs fines issued before 28 February 2026",
    sources: [
      { label: "Deloitte summary", url: "https://www.deloitte.com/middle-east/en/services/tax/perspectives/uae-80-percent-reduction-on-eligible-customs-case-fines.html" },
      { label: "Gulf News", url: "https://gulfnews.com/uae/dubai-customs-unveils-duty-instalment-plan-80-cut-on-eligible-fines-to-boost-trade-1.500589166" },
      { label: "Al Tamimi & Co", url: "https://www.tamimi.com/law-update/the-transport-and-insurance-issue-2026/articles/dubai-customs-80-fine-reduction-scheme-requirements-and-practical-considerations/" },
    ],
  },
  {
    id: "ct-march-ye-deadline", date: "2026-12-31", category: "ct", kind: "Deadline",
    title: "Corporate Tax returns due for financial years ending 31 March 2026",
    summary: "Returns and payment are due within 9 months of the end of the tax period. For a year ending 31 March 2026, the deadline is 31 December 2026. A late return costs AED 500 for the first month, even if only one day late.",
    whoIsAffected: "Companies with a 31 March year-end",
    sources: [{ label: "FTA – Corporate Tax legislation", url: FTA_CT }],
    related: { label: "Check a late-filing penalty", href: "/uae-tax-penalty-calculator" },
  },
  {
    id: "toptax-registration-deadline", date: "2026-11-30", category: "ct", kind: "Deadline",
    title: "Top-up Tax registration deadline for large multinational groups",
    summary: "Under FTA Decision No. 12 of 2026, entities whose first in-scope financial year ended before 30 April 2026 must register for the Domestic Minimum Top-up Tax by 30 November 2026.",
    whoIsAffected: "Members of multinational groups with revenue of EUR 750 million or more",
    sources: [{ label: "FTA – Corporate Tax legislation", url: FTA_CT }, { label: "Baker McKenzie MENA tax update (Q3 2026)", url: "https://www.bakermckenzie.com/-/media/files/insight/publications/2026/10/mena_quarterly-tax-update_july-2026--september-2026.pdf" }],
  },

  // ── Published changes ──
  {
    id: "cd-194-2026", date: "2026-12-23", category: "ct", kind: "Cabinet Decision",
    title: "Top-up Tax rules simplified: Cabinet Decision No. 194 of 2026",
    short: "Top-up Tax: new safe harbours for large multinational groups",
    summary: "The Ministry of Finance has announced Cabinet Decision No. 194 of 2026, which amends the UAE Domestic Minimum Top-up Tax rules (Cabinet Decision No. 142 of 2024). It brings in the OECD 'Side-by-Side Package' agreed in January 2026. There are three main changes. A new Simplified ETR Safe Harbour lets eligible groups avoid the detailed Top-up Tax calculations if they meet the conditions. The Transitional Country-by-Country Reporting (CbCR) Safe Harbour is extended by one year, to financial years starting on or before 31 December 2027 (it previously ended with years starting on or before 31 December 2026). A new safe harbour gives better treatment to certain tax incentives linked to real business activity, such as incentives based on spending or output. The 15% minimum rate does not change. It also sets filing deadlines: returns are due 15 months after the financial year ends, or 18 months for a group's first transition year. Check the decision text for the exact conditions and start dates of each safe harbour.",
    whoIsAffected: "Members of multinational groups with revenue of EUR 750 million or more",
    sources: [
      { label: "Gulf News", url: "https://gulfnews.com/business/tax-news/uae-simplifies-minimum-tax-rules-for-multinational-companies-1.500793842" },
      { label: "Ministry of Finance announcement (republished)", url: "https://mid-east.info/ministry-of-finance-announces-amendments-to-cabinet-decision-on-top-up-tax-for-multinational-enterprises/" },
      { label: "Economy Middle East", url: "https://economymiddleeast.com/news/uae-simplifies-top-up-tax-rules-for-multinational-enterprises-to-ease-compliance/" },
      { label: "Ministry of Finance – legislation", url: "https://mof.gov.ae/en/financial-legislation/" },
    ],
  },
  {
    id: "md-269-2026", date: "2026-12-21", category: "einv", kind: "Ministerial Decision",
    title: "More transactions left out of e-invoicing: Ministerial Decision No. 269 of 2026",
    short: "E-invoicing: board duties and small imports now excluded",
    summary: "The Ministry of Finance has amended the list of transactions that do not need e-invoices (Ministerial Decision No. 243 of 2025). Three new exclusions are added. First, work a board member does for a board of directors or its committees, in a government entity or a private company; their other services are not covered. Second, business transactions by an individual who is not a taxable person for VAT. Third, imports handled by a VAT-registered import agent (including the agent's fees) where the customs value is AED 1,000 or less and the goods clear customs by 30 June 2027. The earlier exclusions stay, including the 24-month break for transactions inside a VAT group from 1 January 2027. The change affects e-invoicing only: VAT and customs duty still apply as before. The decision takes effect when published in the Official Gazette.",
    whoIsAffected: "Board members, individuals not registered for VAT, import agents and e-commerce importers of low-value goods",
    sources: [
      { label: "Ministry of Finance – Ministerial Decision No. 269 of 2026 (PDF)", url: "https://mof.gov.ae/wp-content/uploads/2026/12/Ministerial-Decision-No.-269-of-2026-amending-MD-No.-243-of-2025-En.pdf" },
      { label: "Gulf News", url: "https://gulfnews.com/business/tax-news/uae-revises-e-invoicing-rules-excludes-more-transactions-1.500791616" },
      { label: "Emirates 24|7 (WAM)", url: "https://www.emirates247.com/business/ministry-of-finance-issues-decision-to-amend-electronic-invoicing-system-provisions-to-address-specific-business-scenarios/9041" },
    ],
    related: EINV_GUIDE,
  },
  {
    id: "tpl-amendment-dec-2026", date: "2026-12-11", effective: "2026-11-10", category: "procedures", kind: "Federal Decree-Law",
    title: "Tax Procedures Law amended: corrections, faster audits and penalty settlements",
    short: "Tax Procedures Law amended: audits, disclosures, penalty deals",
    summary: "Federal Decree-Law No. 15 of 2026 amends the Tax Procedures Law (Federal Decree-Law No. 28 of 2022), with effect from 10 November 2026. A voluntary disclosure to correct a return that overstated your tax is still optional, but it can no longer reduce tax already fixed in an FTA assessment for that return. The FTA must amend an estimated assessment if new information that affects it comes up within six months of issue. Auditors may apply a tax treatment despite missing or defective documents if other evidence shows the conditions are met, and the FTA may accept late documents when it reviews a reconsideration request. The FTA may hold a refund while it verifies the claim, if it has serious grounds. It can also settle penalties under appeal in court before a final judgment, with court ratification; a Cabinet Decision will set the conditions. News reports mentioned five business days to pay overdue tax, but the FTA's published English text (Article 40) still gives a notice of 20 business days before an enforceable payment decision.",
    whoIsAffected: "All taxpayers, especially those under audit, with an estimated assessment, or disputing penalties",
    sources: [
      { label: "WAM", url: "https://www.wam.ae/en/article/c3p58mu-uae-government-issues-federal-decree-law-amending" },
      { label: "The National", url: "https://www.thenationalnews.com/business/economy/2026/12/11/uae-amends-tax-procedures-law-to-speed-up-audits-and-allow-penalty-settlements/" },
      { label: "Gulf News", url: "https://gulfnews.com/business/new-uae-tax-rules-give-defaulters-five-business-days-to-pay-1.500780179" },
      { label: "FTA – Tax Procedures legislation (updated consolidated text)", url: "https://tax.gov.ae/en/legislation/tax.procedures.aspx" },
    ],
    related: { label: "Our guide to the Tax Procedures Law amendments", href: "/blog/uae-tax-procedures-law-amendments-november-2026" },
  },
  {
    id: "tpgpc1-dec-2026", date: "2026-12-11", category: "procedures", kind: "Announcement",
    title: "Private clarifications now cover Top-up Tax questions (updated guide TPGPC1)",
    short: "FTA private clarifications now cover Top-up Tax matters",
    summary: "The FTA has published a new edition of its Private Clarifications guide (TPGPC1), replacing the July 2026 version. You can now ask the FTA for a private clarification on substantive Top-up Tax (Pillar Two) questions, not only registration. Applicants generally need to be registered for Top-up Tax; where a group has appointed a designated filing entity, only that entity can apply for the members it represents. Applications go through EmaraTax with a cover letter setting out the facts and your analysis. The fee is AED 1,500 for one tax type or AED 2,250 for more than one. A clarification applies only to the applicant and the facts given.",
    whoIsAffected: "Members of large multinational groups in scope of Top-up Tax, and their tax advisers",
    sources: [
      { label: "FTA – Corporate Tax guides and clarifications", url: "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.guides.references.aspx" },
      { label: "RegFollower", url: "https://regfollower.com/uae-fta-revises-private-clarifications-guide-to-cover-substantive-pillar-two-top-up-tax-matters/" },
    ],
  },
  {
    id: "ttggle1", date: "2026-12-09", category: "ct", kind: "Announcement",
    title: "New FTA guide on Top-up Tax for government entities (TTGGLE1)",
    short: "FTA guide: when government entities are outside Top-up Tax",
    summary: "The FTA has published its first Top-up Tax guide for government entities (TTGGLE1). It explains when a government body, or a company it owns, counts as an 'Excluded Entity' that does not pay Top-up Tax or file its own returns. Government ownership alone is not enough: the body must mainly carry out government functions or manage government assets, must not run a trade or business, and must meet conditions on accountability, reporting and use of profits. Being exempt from Corporate Tax does not automatically mean the entity is excluded, so it must check the conditions itself. Excluded entities still count towards the group's EUR 750 million revenue threshold and must appear in the group's information return. The guide does not change the law.",
    whoIsAffected: "Government bodies, state-owned companies and their subsidiaries that belong to large groups",
    sources: [
      { label: "FTA – Corporate Tax guides and clarifications", url: "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.guides.references.aspx" },
      { label: "RegFollower", url: "https://regfollower.com/uae-fta-clarifies-qdmtt-exclusion-for-governmental-entities/" },
    ],
  },
  {
    id: "md-256-2026", date: "2026-12-09", effective: "2027-01-01", category: "vat", kind: "Ministerial Decision",
    title: "Cash payments and input VAT: Ministerial Decision No. 256 of 2026",
    short: "Input VAT limited on cash purchases over AED 100,000 from 2027",
    summary: "From 1 January 2027, you cannot recover input VAT on a purchase paid (or meant to be paid) in cash if that purchase is over AED 100,000, or if your cash-paid purchases go over AED 1 million in any 12 months in a row. Cash means banknotes, coins and any payment that cannot be traced through a licensed bank or financial institution. Splitting a purchase, invoice or payment to stay under the limits is not allowed, and you must show the FTA how you paid if asked. Cash is not banned; the rule only affects VAT recovery. It applies to supplies made on or after 1 January 2027.",
    whoIsAffected: "VAT-registered businesses that pay suppliers in cash",
    sources: [
      { label: "Ministry of Finance – legislation (Ministerial Decision No. 256 of 2026)", url: "https://mof.gov.ae/en/financial-legislation/" },
      { label: "WAM", url: "https://www.wam.ae/en/article/c3nydub-ministry-finance-issues-decision-setting-out" },
      { label: "Gulf News", url: "https://gulfnews.com/business/tax-news/uae-sets-dh100000-cash-payment-limit-for-vat-recovery-for-businesses-1.500777234" },
    ],
  },
  {
    id: "ctp013", date: "2026-11-27", category: "ct", kind: "Public Clarification",
    title: "Moving tax losses between group companies: the 75% ownership test (CTP013)",
    short: "FTA explains the 75% ownership test for transferring tax losses",
    summary: "A company can pass its unused Corporate Tax losses to another UAE company only if the same person owns at least 75% of both, directly or indirectly (Article 38(1)(c) of the Corporate Tax Law). This FTA clarification explains how that test works in practice, including who can count as the common owner and how indirect holdings are looked at. Check your group structure against it before using another company's losses.",
    whoIsAffected: "Groups planning to use one company's tax losses against another company's profits",
    sources: [
      { label: "FTA – Corporate Tax guides and clarifications", url: "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.guides.references.aspx" },
      { label: "FTA – CTP013 (PDF)", url: "https://tax.gov.ae//Datafolder/Files/Pdf/2026/Guide/CTP013.pdf" },
    ],
  },
  {
    id: "ctp014", date: "2026-11-27", category: "ct", kind: "Public Clarification",
    title: "How long the 75% ownership must last for a tax loss transfer (CTP014)",
    short: "FTA explains how long ownership must last for loss transfers",
    summary: "The 75% common ownership must be in place from the start of the tax period in which the loss arose until the end of the period in which the loss is used (Article 38(1)(d) of the Corporate Tax Law). This FTA clarification explains how to apply that continuity rule, including for companies set up part-way through. If the ownership drops below 75% at any point in that window, the loss cannot be transferred.",
    whoIsAffected: "Groups with tax losses, especially after restructurings, share sales or new incorporations",
    sources: [
      { label: "FTA – Corporate Tax guides and clarifications", url: "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.guides.references.aspx" },
      { label: "FTA – CTP014 (PDF)", url: "https://tax.gov.ae//Datafolder/Files/Pdf/2026/Guide/CTP014.pdf" },
    ],
  },
  {
    id: "einv-guidelines-v2-1", date: "2026-11-25", category: "einv", kind: "Announcement",
    title: "E-invoicing Guidelines updated to version 2.1",
    short: "Ministry of Finance updates e-invoicing guidelines (v2.1)",
    summary: "The Ministry of Finance has published version 2.1 of the Electronic Invoicing Guidelines. Main changes: invoices made up only of exempt or out-of-scope supplies now use code 480 (and their credit notes code 81); buyer identification rules are clearer, and foreign buyers can use their home-country registration number; a foreign buyer alone no longer makes a sale an export; new guidance on retention credit notes; and every reverse-charge invoice line must carry a product code (GTIN). The go-live date of 1 January 2027 for large businesses is unchanged. Ask your service provider to confirm their system follows v2.1.",
    whoIsAffected: "Businesses preparing for e-invoicing, and their service providers",
    sources: [
      { label: "Alvarez & Marsal tax alert", url: "https://www.alvarezandmarsal.com/thought-leadership/middle-east-tax-alert-uae-e-invoicing-guidelines-v2-1-the-changes-that-matter-for-business" },
      { label: "Comarch summary", url: "https://www.comarch.com/trade-and-services/data-management/legal-regulation-changes/united-arab-emirates-updates-e-invoicing-guidelines-ahead-of-2027-mandate/" },
    ],
    related: EINV_GUIDE,
  },
  {
    id: "fta-directive-2026-07", date: "2026-11-19", category: "vat", kind: "FTA Directive",
    title: "VAT on registered Musataha agreements: FTA Directive No. 7 of 2026",
    short: "FTA directive on VAT for registered Musataha agreements",
    summary: "The FTA has issued Directive No. 7 of 2026, which explains how VAT applies to registered Musataha agreements. A Musataha is a long-term right to build on and use land owned by someone else. Issued and published on 19 November 2026. If you grant, hold or transfer a Musataha, read the directive to check how VAT applies to your agreement.",
    whoIsAffected: "Landowners, developers and investors that grant, hold or transfer registered Musataha rights",
    sources: [{ label: "FTA – VAT legislation (Directive No. 7 of 2026)", url: FTA_VAT }],
  },
  {
    id: "fta-directive-2026-08", date: "2026-11-19", category: "vat", kind: "FTA Directive",
    title: "No tax invoice needed for each vending machine sale: FTA Directive No. 8 of 2026",
    short: "Vending machine sales: no tax invoice needed for each sale",
    summary: "Businesses selling through vending machines no longer have to issue a tax invoice for every sale, as long as they keep proper records showing what was sold, the total received, the VAT charged and the date of supply. VAT still applies to these sales. Where a third-party operator collects the cash, payment is treated as received when the operator confirms the collection, or 30 days after the collection if earlier. Issued on 19 November 2026.",
    whoIsAffected: "VAT-registered businesses that sell goods or services through vending machines",
    sources: [{ label: "FTA – VAT legislation", url: FTA_VAT }, { label: "Gulf News", url: "https://gulfnews.com/business/uae-waives-tax-invoice-requirement-for-vending-machine-sales-under-new-directive-1.500755947" }],
  },
  {
    id: "vatp048", date: "2026-11-11", category: "vat", kind: "Public Clarification",
    title: "How to check suppliers before recovering input VAT (VATP048)",
    short: "FTA guidance on checking suppliers before claiming input VAT",
    summary: "This FTA clarification explains how to apply FTA Decision No. 13 of 2026. Check a supplier when you first deal with them, and again if they have not been checked in the last 12 months: confirm their identity, trade licence and real place of business. Bigger suppliers (over AED 375,000 a year) need extra checks, such as a bank confirmation of their account. Small purchases under AED 10,000 can usually skip the per-supply checks, unless that supplier's total goes above AED 100,000 a year. Keep a written policy and records of your checks.",
    whoIsAffected: "All VAT-registered businesses that recover input VAT",
    sources: [{ label: "FTA – VAT legislation", url: FTA_VAT }, { label: "RegFollower", url: "https://regfollower.com/uae-issues-guidance-on-verifying-suppliers-before-input-tax-deduction/" }],
    related: { label: "Our supplier verification guide", href: "/blog/supplier-verification-input-vat-uae-fta-decision-13-2026" },
  },
  {
    id: "ctgtgr1", date: "2026-11-11", category: "ct", kind: "Announcement",
    title: "Updated Corporate Tax guide on Tax Groups (CTGTGR1)",
    short: "FTA updates its Corporate Tax guide on Tax Groups",
    summary: "The FTA has published a new edition of its Tax Groups guide, replacing the January 2024 version. It adds more detail on when a partnership treated as a separate taxable person can join a Tax Group, and on losses (including losses from before joining and on liquidation), interest expenses, foreign branches and foreign tax credits.",
    whoIsAffected: "Groups of UAE companies that are in, or are thinking of forming, a Corporate Tax Group",
    sources: [{ label: "FTA – Corporate Tax guides", url: "https://tax.gov.ae/en/taxes/corporate.tax/corporate.tax.guides.references.aspx" }],
  },
  {
    id: "fta-directive-2026-06", date: "2026-11-18", category: "vat", kind: "FTA Directive",
    title: "VAT on insured assets handed to the insurer after a total loss: FTA Directive 2026-06",
    short: "FTA directive on VAT when an insurer takes a written-off asset",
    summary: "The FTA has issued Directive 2026-06, which explains how VAT applies when an insured asset that is a total loss is transferred to the insurer, including the salvage that remains. Issued and published on 18 November 2026.",
    whoIsAffected: "Insurers, and VAT-registered businesses that make total-loss insurance claims",
    sources: [{ label: "FTA – VAT legislation (Directive 2026-06)", url: FTA_VAT }],
  },
  {
    id: "cd-173-2026", date: "2026-10-30", effective: "2026-10-15", category: "einv", kind: "Cabinet Decision",
    title: "New e-invoicing penalties: Cabinet Decision No. 173 of 2026 replaces No. 106 of 2025",
    short: "New e-invoicing penalties under Cabinet Decision No. 173 of 2026",
    summary: "Failing to implement e-invoicing or appoint a service provider costs AED 5,000 plus AED 5,000 a month (maximum AED 50,000 in 12 months). Each e-invoice or e-credit note not issued on time costs AED 100, up to AED 5,000 a month. Not telling your provider about data changes costs AED 250 a day, up to AED 5,000 a month.",
    whoIsAffected: "Businesses once their e-invoicing date applies",
    sources: [{ label: "The National", url: "https://www.thenationalnews.com/business/2026/11/01/uae-updates-e-invoicing-penalties-for-businesses/" }],
    related: { label: "Calculate an e-invoicing penalty", href: "/uae-tax-penalty-calculator" },
  },
  {
    id: "einv-asp-30oct", date: "2026-10-25", effective: "2026-10-30", category: "einv", kind: "Announcement",
    title: "Phase 1 e-invoicing: service provider appointment due by 30 October 2026",
    summary: "Ministerial Decision No. 66 of 2026 moved the deadline for businesses with revenue of AED 50 million or more to appoint an Accredited Service Provider from 31 July to 30 October 2026. The go-live date of 1 January 2027 did not change, which the FTA restated on 25 October 2026.",
    whoIsAffected: "Businesses with revenue of AED 50 million or more",
    sources: [{ label: "Ministry of Finance – legislation", url: "https://mof.gov.ae/en/financial-legislation/" }],
    related: EINV_GUIDE,
  },
  {
    id: "md-197-2026", date: "2026-10-19", effective: "2026-10-01", category: "einv", kind: "Ministerial Decision",
    title: "E-invoicing rules eased: Ministerial Decision No. 197 of 2026",
    summary: "Transactions between members of the same VAT Tax Group are left out of e-invoicing for 24 months from 1 January 2027. E-invoices and related data no longer have to be stored inside the UAE, as long as they are kept for the required period and shown to the FTA on request. The rule to report a system failure to the FTA within two business days has been removed.",
    whoIsAffected: "Businesses preparing for e-invoicing, especially members of VAT groups",
    sources: [{ label: "Ministry of Finance announcement", url: "https://mof.gov.ae/en/news/ministry-of-finance-amends-electronic-invoicing-regulations-to-ease-the-burden-on-businesses/" }, { label: "The National", url: "https://thenationalnews.com/business/2026/10/19/uae-amends-e-invoicing-regulations-as-implementation-deadline-draws-closer" }],
    related: EINV_GUIDE,
  },
  {
    id: "fta-17-2026", date: "2026-09-28", effective: "2026-10-01", category: "vat", kind: "FTA Decision",
    title: "Input VAT on employee expenses: FTA Decision No. 17 of 2026",
    summary: "Sets the cases and conditions for recovering input VAT on goods and services provided to employees, such as transport, accommodation and parking. Issued on 9 September 2026 and published on 28 September 2026.",
    whoIsAffected: "VAT-registered employers",
    sources: [{ label: "FTA – Decision No. 17 of 2026", url: "https://tax.gov.ae/en/legislation/fta-decision-no-17-of-2026.aspx" }],
  },
  {
    id: "fta-15-2026", date: "2026-09-15", effective: "2026-09-15", category: "ct", kind: "FTA Decision",
    title: "Corporate Tax exemption applications: FTA Decision No. 15 of 2026",
    summary: "Replaces FTA Decision No. 7 of 2023. The standard deadline to apply for exemption from Corporate Tax is extended from 60 to 90 business days after the end of the tax period, with transitional deadlines of 31 October and 31 December 2026 for certain entities.",
    whoIsAffected: "Exempt persons such as qualifying funds, pension funds and certain government-owned entities",
    sources: [{ label: "FTA – Corporate Tax legislation", url: FTA_CT }, { label: "Deloitte summary", url: "https://www.deloitte.com/middle-east/en/services/tax/perspectives/fta-issues-new-decision-on-provisions-regarding-exemption-from-corporate-tax.html" }],
  },
  {
    id: "cd-149-2026", date: "2026-09-10", effective: "2026-10-01", category: "vat", kind: "Cabinet Decision",
    title: "Amended VAT Executive Regulation (Cabinet Decision No. 149 of 2026)",
    summary: "Updates the VAT rules on composite supplies, employee costs, healthcare goods, cash payments, the profit margin scheme and capital assets. Most changes apply from 1 October 2026; the new input tax apportionment rules apply from the first tax year starting after 1 October 2027.",
    whoIsAffected: "All VAT-registered businesses",
    sources: [{ label: "FTA – VAT legislation", url: FTA_VAT }],
  },
  {
    id: "vatp046", date: "2026-09-04", category: "vat", kind: "Public Clarification",
    title: "VAT Public Clarification VATP046 on the 2025 VAT amendments",
    summary: "Explains the recent VAT law changes, including the definition of a non-resident, when an electronic document counts as a valid tax invoice, and the five-year limit on refunds.",
    sources: [{ label: "FTA – VAT legislation", url: FTA_VAT }],
  },
  {
    id: "vatp045", date: "2026-08-26", effective: "2026-01-01", category: "vat", kind: "Public Clarification",
    title: "No more self-invoicing on imports of Concerned Goods (VATP045)",
    summary: "From 1 January 2026, businesses no longer need to issue a self-invoice for imports of Concerned Goods under the reverse charge. Supporting documents are still needed to recover the input tax.",
    whoIsAffected: "Importers of Concerned Goods (such as gold and electronics)",
    sources: [{ label: "FTA – VAT legislation", url: FTA_VAT }],
  },
  {
    id: "fta-13-2026", date: "2026-08-20", effective: "2026-10-01", category: "vat", kind: "FTA Decision",
    title: "Due diligence on suppliers before recovering input VAT: FTA Decision No. 13 of 2026",
    summary: "Sets the measures, procedures and conditions businesses must follow to verify that their purchases are genuine before deducting input tax. It supports the 2026 rule allowing the FTA to deny input tax linked to tax evasion the buyer knew or should have known about.",
    whoIsAffected: "All VAT-registered businesses, especially in high-risk sectors",
    sources: [{ label: "FTA – VAT legislation", url: FTA_VAT }],
    related: { label: "Our supplier verification guide", href: "/blog/supplier-verification-input-vat-uae-fta-decision-13-2026" },
  },
  {
    id: "cd-137-2026", date: "2026-08-06", effective: "2026-09-01", category: "excise", kind: "Cabinet Decision",
    title: "Minimum excise price for vape liquids: AED 1 per millilitre",
    summary: "Cabinet Decision No. 137 of 2026 sets a minimum excise price of AED 1 per ml for liquids used in electronic smoking devices, from 1 September 2026. The 100% excise rate applies to that price, so a 60 ml bottle carries at least AED 60 of excise tax.",
    whoIsAffected: "Importers, producers and stockpilers of e-liquids",
    sources: [{ label: "Cabinet Decision No. 137 of 2026 (MoF)", url: "https://mof.gov.ae/wp-content/uploads/2026/08/Cabinet-Decision-No.137-of-2026-on-Excise-Price-for-Tobacco-Products-and-Liquids-used-in-Electronic-Smoking-Devices-and-Tools_17082026.pdf" }, { label: "The National", url: "https://www.thenationalnews.com/news/uae/2026/08/06/uae-to-introduce-minimum-taxation-price-for-e-cigarette-and-vape-liquids-from-september-1/" }],
  },
  {
    id: "fta-12-2026", date: "2026-08-04", category: "ct", kind: "FTA Decision",
    title: "Top-up Tax registration and deregistration timelines: FTA Decision No. 12 of 2026",
    summary: "Sets when large multinational groups must register for, update and deregister from the Domestic Minimum Top-up Tax (the 15% minimum tax), alongside the new registration service in EmaraTax.",
    whoIsAffected: "Members of multinational groups with revenue of EUR 750 million or more",
    sources: [{ label: "FTA – Corporate Tax legislation", url: FTA_CT }],
  },
  {
    id: "md-131-2026", date: "2026-07-29", category: "ct", kind: "Ministerial Decision",
    title: "Small Business Relief extended to 31 December 2029",
    summary: "Ministerial Decision No. 131 of 2026 extends Small Business Relief to tax periods ending on or before 31 December 2029. The AED 3 million revenue limit is unchanged, and Qualifying Free Zone Persons and large multinational group members still cannot use it.",
    whoIsAffected: "Resident businesses with revenue of AED 3 million or less",
    sources: [{ label: "Farahat & Co summary", url: "https://farahatco.com/blog/uae-extends-small-business-relief-until-31-december-2029-under-ministerial-decision-no-131-of-2026/" }, { label: "Baker McKenzie MENA tax update (Q3 2026)", url: "https://www.bakermckenzie.com/-/media/files/insight/publications/2026/10/mena_quarterly-tax-update_july-2026--september-2026.pdf" }],
    related: { label: "Our Small Business Relief guide", href: blog("Small Business Relief UAE — Who Qualifies and How to Elect It") },
  },
  {
    id: "ctp011", date: "2026-07-15", category: "ct", kind: "Public Clarification",
    title: "Transfer pricing: documenting downward adjustments (CTP011)",
    summary: "Sets out the documents needed to support a downward transfer pricing adjustment, including benchmarking and matching adjustments by the related party.",
    whoIsAffected: "Businesses with related-party transactions",
    sources: [{ label: "FTA – Corporate Tax legislation", url: FTA_CT }],
  },
  {
    id: "fta-6-2026", date: "2026-07-14", effective: "2026-01-01", category: "ct", kind: "FTA Decision",
    title: "Extra compliance step for free zone distributors: FTA Decision No. 6 of 2026",
    summary: "Qualifying Free Zone Persons that distribute goods in or from a Designated Zone need an agreed-upon procedures report from a UAE-licensed auditor, due 30 days after the Corporate Tax return deadline. Applies to tax periods starting on or after 1 January 2026.",
    whoIsAffected: "Free zone companies claiming the 0% rate on distribution income",
    sources: [{ label: "FTA – Corporate Tax legislation", url: FTA_CT }],
  },
  {
    id: "einv-pilot", date: "2026-07-01", category: "einv", kind: "Announcement",
    title: "E-invoicing pilot and voluntary adoption begin",
    summary: "A pilot with a taxpayer working group selected by the Ministry of Finance started on 1 July 2026, and any business meeting the requirements may adopt e-invoicing voluntarily from that date.",
    sources: [{ label: "Ministry of Finance – legislation", url: "https://mof.gov.ae/en/financial-legislation/" }],
    related: EINV_GUIDE,
  },
  {
    id: "cd-129-2025", date: "2026-04-14", category: "procedures", kind: "Cabinet Decision",
    title: "New VAT and Excise penalties in force (Cabinet Decision No. 129 of 2025)",
    summary: "Late payment is now 14% a year charged monthly instead of 2% + 4% + 1% a day. Voluntary disclosures cost 1% a month instead of 5%–40%, an error found after an audit notice is 15% plus 1% a month, and an incorrect return is AED 500.",
    whoIsAffected: "VAT and Excise Tax registrants",
    sources: [{ label: "FTA announcement", url: "https://tax.gov.ae/en/media.centre/news/federal.tax.authority.announces.entry.into.force.of.the.decision.amending.administrative.penalties.imposed.for.violations.of.tax.legislation.and.calls.on.registrants.to.benefit.from.the.advantages.of.the.new.decision.aspx" }],
    related: { label: "Our UAE tax penalties guide", href: "/blog/uae-tax-penalties-2026-every-fta-fine-explained-and-what-changed-on-14-april" },
  },
  {
    id: "rd-tax-credit-2026", date: "2026-03-18", effective: "2026-01-01", category: "ct", kind: "Ministerial Decision",
    title: "Research and development (R&D) tax credit: Ministerial Decision No. 24 of 2026",
    summary: "Businesses can claim a tax credit of 15%, 35% or 50% of qualifying R&D spending, depending on how much they spend and how many R&D staff they have. Qualifying spending is capped at AED 5 million per tax period, so the largest credit is AED 2 million. The credit is non-refundable and is set against Corporate Tax or Top-up Tax. Each project needs pre-approval from the Emirates Research and Development Council and at least AED 500,000 of qualifying spending per tax period. It is not available if you elect Small Business Relief. Applies to tax periods starting on or after 1 January 2026.",
    whoIsAffected: "Companies that carry out qualifying R&D activities",
    sources: [
      { label: "Cabinet Decision No. 215 of 2025 (MoF)", url: "https://mof.gov.ae/wp-content/uploads/2026/03/Cabinet-Decision-No.-215-of-2025-on-Research-Development-Tax-Credit-en.pdf" },
      { label: "Ministerial Decision No. 24 of 2026 (MoF)", url: "https://mof.gov.ae/wp-content/uploads/2026/03/Ministerial-Decision-No.-24-of-2026-on-the-Implementation-of-Certain-Provisions-of-Cabinet-Decision-No.-215-of-2025-on-Research-Development-Tax-Credit-en.pdf" },
      { label: "Ministry of Finance announcement", url: "https://mof.gov.ae/en/news/uae-launches-phase-1-of-research-and-development-tax-incentives-programme/" },
    ],
  },
  {
    id: "fdl-16-2025", date: "2026-01-01", category: "vat", kind: "Federal Decree-Law",
    title: "VAT law amendments take effect (Federal Decree-Law No. 16 of 2025)",
    summary: "Self-invoicing under the reverse charge is no longer required, excess input tax can be carried forward for no more than five years, and the FTA can deny input tax on purchases linked to tax evasion that the buyer knew or should have known about.",
    whoIsAffected: "All VAT-registered businesses",
    sources: [{ label: "The National – 2026 tax changes", url: "https://www.thenationalnews.com/business/economy/2025/12/29/uae-tax-changes-2026/" }],
  },
  {
    id: "fdl-17-2025", date: "2026-01-01", category: "procedures", kind: "Federal Decree-Law",
    title: "Tax Procedures Law amendments take effect (Federal Decree-Law No. 17 of 2025)",
    summary: "Introduces a five-year limit for requesting refunds or using credit balances, with a transitional window to 31 December 2026, and expands the FTA's powers to issue binding directions and audit late refund claims.",
    whoIsAffected: "All taxpayers",
    sources: [{ label: "Ministry of Finance announcement", url: "https://mof.gov.ae/en/news/ministry-of-finance-to-implement-amendments-to-the-tax-procedures-law-starting-early-2026/" }],
  },
  {
    id: "cd-197-2025", date: "2026-01-01", category: "excise", kind: "Cabinet Decision",
    title: "Sugar-based excise tax on sweetened drinks (Cabinet Decision No. 197 of 2025)",
    summary: "Excise on sweetened drinks now depends on sugar content: under 5 g per 100 ml is exempt, 5 g to under 8 g is AED 0.79 per litre, and 8 g or more is AED 1.09 per litre. Without a lab report, the highest band applies.",
    whoIsAffected: "Producers and importers of sweetened beverages",
    sources: [{ label: "Ministry of Finance announcement", url: "https://mof.gov.ae/en/news/ministry-of-finance-announces-new-amendments-to-the-excise-tax-for-the-tiered-volumetric-model-on-sweetened-beverages/" }],
  },
  {
    id: "customs-12-digit", date: "2025-07-23", category: "customs", kind: "Customs Notice",
    title: "12-digit customs tariff codes introduced",
    summary: "The UAE is moving from 8-digit to 12-digit customs tariff codes in line with the GCC Integrated Customs Tariff (Cabinet Decision No. 119 of 2024). Dubai Customs began a phased implementation under Customs Notice 10/2025. Importers should update the codes in their product records to avoid misclassification fines.",
    whoIsAffected: "Importers and exporters",
    sources: [{ label: "Deloitte summary", url: "https://www.deloitte.com/middle-east/en/services/tax/perspectives/dubai-customs-implements-expanded-tariff-code.html" }],
  },
];

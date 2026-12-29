import { GuidePage, guideMetadata, type GuideConfig } from "@/components/guides/guide-page";
import { CorporateTaxCalculator } from "@/components/guides/corporate-tax-calculator";

const config: GuideConfig = {
  slug: "corporate-tax-calculator-uae",
  eyebrow: "Corporate Tax Calculator",
  appName: "UAE Corporate Tax Calculator",
  h1: "UAE Corporate Tax Calculator",
  intro: "Enter your profit to see the Corporate Tax due and the date you must file and pay. It covers companies, free zone companies, freelancers and sole establishments, and it includes Small Business Relief and past losses.",
  answer: {
    heading: "How much is Corporate Tax in the UAE?",
    paragraphs: [
      "Corporate Tax is 0% on the first AED 375,000 of taxable income and 9% on anything above it. A business with AED 1,000,000 of taxable income pays 9% of AED 625,000, which is AED 56,250.",
      "Taxable income is your accounting profit after a few adjustments. If your revenue is AED 3 million or less, you may be able to choose [Small Business Relief](/blog/small-business-relief-uae-who-qualifies-and-how-to-elect-it) and pay nothing.",
    ],
  },
  sections: [
    {
      kind: "table", id: "examples", heading: "Corporate Tax on common profit levels",
      columns: ["Taxable income", "Taxed at 9%", "Corporate Tax", "Share of taxable income"],
      rows: [
        ["AED 375,000", "AED 0", "AED 0", "0%"],
        ["AED 500,000", "AED 125,000", "AED 11,250", "2.25%"],
        ["AED 1,000,000", "AED 625,000", "AED 56,250", "5.63%"],
        ["AED 2,000,000", "AED 1,625,000", "AED 146,250", "7.31%"],
        ["AED 5,000,000", "AED 4,625,000", "AED 416,250", "8.33%"],
        ["AED 10,000,000", "AED 9,625,000", "AED 866,250", "8.66%"],
      ],
      note: "Before any relief or losses. A Qualifying Free Zone Person does not get the AED 375,000 band on income taxed at 9%.",
    },
    {
      kind: "steps", id: "how-to-calculate", heading: "How to calculate Corporate Tax step by step",
      steps: [
        { title: "Start with accounting profit", body: "Take the net profit before tax from your financial statements. They must follow [IFRS or IFRS for SMEs](/blog/ifrs-in-uae-accounting-standards). A business with revenue of AED 3 million or less may use the cash basis." },
        { title: "Add back costs that are not deductible", body: "Fines and penalties, bribes and most donations to bodies that are not approved cannot be deducted. Only 50% of client entertainment can. See the [full list of deductible and non-deductible expenses](/blog/deductible-non-deductible-expenses-uae-corporate-tax)." },
        { title: "Take out exempt income", body: "Dividends from UAE companies are exempt. Other dividends and share sales can be exempt under the [participation exemption](/blog/uae-corporate-tax-dividends-capital-gains-participation-exemption)." },
        { title: "Use losses from earlier years", body: "Tax losses can cover up to 75% of this year's taxable income. The rest [carries forward](/blog/uae-corporate-tax-losses-carry-forward-transfer) with no time limit, as long as the ownership rules are met." },
        { title: "Apply the rates", body: "The first AED 375,000 is at 0% and the rest at 9%." },
      ],
      outro: "Net interest above AED 12 million, related party prices and foreign tax credits can change the result. They are outside this calculator.",
    },
    {
      kind: "list", id: "small-business-relief", heading: "When the tax is zero: Small Business Relief",
      intro: "With this relief you are treated as having no taxable income for the year. You can choose it when all of these are true:",
      items: [
        "You are resident in the UAE for Corporate Tax.",
        "Your revenue is AED 3 million or less in this tax period and in every earlier one.",
        "The tax period ends on or before 31 December 2029.",
        "You are not a Qualifying Free Zone Person or part of a multinational group with revenue above AED 3.15 billion.",
      ],
      outro: "You still have to register and file, because the relief is chosen inside the return. A loss from a year in which you choose it cannot be carried forward, so check the figures first.",
    },
    {
      kind: "table", id: "deadlines", heading: "When to file and pay",
      intro: "The return and the payment are both due within 9 months of the end of your tax period.",
      columns: ["Financial year ends", "Return and payment due"],
      rows: [
        ["31 December 2026", "30 September 2027"],
        ["31 March 2027", "31 December 2027"],
        ["30 June 2027", "31 March 2028"],
        ["30 September 2027", "30 June 2028"],
      ],
      note: "Filing late costs AED 500 a month for the first 12 months and AED 1,000 a month after that. Paying late adds 14% a year. Use the [penalty calculator](/uae-tax-penalty-calculator) for your own dates.",
    },
    {
      kind: "table", id: "free-zone", heading: "Free zone companies",
      columns: ["Status", "Rate"],
      rows: [
        ["Qualifying Free Zone Person, qualifying income", "0%"],
        ["Qualifying Free Zone Person, other taxable income", "9%, with no AED 375,000 band"],
        ["Any other free zone company", "0% up to AED 375,000, then 9%"],
      ],
      note: "The 0% rate depends on substance, audited accounts, the type of income and other conditions. Use the [Qualifying Free Zone Person checklist](/blog/qualifying-free-zone-person-checklist-de-minimis-uae).",
    },
    {
      kind: "articles", id: "read-more", heading: "Read more about Corporate Tax",
      articles: [
        { title: "How to file your Corporate Tax return", body: "What you need and how the EmaraTax form works.", href: "/blog/uae-corporate-tax-return-filing-step-by-step" },
        { title: "Corporate Tax for small businesses", body: "The rules that matter most for smaller companies.", href: "/blog/uae-corporate-tax-for-small-business-complete-guide-2025" },
        { title: "Do you need audited accounts?", body: "Who must have an audit for Corporate Tax.", href: "/blog/audited-financial-statements-corporate-tax-uae" },
        { title: "Corporate Tax registration deadline", body: "When to register and the AED 10,000 penalty.", href: "/blog/corporate-tax-registration-deadline-uae" },
      ],
    },
  ],
  faqs: [
    { q: "Is Corporate Tax charged on revenue or profit?", a: "On profit, after the adjustments in the Corporate Tax Law. Revenue only decides other things, such as whether you can choose Small Business Relief." },
    { q: "How much tax does a company pay on AED 500,000 profit in the UAE?", a: "AED 11,250, if the whole AED 500,000 is taxable income and no relief applies. That is 9% of the AED 125,000 above AED 375,000." },
    { q: "Do I have to file if my profit is below AED 375,000?", a: "Yes. A company registered for Corporate Tax files a return for every tax period, even when the tax is nil or there is a loss." },
    { q: "Is the salary I pay myself deductible?", a: "It depends on the business. A company can deduct a salary paid to an owner or director up to market value, if it is for the business. In a sole establishment, the owner and the business are the same person, so amounts you take out are not a deductible cost." },
    { q: "Are dividends I receive from my company taxed?", a: "Not if you hold the shares as a personal investment. The company pays Corporate Tax on its profit, and there is no tax on the dividend it pays you." },
    { q: "What is the 15% tax in the UAE?", a: "It is a top-up tax for large multinational groups with global revenue of EUR 750 million or more in at least two of the four previous years. It does not affect ordinary small and medium businesses." },
    { q: "Can I pay Corporate Tax in instalments?", a: "The standard rule is one payment by the filing deadline. You can pay early through EmaraTax if you prefer to spread the cost." },
  ],
  sources: "Federal Decree-Law No. 47 of 2022 as amended, Cabinet Decision No. 116 of 2022 (rates), Ministerial Decisions No. 73 of 2023 and No. 131 of 2026 (Small Business Relief), Cabinet Decision No. 142 of 2024 (top-up tax), and Cabinet Decision No. 75 of 2023 (penalties).",
  checked: "2026-12-30",
  cta: {
    title: "Want the exact figure for your return?",
    body: "We check your accounts, the adjustments and the reliefs, then prepare and file the return on EmaraTax. The first consultation is free.",
    whatsapp: "Hello Marifah Tax Advisory, I used your Corporate Tax calculator and would like help with my return.",
    service: { label: "Corporate Tax return filing, AED 1,999", href: "/corporate-tax-return-filing-uae" },
  },
};

export const metadata = guideMetadata(
  config,
  "UAE Corporate Tax Calculator: 9% Tax & Due Date | Marifah",
  "Free UAE Corporate Tax calculator. Enter your profit to see the 9% tax, Small Business Relief, losses and your filing deadline. For companies and freelancers.",
);

export default function Page() {
  return <GuidePage config={config} tool={<CorporateTaxCalculator />} />;
}

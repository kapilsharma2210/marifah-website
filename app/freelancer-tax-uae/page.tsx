import { GuidePage, guideMetadata, type GuideConfig } from "@/components/guides/guide-page";
import { FreelancerCalculator } from "@/components/guides/freelancer-calculator";

const config: GuideConfig = {
  slug: "freelancer-tax-uae",
  eyebrow: "Freelancer Tax",
  appName: "UAE Freelancer Tax Calculator",
  h1: "Freelancer Tax in the UAE: Calculator and Rules",
  intro: "Work for yourself in Dubai or anywhere in the UAE? Enter your turnover and costs to see whether you owe Corporate Tax, whether you must register for VAT, and by when.",
  answer: {
    heading: "Do freelancers pay tax in the UAE?",
    paragraphs: [
      "Only when business turnover is more than AED 1 million in a calendar year. Below that, a freelancer pays no Corporate Tax and does not need to register for it.",
      "Above it, profit is taxed at 0% up to AED 375,000 and 9% on the rest. VAT is separate and starts much earlier: you must register once taxable sales pass AED 375,000 in 12 months.",
    ],
  },
  sections: [
    {
      kind: "table", id: "levels", heading: "What applies at each level of turnover",
      columns: ["Turnover in the year", "Corporate Tax", "VAT"],
      rows: [
        ["Up to AED 187,500", "None", "No registration needed"],
        ["AED 187,500 to AED 375,000", "None", "You may register"],
        ["AED 375,000 to AED 1 million", "None", "You must register if sales are taxable"],
        ["AED 1 million to AED 3 million", "Register and file. Small Business Relief can bring the tax to zero", "You must register if sales are taxable"],
        ["Above AED 3 million", "Register, file and pay 9% on profit above AED 375,000", "You must register if sales are taxable"],
      ],
      note: "Corporate Tax looks at a calendar year. VAT looks at any 12 months in a row, and at the next 30 days.",
    },
    {
      kind: "list", id: "what-counts", heading: "What counts towards the AED 1 million?",
      intro: "Count what you invoiced before costs, from all your freelance work and sole establishments together. Leave out:",
      items: [
        "Salary from a job, however large.",
        "Dividends, interest and gains on your own investments.",
        "Rent from property in your own name, if no licence is held or needed.",
      ],
      outro: "Someone who earns a salary of AED 600,000 and freelance fees of AED 700,000 is under the limit, because only the AED 700,000 counts.",
    },
    {
      kind: "table", id: "permit-or-company", heading: "Freelance permit, sole establishment or company?",
      intro: "The AED 1 million limit is for individuals. A company is taxed from the start.",
      columns: ["", "Freelance permit or sole establishment", "One-person LLC or free zone company"],
      rows: [
        ["Who pays the tax", "You", "The company"],
        ["Must register for Corporate Tax", "Only above AED 1 million turnover", "Always"],
        ["Tax year", "Calendar year", "The company's financial year"],
        ["Your own pay", "Not a deductible cost", "A market-rate salary can be deducted"],
        ["E-invoicing", "Excluded if you are not required to register for VAT", "Covered, whatever its size"],
      ],
      note: "See the full guide to [sole proprietorship tax](/blog/sole-proprietorship-tax-uae-corporate-tax-vat).",
    },
    {
      kind: "steps", id: "steps", heading: "What to do when you pass AED 1 million",
      steps: [
        { title: "Register by 31 March of the next year", body: "A UAE resident who passes AED 1 million in 2026 registers on EmaraTax by 31 March 2027. Late registration costs AED 10,000." },
        { title: "Prepare simple accounts", body: "One set covers all your businesses. You may use the cash basis if revenue is AED 3 million or less." },
        { title: "Decide on Small Business Relief", body: "If your revenue has been AED 3 million or less in every tax period, you can choose [the relief](/blog/small-business-relief-uae-who-qualifies-and-how-to-elect-it) and pay nothing." },
        { title: "File and pay by 30 September", body: "The return for a calendar year is due within 9 months, even when no tax is due." },
      ],
    },
    {
      kind: "list", id: "costs", heading: "Costs you can deduct",
      items: [
        "Software, equipment, phone and internet used for work.",
        "Office or co-working rent, and licence and permit fees.",
        "Subcontractors, accountants and other professional fees.",
        "Business travel, and half of what you spend on entertaining clients.",
      ],
      outro: "Personal costs and fines are not deductible. Where something is used for both, claim a fair business share and keep a note of how you worked it out. More examples are in [deductible and non-deductible expenses](/blog/deductible-non-deductible-expenses-uae-corporate-tax).",
    },
    {
      kind: "text", id: "foreign-clients", heading: "Clients outside the UAE",
      paragraphs: [
        "Fees from foreign clients count towards your AED 1 million when the work belongs to your UAE business. They also count towards the VAT threshold, even if you charge 0%.",
        "The 0% VAT rate for foreign clients is not automatic. The client must be outside the UAE and other conditions apply. Read [VAT on export of services](/blog/vat-on-export-of-services-uae) before you leave VAT off an invoice.",
      ],
    },
    {
      kind: "articles", id: "read-more", heading: "Read more",
      articles: [
        { title: "Corporate Tax for freelancers", body: "The complete guide, with examples.", href: "/blog/corporate-tax-for-freelancers-uae-complete-guide" },
        { title: "Personal income tax in the UAE", body: "Salary, rent and investments for individuals.", href: "/blog/is-there-personal-income-tax-in-the-uae" },
        { title: "VAT registration requirements", body: "Thresholds, documents and the deadline.", href: "/blog/vat-registration-requirements-uae" },
        { title: "Who is exempt from e-invoicing", body: "The exclusion for individuals explained.", href: "/blog/who-is-exempt-from-e-invoicing-uae" },
      ],
    },
  ],
  faqs: [
    { q: "Do I pay tax on freelance income in Dubai?", a: "Not if your total business turnover is AED 1 million or less in the calendar year. VAT may still apply once taxable sales pass AED 375,000 in 12 months." },
    { q: "Do I need a TRN as a freelancer?", a: "Only if you register for VAT or Corporate Tax. You get a Tax Registration Number when the FTA approves your registration." },
    { q: "Is the first AED 1 million tax free once I pass it?", a: "No. The AED 1 million only decides whether you are in the system. Once you are, your whole business profit counts, with the first AED 375,000 at 0%." },
    { q: "How much tax would I pay on AED 1.2 million turnover?", a: "It depends on your costs. With AED 300,000 of costs, profit is AED 900,000 and the tax is AED 47,250. If you qualify for Small Business Relief and choose it, the tax is nil." },
    { q: "Do content creators and influencers pay tax?", a: "Yes, on the same rules. Payments from brands and platforms are business turnover, and Corporate Tax applies above AED 1 million a year." },
    { q: "I have a job and a freelance permit. Is my salary added?", a: "No. Salary is never business income, so it does not count towards the AED 1 million." },
  ],
  sources: "Federal Decree-Law No. 47 of 2022, Cabinet Decision No. 49 of 2023, FTA Decision No. 3 of 2024, the FTA guide on the taxation of natural persons (CTGTNP1), Ministerial Decision No. 131 of 2026 and Federal Decree-Law No. 8 of 2017 on VAT.",
  checked: "2026-12-30",
  cta: {
    title: "Close to AED 1 million this year?",
    body: "We can check what counts, register you in time and file your return. You get a clear answer before you pay for anything.",
    whatsapp: "Hello Marifah Tax Advisory, I am a freelancer in the UAE and need tax advice.",
    service: { label: "Corporate Tax registration, AED 499", href: "/services/corporate-tax-registration" },
  },
};

export const metadata = guideMetadata(
  config,
  "Freelancer Tax UAE: Free Calculator, VAT & AED 1M Rule",
  "Do freelancers pay tax in the UAE? Use the free calculator to check Corporate Tax, VAT registration and deadlines for freelancers and sole establishments.",
);

export default function Page() {
  return <GuidePage config={config} tool={<FreelancerCalculator />} />;
}

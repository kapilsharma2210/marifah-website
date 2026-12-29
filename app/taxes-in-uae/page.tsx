import { GuidePage, guideMetadata, type GuideConfig } from "@/components/guides/guide-page";
import { TaxFinder } from "@/components/guides/tax-finder";

const config: GuideConfig = {
  slug: "taxes-in-uae",
  eyebrow: "Taxes in the UAE",
  h1: "Taxes in the UAE: Every Rate, and Who Pays It",
  intro: "The UAE has no income tax on salaries, but it is not tax free. Here is every main tax and rate on one page, for employees, landlords, freelancers and companies.",
  toolHeading: "Which taxes apply to me?",
  answer: {
    heading: "Is there tax in the UAE?",
    paragraphs: [
      "There is no personal income tax in Dubai, Abu Dhabi or any other emirate. Salaries, personal investments and rent from property in your own name are not taxed.",
      "Businesses pay Corporate Tax of 9% on taxable income above AED 375,000. Most goods and services carry 5% VAT. Tobacco, energy drinks and sugary drinks carry excise tax.",
    ],
  },
  sections: [
    {
      kind: "table", id: "rates", heading: "UAE tax rates at a glance",
      columns: ["Tax", "Rate", "Who it affects"],
      rows: [
        ["Income tax on salary", "None", "Nobody, whatever your nationality"],
        ["Corporate Tax", "0% up to AED 375,000 of taxable income, then 9%", "Companies, and individuals in business with turnover above AED 1 million a year"],
        ["Qualifying Free Zone Person", "0% on qualifying income, 9% on the rest", "Free zone companies that meet every condition"],
        ["Top-up tax", "Brings the effective rate up to 15%", "Multinational groups with global revenue of EUR 750 million or more"],
        ["Withholding tax", "0%", "Payments such as dividends, interest and royalties to non-residents"],
        ["VAT", "5% standard, 0% or exempt for some supplies", "Customers pay it; registered businesses collect it"],
        ["Excise tax", "100% on tobacco, vapes and energy drinks; AED 0.79 or AED 1.09 a litre on sugary drinks", "Included in the shop price"],
        ["Customs duty", "Generally 5% of the import value, higher for alcohol and cigarettes", "Importers"],
        ["Capital gains tax for individuals", "None on personal investments", "Companies include gains in their taxable income, with exemptions"],
        ["Inheritance, gift and wealth tax", "None", "Nobody"],
      ],
      note: "Emirates also charge their own fees. Examples are the 4% property registration fee at the Dubai Land Department, and municipality fees on rent and hotel bills.",
    },
    {
      kind: "text", id: "individuals", heading: "Tax for individuals and expats",
      paragraphs: [
        "Nationality and visa type make no difference. An employee keeps their full salary, apart from pension contributions, which apply only to UAE and other GCC nationals.",
        "Rent from property in your own name is outside Corporate Tax if you do not hold a licence for it and do not need one. The same is true for gains on your personal investments. Our guide to [personal income tax in the UAE](/blog/is-there-personal-income-tax-in-the-uae) covers each case with the FTA's own examples.",
        "Your home country may still tax you. If you need to prove where you live for tax, you can apply for a [UAE Tax Residency Certificate](/blog/uae-tax-residency-certificate-trc-rules-documents-and-fees).",
      ],
    },
    {
      kind: "list", id: "companies", heading: "Tax for companies",
      items: [
        "Every company must register for Corporate Tax and file a return each year, even if it makes a loss. See the [registration deadlines](/blog/corporate-tax-registration-deadline-uae).",
        "The return and payment are due within 9 months of the end of the financial year.",
        "If revenue is AED 3 million or less, [Small Business Relief](/blog/small-business-relief-uae-who-qualifies-and-how-to-elect-it) can bring the tax to zero for periods ending on or before 31 December 2029.",
        "VAT registration is compulsory once taxable sales and imports pass AED 375,000 in 12 months.",
        "Dividends from UAE companies are exempt, and other dividends and share sales [can be exempt](/blog/uae-corporate-tax-dividends-capital-gains-participation-exemption).",
      ],
      outro: "Use the [Corporate Tax calculator](/corporate-tax-calculator-uae) for your own figures.",
    },
    {
      kind: "text", id: "free-zones", heading: "Are free zone companies tax free?",
      paragraphs: [
        "Not automatically. A free zone company must register, keep accounts and file like any other company. It pays 0% only on qualifying income, and only if it is a Qualifying Free Zone Person with real activity in the zone, audited accounts and limited other income.",
        "A free zone company that does not meet the conditions pays the normal rates. Check your position with the [Qualifying Free Zone Person checklist](/blog/qualifying-free-zone-person-checklist-de-minimis-uae).",
      ],
    },
    {
      kind: "text", id: "foreign-companies", heading: "Foreign companies earning from the UAE",
      paragraphs: [
        "A foreign company pays UAE Corporate Tax if it has a permanent establishment here, such as an office or an agent who concludes its contracts, or if it earns income from UAE property. Withholding tax on UAE income is currently 0%. See [Corporate Tax for non-residents](/blog/uae-corporate-tax-non-residents-permanent-establishment-nexus).",
      ],
    },
    {
      kind: "articles", id: "read-more", heading: "Work out your own position",
      articles: [
        { title: "Corporate Tax calculator", body: "Your tax and deadline in a minute.", href: "/corporate-tax-calculator-uae" },
        { title: "VAT calculator", body: "Add or remove 5% VAT and check the threshold.", href: "/vat-calculator-uae" },
        { title: "Freelancer tax", body: "Corporate Tax and VAT if you work for yourself.", href: "/freelancer-tax-uae" },
        { title: "Excise tax on sweetened drinks", body: "How the sugar tax works by drink.", href: "/blog/uae-excise-tax-sweetened-drinks-sugar-tax" },
      ],
    },
  ],
  faqs: [
    { q: "Is Dubai tax free?", a: "For salaries and personal investments, yes. Businesses pay Corporate Tax on profit above AED 375,000, and most purchases include 5% VAT." },
    { q: "How much income tax do foreigners pay in the UAE?", a: "None on a UAE salary. The rules are the same for every nationality. Your home country may have its own rules for income earned abroad." },
    { q: "What is the corporate tax rate in the UAE?", a: "0% on taxable income up to AED 375,000 and 9% above it. Large multinational groups can also face a top-up tax that brings their rate to 15%." },
    { q: "Is there capital gains tax in the UAE?", a: "Not for individuals on personal investments or on property held in their own name without a licence. A company's gains are part of its taxable income, unless the participation exemption applies." },
    { q: "Is there property tax in the UAE?", a: "There is no federal annual property tax. Emirates charge registration fees on sales, 4% in Dubai, and municipality fees linked to rent." },
    { q: "Who collects taxes in the UAE?", a: "The Federal Tax Authority (FTA) collects Corporate Tax, VAT and excise tax through its EmaraTax portal. The Ministry of Finance sets the policy." },
  ],
  sources: "Federal Decree-Law No. 47 of 2022 (Corporate Tax), Federal Decree-Law No. 8 of 2017 (VAT), Cabinet Decision No. 49 of 2023 (individuals), Cabinet Decision No. 142 of 2024 (top-up tax), the UAE Government portal (customs duty) and Dubai Executive Council Resolution No. 30 of 2013 (property registration fee).",
  checked: "2026-12-30",
  cta: {
    title: "Not sure what you owe, or if you owe anything?",
    body: "Tell us how you earn your income. We will explain which taxes apply and what you need to register for, in a free consultation.",
    whatsapp: "Hello Marifah Tax Advisory, I would like to know which UAE taxes apply to me.",
    service: { label: "See all tax services", href: "/services" },
  },
};

export const metadata = guideMetadata(
  config,
  "Taxes in the UAE: Rates for Companies, Expats & Individuals",
  "UAE tax rates on one page: 0% income tax on salary, 9% Corporate Tax, 5% VAT and excise. See which taxes apply to employees, landlords and companies.",
);

export default function Page() {
  return <GuidePage config={config} tool={<TaxFinder />} />;
}

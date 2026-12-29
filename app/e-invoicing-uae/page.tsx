import { GuidePage, guideMetadata, type GuideConfig } from "@/components/guides/guide-page";
import { EInvoicingChecker } from "@/components/guides/e-invoicing-checker";

const config: GuideConfig = {
  slug: "e-invoicing-uae",
  eyebrow: "E-Invoicing",
  appName: "UAE E-Invoicing Deadline Checker",
  h1: "E-Invoicing in the UAE: Check Your Deadline",
  intro: "Answer up to four questions to find out whether e-invoicing applies to your business and when you must start. The rules, exclusions and penalties are below.",
  toolHeading: "Does e-invoicing apply to me?",
  answer: {
    heading: "When does e-invoicing start in the UAE?",
    paragraphs: [
      "Businesses with revenue of AED 50 million or more start on 1 January 2027. Businesses below AED 50 million start on 1 July 2027 and must appoint a service provider by 31 March 2027. Government entities start on 1 October 2027.",
      "It covers sales to businesses and government, whether or not you are registered for VAT. Sales to consumers are outside the system for now.",
    ],
  },
  sections: [
    {
      kind: "table", id: "deadlines", heading: "E-invoicing deadlines",
      columns: ["Who", "Appoint a service provider by", "Start e-invoicing"],
      rows: [
        ["Revenue of AED 50 million or more", "30 October 2026", "1 January 2027"],
        ["Revenue below AED 50 million", "31 March 2027", "1 July 2027"],
        ["Government entities", "31 March 2027", "1 October 2027"],
        ["Sales to consumers", "Not set", "Not set"],
      ],
      note: "Revenue means gross income in your most recent accounting period, taken from your financial statements. Any business can start early by choice.",
    },
    {
      kind: "text", id: "what-counts", heading: "What counts as an e-invoice?",
      paragraphs: [
        "An e-invoice is structured data that one system sends to another. In the UAE it uses a format called PINT AE and travels over the Peppol network through Accredited Service Providers, which also report the tax data to the FTA.",
        "A PDF, a scan or an invoice attached to an email is not an e-invoice. You can still send a PDF copy to your customer, but it does not replace the e-invoice.",
      ],
    },
    {
      kind: "table", id: "exclusions", heading: "What is excluded?",
      columns: ["Transaction or person", "How long"],
      rows: [
        ["Sales to consumers", "Until the Minister sets a date"],
        ["An individual who is not registered, or required to register, for VAT", "No end date"],
        ["Board members' duties for the board or its committees", "No end date"],
        ["Financial services that are VAT-exempt or zero-rated", "No end date"],
        ["Transactions inside a VAT group", "24 months from 1 January 2027"],
        ["Imports of AED 1,000 or less through a VAT-registered agent", "Goods cleared by 30 June 2027"],
        ["International air tickets", "No end date"],
        ["International air cargo under an airway bill", "24 months"],
      ],
      note: "The rules for individuals, board members and small imports are in Ministerial Decision No. 269 of 2026, announced on 21 December 2026, which takes effect when it is published in the Official Gazette. Read [who is exempt from e-invoicing](/blog/who-is-exempt-from-e-invoicing-uae) for examples.",
    },
    {
      kind: "table", id: "penalties", heading: "E-invoicing penalties",
      columns: ["What goes wrong", "Penalty", "Limit"],
      rows: [
        ["Not starting, or not appointing a provider, on time", "AED 5,000, plus AED 5,000 for each month or part of a month", "AED 50,000 in 12 months"],
        ["E-invoice not issued on time", "AED 100 each", "AED 5,000 a month"],
        ["E-credit note not issued on time", "AED 100 each", "AED 5,000 a month"],
        ["Not telling your provider about changed FTA details", "AED 250 a day", "AED 5,000 a month"],
      ],
      note: "Cabinet Decision No. 173 of 2026, in force since 15 October 2026. Work out your own case with the [penalty calculator](/uae-tax-penalty-calculator).",
    },
    {
      kind: "steps", id: "prepare", heading: "How to prepare",
      steps: [
        { title: "Confirm your date", body: "Use the checker above, and look at your latest financial statements for the revenue figure." },
        { title: "Separate your sales", body: "Split sales to businesses and government from sales to consumers, and note anything excluded." },
        { title: "Clean your customer data", body: "Collect legal names, addresses and TRNs. Every mandatory field must be filled in for the invoice to pass validation." },
        { title: "Ask your software supplier", body: "Find out whether your accounting software connects to an Accredited Service Provider and what it costs." },
        { title: "Appoint a provider", body: "Choose from the list on the Ministry of Finance website. Your provider must be on that list." },
        { title: "Test before your start date", body: "Send a few invoices and credit notes, and check that you can receive them from suppliers too." },
      ],
    },
    {
      kind: "articles", id: "read-more", heading: "Read more about invoicing",
      articles: [
        { title: "E-invoicing in detail", body: "The law, the five-corner model and every obligation.", href: "/blog/e-invoicing-in-the-uae-deadlines-requirements-and-penalties" },
        { title: "Who is exempt from e-invoicing", body: "Each exclusion explained with examples.", href: "/blog/who-is-exempt-from-e-invoicing-uae" },
        { title: "Tax invoice requirements", body: "What a full and a simplified tax invoice must show.", href: "/blog/uae-tax-invoice-requirements-full-simplified" },
        { title: "Record keeping rules", body: "How long to keep invoices and in what form.", href: "/blog/uae-record-keeping-rules-vat-corporate-tax" },
      ],
    },
  ],
  faqs: [
    { q: "Is e-invoicing mandatory in the UAE?", a: "Yes, for sales to businesses and government, in phases during 2027. The date depends on your revenue." },
    { q: "Does e-invoicing apply to small businesses?", a: "Yes. Revenue below AED 50 million only gives you a later date: 1 July 2027. An individual who is not registered or required to register for VAT is excluded." },
    { q: "Do I need e-invoicing if I am not VAT registered?", a: "A company does, for sales to businesses and government. An individual who is not required to register for VAT does not." },
    { q: "Are free zone companies exempt?", a: "No. There is no free zone exclusion." },
    { q: "Can I keep using Excel or Word invoices?", a: "Not for sales covered by the rules once your date arrives. You need software that can send the data to an Accredited Service Provider." },
    { q: "Is Marifah an Accredited Service Provider?", a: "No. We help you check whether you are covered, prepare your data and VAT process, and choose a provider from the official list." },
    { q: "How soon must I issue an e-invoice?", a: "VAT-registered businesses follow the time limit in the VAT law. Others have 14 business days from the date of the transaction or payment, whichever comes first." },
  ],
  sources: "Ministerial Decisions No. 243 and No. 244 of 2025 as amended (including No. 66, No. 197 and No. 269 of 2026), Cabinet Decision No. 173 of 2026, and the Ministry of Finance Electronic Invoicing Guidelines, version 2.1.",
  checked: "2026-12-30",
  cta: {
    title: "Need help getting ready?",
    body: "We can confirm which phase you are in, review your invoices and VAT set-up, and tell you what needs to change before your start date.",
    whatsapp: "Hello Marifah Tax Advisory, I need help preparing for e-invoicing in the UAE.",
    service: { label: "VAT consultancy", href: "/vat-consultancy-dubai" },
  },
};

export const metadata = guideMetadata(
  config,
  "E-Invoicing UAE: Deadline Checker, Exemptions & Penalties",
  "Check if UAE e-invoicing applies to you and when you must start: 1 January or 1 July 2027. Exemptions, penalties and how to prepare, in plain words.",
);

export default function Page() {
  return <GuidePage config={config} tool={<EInvoicingChecker />} />;
}

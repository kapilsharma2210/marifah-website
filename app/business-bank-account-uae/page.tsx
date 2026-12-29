import { GuidePage, guideMetadata, type GuideConfig } from "@/components/guides/guide-page";
import { BankRouteFinder } from "@/components/guides/bank-route-finder";

const config: GuideConfig = {
  slug: "business-bank-account-uae",
  eyebrow: "Business Bank Account",
  h1: "Business Bank Account in the UAE: Requirements and Fees",
  intro: "How to open a company bank account in Dubai and the rest of the UAE, for owners who live here and for owners who live abroad. Find your route, prepare the documents and compare fees at six banks.",
  toolHeading: "Find your route",
  answer: {
    heading: "Can I open a business bank account in the UAE?",
    paragraphs: [
      "Yes, if you own a UAE company with a valid trade licence, on the mainland or in a free zone. Residents have the widest choice. Owners who live abroad can also open one, but fewer banks accept them and the checks take longer.",
      "Accounts with no minimum balance start at about AED 99 a month. Others have no monthly fee but expect an average balance, for example AED 50,000.",
    ],
  },
  sections: [
    {
      kind: "table", id: "resident-or-not", heading: "Residents and non-residents compared",
      columns: ["", "Owner lives in the UAE", "Owner lives abroad"],
      rows: [
        ["Emirates ID", "Needed", "Not needed at some banks"],
        ["How you apply", "Online or at a branch", "Usually through the business banking team, with a video call or meeting"],
        ["Extra documents", "Few", "Bank statements, proof of address abroad, source of wealth"],
        ["Usual time", "Three business days for a low-risk SME once the bank has everything", "Often several weeks"],
        ["Easier with", "A clear business plan", "A UAE-resident signatory, or a residence visa"],
        ["Full guide", "[Guide for residents](/blog/open-business-bank-account-uae-residents)", "[Guide for non-residents](/blog/open-business-bank-account-uae-non-residents)"],
      ],
      note: "The three-day rule is in the Central Bank's SME Customer Protection Regulation, in force since 13 September 2026. It covers SMEs the bank rates as low risk, after every document is in.",
    },
    {
      kind: "list", id: "documents", heading: "Documents you need",
      items: [
        "Trade licence, and the certificate of incorporation if your free zone issues one.",
        "Memorandum and Articles of Association, with any changes.",
        "Share certificates or register, and details of everyone who owns or controls 25% or more.",
        "A resolution that approves the account and names who can sign.",
        "Office lease, Ejari or flexi-desk agreement.",
        "Passport for each owner and signatory, plus Emirates ID and visa if they live here.",
        "A short business profile: what you do, your customers and suppliers, and expected turnover.",
        "Proof of where the starting money comes from.",
      ],
      outro: "Papers issued abroad, such as those of a foreign parent company, usually need to be notarised and attested first. Start those early.",
    },
    {
      kind: "table", id: "fees", heading: "Minimum balance and monthly fees",
      columns: ["Account", "Minimum balance", "Monthly fee"],
      rows: [
        ["Wio Business Essential", "None", "AED 99, VAT included"],
        ["Mashreq NEOBiz Pro", "None", "AED 99 plus VAT"],
        ["RAKBANK RAKstarter", "None, for companies under 12 months old", "AED 103.95, plus a package at AED 51.45"],
        ["Emirates NBD Connect", "None", "AED 261.45 after the first 30 days"],
        ["ADCB Business First Essential", "None", "AED 288.75, VAT included"],
        ["FAB Basic", "AED 10,000 average", "AED 250"],
        ["RAKBANK Business Current", "AED 25,000 average", "AED 103.95"],
        ["Emirates NBD Proprietor", "AED 50,000 average", "None while you keep the balance"],
      ],
      note: "From each bank's published charges, checked on 17 November 2026. Fees change and banks charge extra for transfers, cards and cheques, so read the bank's current Key Facts Statement before you apply.",
    },
    {
      kind: "steps", id: "steps", heading: "How to open the account",
      steps: [
        { title: "Pick two or three suitable banks", body: "First confirm that the bank accepts your ownership and signatories. Then compare fees and services." },
        { title: "Check that your documents match", body: "Names, passport numbers and the licence activity should be the same everywhere. Small differences cause many delays." },
        { title: "Apply and explain the business", body: "Say who pays you, who you pay and in which countries. Attach contracts, invoices or a website if you have them." },
        { title: "Answer questions quickly", body: "The bank checks identity, source of funds and sanctions lists. The clock on the three-day rule starts only when it has everything." },
        { title: "Set up online banking", body: "Add users, approval limits and foreign currency accounts. Your IBAN has 23 characters and starts with AE." },
      ],
    },
    {
      kind: "list", id: "refusals", heading: "Why banks refuse or delay",
      items: [
        "The activity you describe is not on your trade licence.",
        "Expired documents, or names spelled differently.",
        "No clear source of funds.",
        "Payments to or from high-risk countries with no explanation.",
        "Several layers of ownership without the papers for each one.",
        "No real office address, or nobody the bank can reach.",
      ],
    },
    {
      kind: "text", id: "after", heading: "After the account opens",
      paragraphs: [
        "Keep company and personal money apart from the first day. It makes bookkeeping, VAT and Corporate Tax returns far easier.",
        "Your company must also register for Corporate Tax within three months of incorporation, and for VAT once taxable sales pass AED 375,000 in 12 months. Some types of business have [anti-money laundering registration](/blog/aml-compliance-uae-goaml-registration-dnfbp) duties as well.",
      ],
    },
  ],
  faqs: [
    { q: "Can a non-resident open a business bank account in Dubai?", a: "Yes. The company must be registered in the UAE. Some banks accept companies whose owners all live abroad, and others need at least one UAE-resident signatory. See the [guide for non-residents](/blog/open-business-bank-account-uae-non-residents)." },
    { q: "Can I open a business account without an Emirates ID?", a: "At some banks, yes, with a passport and more evidence about you and your funds. Most fully online accounts need at least one person with an Emirates ID." },
    { q: "Can a foreign company open a UAE account without a UAE licence?", a: "Business accounts for SMEs are generally for companies licensed in the UAE. A foreign company should ask the bank's corporate team what it accepts, or set up a UAE company or branch first." },
    { q: "What is the minimum balance for a business account in the UAE?", a: "It ranges from nothing to AED 50,000 or more. Accounts with no minimum balance usually charge a monthly fee." },
    { q: "How long does it take?", a: "Three business days for a low-risk SME once the bank has every document. Non-resident owners and complex structures should allow several weeks." },
    { q: "Can Marifah guarantee approval?", a: "No. Only the bank decides. We help you choose a suitable bank, prepare the documents and business profile, and answer the bank's questions." },
  ],
  sources: "Central Bank of the UAE SME Customer Protection Regulation (Circular No. 2/2026) and the published fees of Wio, Mashreq, RAKBANK, Emirates NBD, ADCB and FAB.",
  checked: "2026-12-30",
  basis: "Bank fees taken from each bank's published charges on 17 November 2026",
  cta: {
    title: "Want help with the application?",
    body: "We help UAE company owners, here and abroad, choose a bank and prepare the file. We can also set up your bookkeeping, VAT and Corporate Tax.",
    whatsapp: "Hello Marifah Tax Advisory, I need help opening a business bank account in the UAE.",
    service: { label: "Accounting and bookkeeping", href: "/accounting-bookkeeping-services-dubai" },
  },
};

export const metadata = guideMetadata(
  config,
  "Business Bank Account UAE: Requirements, Fees & Documents",
  "Open a business bank account in the UAE or Dubai as a resident or non-resident. Documents, minimum balance and fees at six banks, and why banks refuse.",
);

export default function Page() {
  return <GuidePage config={config} tool={<BankRouteFinder />} />;
}

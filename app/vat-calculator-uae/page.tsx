import { GuidePage, guideMetadata, type GuideConfig } from "@/components/guides/guide-page";
import { VatCalculator } from "@/components/guides/vat-calculator";

const config: GuideConfig = {
  slug: "vat-calculator-uae",
  eyebrow: "VAT Calculator",
  appName: "UAE VAT Calculator",
  h1: "UAE VAT Calculator: Add or Remove 5% VAT",
  intro: "Add 5% VAT to a price, or take the VAT out of a total that already includes it. You can also check whether your sales mean you must register.",
  answer: {
    heading: "How do you calculate VAT in the UAE?",
    paragraphs: [
      "To add VAT, multiply the price by 1.05. A price of AED 1,000 becomes AED 1,050.",
      "To take VAT out of a total, divide by 1.05. A total of AED 1,050 has a price of AED 1,000 and VAT of AED 50. A quick way to find the VAT alone is to divide the total by 21. Taking 5% off the total is a common mistake and gives the wrong answer.",
    ],
  },
  sections: [
    {
      kind: "table", id: "table", heading: "VAT on common amounts",
      columns: ["Amount", "VAT to add (5%)", "Total with VAT", "VAT inside, if the amount includes VAT"],
      rows: [
        ["AED 100", "AED 5.00", "AED 105.00", "AED 4.76"],
        ["AED 500", "AED 25.00", "AED 525.00", "AED 23.81"],
        ["AED 1,000", "AED 50.00", "AED 1,050.00", "AED 47.62"],
        ["AED 5,000", "AED 250.00", "AED 5,250.00", "AED 238.10"],
        ["AED 10,000", "AED 500.00", "AED 10,500.00", "AED 476.19"],
        ["AED 100,000", "AED 5,000.00", "AED 105,000.00", "AED 4,761.90"],
      ],
    },
    {
      kind: "table", id: "rates", heading: "Which VAT rate applies?",
      intro: "Not everything carries 5%. Check the rate before you use the calculator.",
      columns: ["What you sell or buy", "VAT", "Details"],
      rows: [
        ["Most goods and services, food and petrol", "5%", "[Full VAT list](/blog/vat-exempt-items-uae-full-list)"],
        ["Shops, offices and warehouses, sale and rent", "5%", "[Property VAT](/blog/vat-on-residential-vs-commercial-property-uae)"],
        ["Homes, most sales and yearly rent", "Exempt", "The first supply of a new home within 3 years is 0%"],
        ["Goods exported from the UAE", "0% with proof", "[Export of goods](/blog/vat-on-export-of-goods-uae)"],
        ["Services to clients outside the UAE", "0% if conditions are met", "[Export of services](/blog/vat-on-export-of-services-uae)"],
        ["School education and most healthcare", "0%", "Conditions apply"],
        ["Investment gold, 99% pure or more", "0%", "[Gold and jewellery](/blog/vat-on-gold-precious-metals-uae-reverse-charge)"],
        ["Local taxis, buses and metro", "Exempt", "Not for sightseeing trips"],
        ["Services bought from abroad", "5%, reported by you", "[Reverse charge](/blog/uae-vat-reverse-charge-imported-services)"],
      ],
      note: "Exempt and 0% are different. With 0% you can recover VAT on your costs; with exempt sales you generally cannot. See [the difference between exempt and zero-rated](/blog/difference-between-vat-exempt-and-zero-rated-in-uae).",
    },
    {
      kind: "table", id: "registration", heading: "VAT registration thresholds",
      intro: "For a business based in the UAE, count taxable sales at 5% and 0% plus imports. Leave out exempt income.",
      columns: ["Last 12 months, or expected in the next 30 days", "What to do"],
      rows: [
        ["Above AED 375,000", "You must register within 30 days"],
        ["Above AED 187,500", "You may register voluntarily"],
        ["AED 187,500 or less", "No registration, unless your taxable expenses are above AED 187,500 and you want to register"],
      ],
      note: "A business based outside the UAE has no threshold if it makes taxable supplies here and nobody else must account for the VAT. See [VAT registration requirements](/blog/vat-registration-requirements-uae).",
    },
    {
      kind: "list", id: "invoice", heading: "Showing VAT on your invoice",
      items: [
        "Only charge VAT if you are registered and have a Tax Registration Number (TRN).",
        "Show the TRN, the net amount, the VAT rate, the VAT amount and the total. See [tax invoice requirements](/blog/uae-tax-invoice-requirements-full-simplified).",
        "Prices you display must already include VAT, except for exports and VAT-registered customers.",
      ],
    },
    {
      kind: "steps", id: "payable", heading: "How much VAT do you pay to the FTA?",
      intro: "You do not pay all the VAT you collect. You pay the difference.",
      steps: [
        { title: "Add up VAT on your sales", body: "This is output VAT. Include VAT you account for under the reverse charge." },
        { title: "Add up VAT on your costs", body: "This is input VAT. Count only costs for your taxable business, with a valid tax invoice." },
        { title: "Take one from the other", body: "If output VAT is higher, you pay the difference within 28 days of the end of the period. If input VAT is higher, you can carry it forward or [claim a refund](/blog/vat-refunds-in-the-uae-how-to-claim-back-excess-input-tax)." },
      ],
      outro: "Example: AED 400,000 of sales gives AED 20,000 of output VAT. Costs of AED 150,000 give AED 7,500 of input VAT. You pay AED 12,500.",
    },
  ],
  faqs: [
    { q: "What is the VAT rate in the UAE?", a: "The standard rate is 5%, and it has been 5% since VAT started on 1 January 2018. Some supplies are taxed at 0% and a few are exempt. The rate is the same in Dubai, Abu Dhabi and every other emirate." },
    { q: "How do I remove 5% VAT from a price?", a: "Divide the total by 1.05. For AED 525, the price before VAT is AED 500 and the VAT is AED 25." },
    { q: "Is VAT the same in free zones?", a: "Yes. Free zone companies follow the same VAT rules. Special rules apply to goods in the free zones that the Cabinet lists as Designated Zones." },
    { q: "Do I charge VAT to a customer outside the UAE?", a: "Exports can be zero-rated, but not automatically. You need the right evidence for goods, and the client must meet the conditions for services." },
    { q: "Can I charge VAT without a TRN?", a: "No. If you are not registered, you must not charge VAT or issue a tax invoice." },
    { q: "When is my VAT return due?", a: "Within 28 days of the end of your tax period. If that day falls on a weekend or public holiday, it moves to the next working day. The [VAT due date tool](/services/vat-return-filing) works it out for you." },
  ],
  sources: "Federal Decree-Law No. 8 of 2017 on VAT as amended, its Executive Regulation (Cabinet Decision No. 52 of 2017 as amended), and FTA VAT guides.",
  checked: "2026-12-30",
  cta: {
    title: "Not sure what rate to charge?",
    body: "Tell us what you sell and who buys it. We can confirm the treatment, register you for VAT and prepare your returns.",
    whatsapp: "Hello Marifah Tax Advisory, I have a question about VAT on my sales.",
    service: { label: "VAT registration, AED 799", href: "/services/vat-registration" },
  },
};

export const metadata = guideMetadata(
  config,
  "UAE VAT Calculator: Add or Remove 5% VAT Online | Marifah",
  "Free UAE VAT calculator. Add 5% VAT to a price or take VAT out of a total, see which rate applies, and check if you must register at AED 375,000.",
);

export default function Page() {
  return <GuidePage config={config} tool={<VatCalculator />} />;
}

"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  MessageCircle, ArrowRight, CheckCircle, BadgeCheck, FileText, ChevronDown,
} from "lucide-react";
import { ConsultancyForm } from "@/components/consultancy-form";
import { SiteShell } from "@/components/site-app";
import { relatedServices } from "@/lib/service-menu";
import { AddToCartButton, BuyRegistrationCard } from "@/components/cart/add-to-cart-button";
import { FEATURED_REVIEWS } from "@/lib/reviews/data";
import { ReviewCard } from "@/components/reviews/review-card";

const content = { brand: "MARIFAH TAX ADVISORY", whatsapp: "971505815245" };

const pricing: { label: string; price: string; buyOnline?: boolean; highlight?: boolean }[] = [
  { label: "Corporate Tax Registration", price: "AED 499", buyOnline: true },
  { label: "Corporate Tax Return Filing", price: "AED 1,999" },
];

const included = [
  "FTA corporate tax registration",
  "Accurate return preparation & submission",
  "Tax impact & liability assessment",
  "Free zone eligibility review",
  "Small Business Relief election",
  "Deregistration & ongoing support",
];

const whoMustRegister = [
  { type: "UAE Mainland LLC", required: "Yes — mandatory" },
  { type: "Free Zone Company", required: "Yes — mandatory" },
  { type: "Branch of Foreign Company", required: "Yes — mandatory" },
  { type: "Individual / sole proprietor / freelancer", required: "If business turnover > AED 1M in a calendar year" },
  { type: "Government entity", required: "Generally exempt (specific rules apply)" },
];

const faqs = [
  { q: "Is Corporate Tax registration mandatory for all UAE businesses?", a: "Every UAE company, including mainland LLCs, free zone companies and branches of foreign companies, must register for Corporate Tax with the Federal Tax Authority (FTA) and file a return each year, even if no tax is due. Individuals (including sole proprietors and freelancers) must register when their business turnover exceeds AED 1 million in a calendar year. Late registration carries an AED 10,000 penalty." },
  { q: "What is the Corporate Tax rate in the UAE?", a: "For resident businesses, taxable income up to AED 375,000 is taxed at 0% and income above AED 375,000 at 9%. A Qualifying Free Zone Person pays 0% on qualifying income and 9% on other taxable income. Separately, large multinational groups with global revenue of EUR 750 million or more may be subject to the 15% Domestic Minimum Top-up Tax." },
  { q: "When is the Corporate Tax return due?", a: "The return must be filed, and any tax paid, within 9 months of the end of your tax period. For a year ending 31 December, the deadline is 30 September of the next year. For a year ending 31 March, it is 31 December of the same year." },
  { q: "What is the penalty for filing a Corporate Tax return late?", a: "AED 500 for each month (or part of a month) of delay in the first 12 months, then AED 1,000 per month after that. Tax paid late attracts a late payment penalty as well." },
  { q: "What is Small Business Relief and who can claim it?", a: "Resident businesses whose revenue is AED 3 million or less in the tax period, and in every earlier tax period, can elect Small Business Relief and be treated as having no taxable income. It is available for tax periods ending on or before 31 December 2029. It must be elected in the return; it is not automatic. Qualifying Free Zone Persons and members of large multinational groups cannot use it." },
  { q: "Do free zone companies pay Corporate Tax?", a: "They must register and file. A free zone company that meets all the Qualifying Free Zone Person conditions (adequate substance, qualifying income, the de minimis test, audited financial statements and transfer pricing compliance) pays 0% on qualifying income; other income is taxed at 9%. If a condition is not met, the company loses the 0% rate." },
  { q: "Do I need audited financial statements for Corporate Tax?", a: "Audited financial statements are required if your revenue in the tax period exceeds AED 50 million, if you are a Qualifying Free Zone Person, or if you file as a tax group. Other businesses must still keep proper financial statements and records." },
  { q: "How long must I keep Corporate Tax records?", a: "Records and documents that support your Corporate Tax return must be kept for 7 years after the end of the tax period they relate to." },
  { q: "What documents do you need from me?", a: "Usually your trade licence, Memorandum of Association, the owner's or manager's Emirates ID and passport, your EmaraTax login, and your financial statements or accounting records for the year. We send a full checklist after your free consultation." },
  { q: "How much do Corporate Tax consultants charge in the UAE?", a: "Our Corporate Tax registration costs AED 499 and return filing starts from AED 1,999, with no hidden charges. Complex cases such as free zone or transfer pricing reviews are quoted after a free consultation." },
];

export default function CorporateTaxConsultantsUAE() {
  const [consultancyOpen, setConsultancyOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <SiteShell>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Corporate Tax Consultants in UAE",
            "description": "End-to-end UAE corporate tax consultancy — registration, annual return filing, FTA compliance, and strategic tax advisory for mainland and free zone businesses.",
            "provider": {
              "@type": "ProfessionalService",
              "name": "Marifah Tax Advisory",
              "url": "https://www.marifahtax.com",
              "telephone": "+971505815245",
              "address": { "@type": "PostalAddress", "addressLocality": "Dubai", "addressCountry": "AE" }
            },
            "areaServed": { "@type": "Country", "name": "United Arab Emirates" },
            "offers": [
              { "@type": "Offer", "name": "Corporate Tax Registration", "price": "499", "priceCurrency": "AED" },
              { "@type": "Offer", "name": "Corporate Tax Return Filing", "price": "1999", "priceCurrency": "AED" }
            ]
          })
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map((f) => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } })),
          }),
        }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-primary/10">
        <div className="relative h-72 w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1600&q=90"
            alt="Corporate Tax consultants in the UAE reviewing financial documents"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/90" />
        </div>
        <div className="max-w-4xl mx-auto relative px-4 sm:px-6 pb-10">
          <div className="flex items-start gap-4 mt-2">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6 sm:w-7 sm:h-7 text-primary" />
            </div>
            <div>
              <span className="inline-block text-xs font-bold tracking-widest uppercase text-gold bg-primary/10 border border-primary/20 px-3 py-1 rounded-full mb-3">
                High Demand
              </span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2 leading-tight"
              >
                Corporate Tax Consultants in UAE
              </motion.h1>
              <p className="text-muted-foreground text-sm tracking-wide">Registration · Return filing · Advisory · Dubai, Abu Dhabi, Sharjah & all Emirates</p>
            </div>
          </div>
          <p className="mt-5 text-muted-foreground leading-relaxed text-sm sm:text-base border-l-2 border-primary/40 pl-4">
            Every UAE company must register for Corporate Tax and file a return each year, even when no tax is due. Our experienced tax professionals handle registration, returns and reliefs for mainland and free zone businesses, so you avoid the AED 10,000 late registration penalty and late filing fines. Registration from AED 499.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={() => setConsultancyOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Book Free Consultation
            </button>
            <a
              href={`https://wa.me/${content.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-5 py-3 rounded-full text-sm font-semibold hover:bg-primary/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">

        {/* WHAT'S INCLUDED */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">What Our Corporate Tax Consultants Do for You</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {included.map((pt, i) => (
              <div key={i} className="flex items-start gap-3 bg-card border border-primary/10 rounded-xl px-4 py-3 hover:border-primary/30 transition-colors">
                <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{pt}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* HOW WE HELP */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">Our Corporate Tax Services in the UAE</h2>
          <div className="space-y-4">
            {[
              { title: "Corporate Tax Registration — AED 499", body: "We register your business with the FTA for Corporate Tax via the EmaraTax portal. Document preparation, submission, and follow-up all handled. Turnaround: 3–5 working days." },
              { title: "Corporate Tax Return Filing — AED 1,999", body: "We prepare your annual Corporate Tax return based on your audited or management accounts, calculate your taxable income correctly, and file before the FTA deadline." },
              { title: "Tax Impact Assessment", body: "Not sure how Corporate Tax affects your business? We analyse your current financials and project your tax liability — so there are no surprises at year-end." },
              { title: "Free Zone Eligibility Review", body: "Qualifying Free Zone Persons can benefit from a 0% rate on qualifying income. We assess your eligibility and structure your filing accordingly." },
              { title: "Small Business Relief Election", body: "If your revenue is AED 3 million or less in the tax period and every earlier one, you may elect Small Business Relief and be treated as having no taxable income (available for tax periods ending on or before 31 December 2029). We check your eligibility and make the election in your return." },
              { title: "Corporate Tax Deregistration", body: "If your business ceases, merges, or no longer meets registration criteria, we manage the full deregistration process with FTA." },
            ].map((sec, i) => (
              <div key={i} className="bg-card border border-primary/10 rounded-2xl p-6 hover:border-primary/25 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <span className="text-primary font-bold text-xs">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{sec.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed sm:pl-10">{sec.body}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* WHO MUST REGISTER */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">Who Must Register for Corporate Tax in the UAE?</h2>
          <div className="rounded-2xl border border-primary/20 overflow-hidden">
            <div className="grid grid-cols-2 bg-primary/10 px-4 sm:px-6 py-3 border-b border-primary/20">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Business Type</span>
              <span className="text-xs font-bold uppercase tracking-widest text-primary text-right">Registration</span>
            </div>
            {whoMustRegister.map((row, i) => (
              <div key={i} className="grid grid-cols-2 px-4 sm:px-6 py-3 border-b border-primary/10 last:border-0 bg-card hover:bg-primary/5 transition-colors">
                <span className="text-sm text-muted-foreground">{row.type}</span>
                <span className="text-sm font-semibold text-foreground text-right">{row.required}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 pl-1">Registration and an annual return are required even if you owe no tax, for example under Small Business Relief or as a Qualifying Free Zone Person. Read more: <a href="/blog/corporate-tax-registration-deadline-uae" className="text-primary hover:underline">Corporate Tax registration deadlines</a> · <a href="/blog/corporate-tax-for-freelancers-uae-complete-guide" className="text-primary hover:underline">Corporate Tax for freelancers</a>.</p>
        </motion.div>

        {/* DEADLINES & PENALTIES */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.19 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">Corporate Tax Deadlines and Penalties</h2>
          <div className="rounded-2xl border border-primary/20 overflow-hidden">
            {[
              ["Return filing and tax payment", "Within 9 months after the end of your tax period"],
              ["Year ending 31 March", "Return due by 31 December of the same year"],
              ["Year ending 31 December", "Return due by 30 September of the next year"],
              ["Late registration", "AED 10,000 penalty"],
              ["Late return", "AED 500 per month for the first 12 months, then AED 1,000 per month"],
              ["Record keeping", "Keep records for 7 years after the end of the tax period"],
            ].map(([k, v], i) => (
              <div key={i} className="grid grid-cols-2 gap-3 px-4 sm:px-6 py-3 border-b border-primary/10 last:border-0 bg-card">
                <span className="text-sm text-muted-foreground">{k}</span>
                <span className="text-sm font-semibold text-foreground text-right">{v}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 pl-1">
            See every fine in our <a href="/blog/uae-tax-penalties-2026-every-fta-fine-explained-and-what-changed-on-14-april" className="text-primary hover:underline">UAE tax penalties guide</a>, check yours with the <a href="/uae-tax-penalty-calculator" className="text-primary hover:underline">penalty calculator</a>, or use the <a href="/blog/corporate-tax-return-deadline-31-december-2026-checklist" className="text-primary hover:underline">31 December 2026 return checklist</a>.
          </p>
        </motion.div>

        {/* HOW TO CHOOSE */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.195 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">How to Choose a Tax Consultant in the UAE</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">
            Searching for the top tax consultancy in the UAE usually brings up long lists of firms. These questions help you compare them on what matters for your business:
          </p>
          <ul className="space-y-3">
            {[
              ["Do they explain the rules in plain language?", "You should understand why you owe tax, or why you don't, before anything is filed."],
              ["Are the fees fixed and written down?", "Ask for a written quote that says what is included: registration, the return, elections and follow-up questions from the FTA."],
              ["Do they check reliefs and exemptions?", "Small Business Relief, the Qualifying Free Zone Person rules, losses and the participation exemption can all change what you pay."],
              ["Do they work from your real records?", "A good consultant reconciles the return to your accounts and keeps the working papers for the 7-year record period."],
              ["Can they handle VAT and accounting too?", "Corporate Tax, VAT and your books affect each other. One team for all three avoids gaps."],
              ["How quickly do they respond?", "Deadlines are fixed. Check who will handle your file and how fast they reply."],
            ].map(([t, b], i) => (
              <li key={i} className="flex items-start gap-3 bg-card border border-primary/10 rounded-xl px-4 py-3">
                <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="text-sm"><span className="font-semibold text-foreground">{t}</span> <span className="text-muted-foreground">{b}</span></span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted-foreground mt-3 pl-1">
            We also help with <a href="/vat-consultancy-dubai" className="text-primary hover:underline">VAT</a>, <a href="/accounting-bookkeeping-services-dubai" className="text-primary hover:underline">accounting and bookkeeping</a>, <a href="/blog/free-zone-corporate-tax-uae-complete-guide" className="text-primary hover:underline">free zone Corporate Tax</a> and <a href="/blog/transfer-pricing-in-the-uae-for-smes-related-parties-and-disclosure" className="text-primary hover:underline">transfer pricing</a>, for businesses in Dubai, <a href="/tax-consultants-abu-dhabi" className="text-primary hover:underline">Abu Dhabi</a>, <a href="/tax-consultants-sharjah" className="text-primary hover:underline">Sharjah</a> and the other Emirates.
          </p>
        </motion.div>

        {/* PRICING */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">Corporate Tax Consultant Fees</h2>
          <div className="rounded-2xl border border-primary/20 overflow-hidden">
            {pricing.map((row, i) => (
              <div key={i} className={`flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-primary/10 last:border-0 ${row.highlight ? "bg-primary/10" : "bg-card"}`}>
                <div className="flex items-center gap-3 min-w-0">
                  {row.highlight && <BadgeCheck className="w-4 h-4 text-primary shrink-0" />}
                  <span className={`text-sm ${row.highlight ? "text-foreground font-semibold" : "text-muted-foreground"}`}>{row.label}</span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-sm font-bold ${row.highlight ? "text-primary text-base" : "text-foreground"}`}>{row.price}</span>
                  {"buyOnline" in row && row.buyOnline && <AddToCartButton size="sm" />}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3 pl-1">* No hidden charges. What you see is what you pay.</p>
        </motion.div>

        {/* BUY ONLINE */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.21 }}>
          <BuyRegistrationCard />
        </motion.div>

        {/* TESTIMONIALS */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">What Our Clients Say</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {FEATURED_REVIEWS.slice(0, 3).map((r) => (
              <ReviewCard key={r.id} review={r} clamp />
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <a href="/reviews" className="text-primary hover:underline">Read all reviews →</a>
            <a href="/reviews#write" className="text-primary hover:underline">Write a review</a>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24 }}>
          <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-5">Corporate Tax FAQs</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-card border border-primary/10 rounded-2xl overflow-hidden hover:border-primary/25 transition-colors">
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-semibold text-foreground pr-4">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-primary shrink-0 transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                </button>
                <div className={`px-5 pb-4 ${openFaq === i ? "" : "hidden"}`}>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.26 }}
          className="bg-card border border-primary/20 rounded-2xl p-6 sm:p-8 flex flex-col items-start gap-5"
        >
          <div>
            <h3 className="text-lg font-bold text-foreground mb-1">Talk to a Corporate Tax Consultant Today</h3>
            <p className="text-sm text-muted-foreground">Late registration costs AED 10,000 and late returns are fined every month. Book a free consultation and our team will tell you exactly what your business needs to file, and when.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <button
              onClick={() => setConsultancyOpen(true)}
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity w-full sm:w-auto"
            >
              Book Free Consultation
            </button>
            <a
              href={`https://wa.me/${content.whatsapp}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-primary text-primary px-5 py-3 rounded-full text-sm font-semibold hover:bg-primary/10 transition-colors w-full sm:w-auto"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp
            </a>
          </div>
        </motion.div>

      </div>

      {/* RELATED SERVICES */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-4">
        <h2 className="text-xs font-bold tracking-widest uppercase text-gold mb-5">Related Services</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {(relatedServices("/corporate-tax-consultants-uae") ?? []).map((l) => (
            <a key={l.href} href={l.href} className="group flex items-center justify-between gap-3 bg-card border border-primary/10 rounded-xl px-4 py-3 hover:border-primary/30 transition-colors">
              <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{l.label}</span>
              <ArrowRight className="w-4 h-4 text-primary shrink-0" />
            </a>
          ))}
        </div>
      </section>

      <ConsultancyForm open={consultancyOpen} onOpenChange={setConsultancyOpen} />
    </SiteShell>
  );
}

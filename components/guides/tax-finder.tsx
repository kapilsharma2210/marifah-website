"use client";

import { useState } from "react";
import { Choice, toolBox, toolLeft, toolRight } from "./fields";

type Who = "employee" | "landlord" | "investor" | "freelancer" | "company" | "freezone";
const ANSWERS: Record<Who, { title: string; lines: string[]; href: string; link: string }> = {
  employee: { title: "No tax on your salary", lines: ["Salary, bonuses and allowances are not taxed, and there is nothing to file.", "You pay 5% VAT inside the price of most things you buy.", "UAE and GCC nationals pay pension contributions. Other nationalities do not."], href: "/blog/is-there-personal-income-tax-in-the-uae", link: "Personal income tax explained" },
  landlord: { title: "No income tax on rent in your own name", lines: ["Rent and property gains are outside Corporate Tax when no licence is held or needed.", "Shops, offices and warehouses carry 5% VAT. You must register once that rent passes AED 375,000 in 12 months.", "Letting holiday homes under a Dubai tourism permit counts as a business."], href: "/blog/vat-on-residential-vs-commercial-property-uae", link: "VAT on residential and commercial property" },
  investor: { title: "No tax on personal investments", lines: ["Dividends and gains on your own shares and savings are not taxed.", "This stops applying if you trade as a licensed or commercial business.", "Your home country may still tax you."], href: "/blog/is-there-personal-income-tax-in-the-uae", link: "Investments and capital gains for individuals" },
  freelancer: { title: "Corporate Tax only above AED 1 million turnover", lines: ["Up to AED 1 million of business turnover in a calendar year, there is no Corporate Tax.", "Above it, profit is taxed at 0% up to AED 375,000 and 9% after that.", "VAT registration is separate and starts at AED 375,000 of taxable sales."], href: "/freelancer-tax-uae", link: "Freelancer tax calculator" },
  company: { title: "Corporate Tax, and VAT if you pass the threshold", lines: ["Every company must register for Corporate Tax and file each year, even with no profit.", "The first AED 375,000 of taxable income is at 0%, the rest at 9%.", "VAT registration is compulsory above AED 375,000 of taxable sales in 12 months."], href: "/corporate-tax-calculator-uae", link: "Corporate Tax calculator" },
  freezone: { title: "0% is possible, but not automatic", lines: ["A free zone company must register and file like any other.", "A Qualifying Free Zone Person pays 0% on qualifying income and 9% on the rest.", "Without that status, the normal 0% and 9% bands apply."], href: "/blog/qualifying-free-zone-person-checklist-de-minimis-uae", link: "Check if you qualify for 0%" },
};

export function TaxFinder() {
  const [who, setWho] = useState<Who>("employee");
  const a = ANSWERS[who];
  return (
    <div className={toolBox}>
      <div className={toolLeft}>
        <Choice<Who> legend="Which one describes you?" value={who} onChange={setWho}
          options={[
            { value: "employee", label: "I have a job" },
            { value: "landlord", label: "I rent out property" },
            { value: "investor", label: "I invest my own money" },
            { value: "freelancer", label: "I freelance or run a sole establishment" },
            { value: "company", label: "I own a mainland company" },
            { value: "freezone", label: "I own a free zone company" },
          ]} />
      </div>
      <div className={toolRight} aria-live="polite">
        <p className="text-xl font-bold text-foreground mb-3 leading-snug">{a.title}</p>
        <ul className="space-y-2.5 list-disc pl-5 text-sm leading-6 text-foreground/80">{a.lines.map((l) => <li key={l}>{l}</li>)}</ul>
        <a href={a.href} className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">{a.link}</a>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { aed, freelancer, num } from "@/lib/guide-calcs";
import { Big, Line, MoneyField, toolBox, toolLeft, toolRight } from "./fields";

export function FreelancerCalculator() {
  const [turnover, setTurnover] = useState("1,200,000");
  const [costs, setCosts] = useState("300,000");
  const [year, setYear] = useState(2026);
  const t = num(turnover);
  const r = freelancer({ turnover: t, costs: num(costs), vatable: t });
  return (
    <div className={toolBox}>
      <div className={toolLeft}>
        <MoneyField id="fl-turnover" label="Business turnover in the calendar year" value={turnover} onChange={setTurnover}
          hint="Everything you invoiced, before costs, from all your freelance work and sole establishments. Leave out salary." />
        <MoneyField id="fl-costs" label="Business costs" value={costs} onChange={setCosts} hint="Only costs for the business, with invoices or receipts to prove them." />
        <div>
          <label htmlFor="fl-year" className="text-sm font-medium text-foreground block mb-1.5">Calendar year</label>
          <select id="fl-year" value={year} onChange={(e) => setYear(Number(e.target.value))} className="h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground">
            {[2025, 2026, 2027].map((y) => <option key={y}>{y}</option>)}
          </select>
        </div>
      </div>
      <div className={toolRight}>
        <Big label={r.sbrPossible ? "Corporate Tax if you do not choose relief" : "Corporate Tax"} value={aed(r.tax)} />
        {r.inCt ? (
          <>
            <Line label="Business profit" value={aed(r.profit)} />
            <Line label="Register for Corporate Tax by" value={`31 March ${year + 1}`} />
            <Line label="File and pay by" value={`30 September ${year + 1}`} />
            {r.sbrPossible && <Line label="With Small Business Relief" value="AED 0" strong />}
            {r.sbrPossible && <p className="mt-3 text-sm leading-6 text-foreground/80">The relief is open to UAE residents whose revenue has been AED 3 million or less in this and every earlier tax period. You choose it in the return, so you must still register and file.</p>}
          </>
        ) : (
          <p className="text-sm leading-6 text-foreground/80">Your turnover is not over AED 1 million, so there is no Corporate Tax to register for or pay for {year}.</p>
        )}
        <div className="mt-5 rounded-xl bg-background border border-border px-4 py-4">
          <p className="text-base font-bold text-foreground">
            {r.vatStatus === "must" ? "VAT: registration looks compulsory" : r.vatStatus === "may" ? "VAT: registration is optional" : "VAT: no need to register now"}
          </p>
          <p className="text-sm leading-6 text-foreground/75 mt-1">
            {r.vatStatus === "must" ? "Your turnover is over AED 375,000. If it is taxable (at 5% or 0%), you must register within 30 days of passing that amount in any 12 months."
              : r.vatStatus === "may" ? "You are over the AED 187,500 voluntary threshold but not over AED 375,000."
              : "You are at or below AED 187,500 of turnover."}
          </p>
        </div>
        <p className="mt-4 text-xs text-muted-foreground leading-5">An estimate for a UAE resident individual. Registration dates assume this is the first year you pass AED 1 million. A company you own is taxed separately.</p>
      </div>
    </div>
  );
}

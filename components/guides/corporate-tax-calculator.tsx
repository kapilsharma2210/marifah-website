"use client";

import { useState } from "react";
import { aed, corporateTax, ctDueDate, CT_RATE, num, SBR_LIMIT, INDIVIDUAL_LIMIT } from "@/lib/guide-calcs";
import { Big, Check, Choice, Line, MoneyField, toolBox, toolLeft, toolRight } from "./fields";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
type Kind = "company" | "qfzp" | "individual";

export function CorporateTaxCalculator() {
  const [kind, setKind] = useState<Kind>("company");
  const [revenue, setRevenue] = useState("4,000,000");
  const [profit, setProfit] = useState("1,000,000");
  const [other, setOther] = useState("");
  const [fines, setFines] = useState("");
  const [ent, setEnt] = useState("");
  const [exempt, setExempt] = useState("");
  const [losses, setLosses] = useState("");
  const [past, setPast] = useState(true);
  const [elect, setElect] = useState(true);
  const [month, setMonth] = useState(11);
  const [year, setYear] = useState(2026);

  const rev = num(revenue);
  const r = corporateTax({ profit: num(profit), nonDeductible: num(fines), entertainment: num(ent), exemptIncome: num(exempt), lossesBroughtForward: num(losses) });
  const outside = kind === "individual" && rev <= INDIVIDUAL_LIMIT;
  const sbr = kind !== "qfzp" && !outside && rev <= SBR_LIMIT && past;
  const useSbr = sbr && elect;
  const qfzpTax = Math.round(num(other) * CT_RATE * 100) / 100;
  const tax = kind === "qfzp" ? qfzpTax : outside || useSbr ? 0 : r.tax;
  const m0 = kind === "individual" ? 11 : month;

  return (
    <div className={toolBox}>
      <div className={toolLeft}>
        <Choice<Kind> legend="Who is paying?" value={kind} onChange={setKind}
          options={[
            { value: "company", label: "Company (mainland or free zone at 9%)" },
            { value: "qfzp", label: "Qualifying Free Zone Person" },
            { value: "individual", label: "Freelancer or sole establishment" },
          ]} />

        {kind === "qfzp" ? (
          <>
            <MoneyField id="ct-profit" label="Qualifying income (after costs)" value={profit} onChange={setProfit} hint="Taxed at 0%." />
            <MoneyField id="ct-other" label="Other taxable income (after costs)" value={other} onChange={setOther} hint="Taxed at 9% from the first dirham. The AED 375,000 band does not apply." />
          </>
        ) : (
          <>
            <MoneyField id="ct-revenue" label={kind === "individual" ? "Business turnover for the calendar year" : "Revenue for the year"} value={revenue} onChange={setRevenue}
              hint={kind === "individual" ? "All your businesses added together. Leave out salary, personal investments and rent that needs no licence." : "Decides whether you can choose Small Business Relief."} />
            <MoneyField id="ct-profit" label="Accounting net profit before tax" value={profit} onChange={setProfit} hint="From your profit and loss account." />
            <details className="rounded-xl border border-border px-4 py-3">
              <summary className="text-sm font-semibold text-primary cursor-pointer">Add adjustments and past losses</summary>
              <div className="pt-4 space-y-5">
                <MoneyField id="ct-fines" label="Fines, penalties and other non-deductible costs" value={fines} onChange={setFines} />
                <MoneyField id="ct-ent" label="Client entertainment in your costs" value={ent} onChange={setEnt} hint="Only half is deductible, so the other half is added back." />
                <MoneyField id="ct-exempt" label="Exempt income in your profit" value={exempt} onChange={setExempt} hint="For example, dividends from UAE companies." />
                <MoneyField id="ct-losses" label="Tax losses from earlier years" value={losses} onChange={setLosses} hint="They can cover up to 75% of this year's taxable income." />
              </div>
            </details>
            {!outside && rev <= SBR_LIMIT && (
              <div className="space-y-2">
                <Check checked={past} onChange={setPast}>Revenue was also AED 3 million or less in every earlier tax period</Check>
                {past && <Check checked={elect} onChange={setElect}>Choose Small Business Relief</Check>}
              </div>
            )}
          </>
        )}

        {kind !== "individual" && (
          <div>
            <label htmlFor="ct-month" className="text-sm font-medium text-foreground block mb-1.5">Financial year ends in</label>
            <div className="flex gap-2">
              <select id="ct-month" value={month} onChange={(e) => setMonth(Number(e.target.value))} className="h-12 flex-1 rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground">
                {MONTHS.map((m, i) => <option key={m} value={i}>{m}</option>)}
              </select>
              <select aria-label="Year" value={year} onChange={(e) => setYear(Number(e.target.value))} className="h-12 rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground">
                {[2025, 2026, 2027, 2028].map((y) => <option key={y}>{y}</option>)}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className={toolRight}>
        <Big label="Estimated Corporate Tax" value={aed(tax)} />
        {kind === "qfzp" ? (
          <>
            <Line label="Qualifying income at 0%" value={aed(num(profit))} />
            <Line label="Other income at 9%" value={aed(num(other))} />
          </>
        ) : outside ? (
          <p className="text-sm leading-6 text-foreground/80">Your turnover is not over AED 1 million, so you are not subject to Corporate Tax for this year and do not need to register for it.</p>
        ) : (
          <>
            <Line label="Taxable income before losses" value={aed(Math.max(0, r.beforeLosses))} />
            {r.lossUsed > 0 && !useSbr && <Line label="Losses used" value={`− ${aed(r.lossUsed)}`} />}
            {useSbr ? (
              <Line label="Small Business Relief" value="Taxable income treated as nil" />
            ) : (
              <>
                <Line label="Taxed at 0%" value={aed(Math.min(r.taxable, 375_000))} />
                <Line label="Taxed at 9%" value={aed(Math.max(0, r.taxable - 375_000))} />
                {r.lossLeft > 0 && <Line label="Losses to carry forward" value={aed(r.lossLeft)} />}
              </>
            )}
            {useSbr && r.tax > 0 && <p className="mt-4 text-sm leading-6 text-foreground/80">Without the relief the tax would be {aed(r.tax)}. You choose the relief in the return; it is not automatic, and losses from that year cannot be carried forward.</p>}
          </>
        )}
        {!outside && (
          <div className="mt-5 rounded-xl bg-background border border-border px-4 py-4">
            <p className="text-sm text-foreground/75">Return and payment due by</p>
            <p className="text-lg font-bold text-foreground">{ctDueDate(year, m0)}</p>
            <p className="text-xs text-muted-foreground mt-1 leading-5">
              {kind === "individual" ? `For the ${year} calendar year. ` : ""}A return is due even when the tax is nil.
            </p>
            {kind === "individual" && (
              <select aria-label="Calendar year" value={year} onChange={(e) => setYear(Number(e.target.value))} className="mt-3 h-10 rounded-lg border border-input bg-background px-3 text-sm text-foreground">
                {[2025, 2026, 2027, 2028].map((y) => <option key={y}>{y}</option>)}
              </select>
            )}
          </div>
        )}
        <p className="mt-4 text-xs text-muted-foreground leading-5">An estimate for a 12-month tax period. It does not cover tax groups, interest limits, transfer pricing adjustments, foreign tax credits or the 15% top-up tax on large multinational groups.</p>
      </div>
    </div>
  );
}

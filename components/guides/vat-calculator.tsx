"use client";

import { useState } from "react";
import { aed, num, vat, VAT_MANDATORY, VAT_VOLUNTARY } from "@/lib/guide-calcs";
import { Big, Choice, Line, MoneyField, toolBox, toolLeft, toolRight } from "./fields";

export function VatCalculator() {
  const [mode, setMode] = useState<"add" | "remove">("add");
  const [amount, setAmount] = useState("1,000");
  const [sales, setSales] = useState("");
  const r = vat(num(amount), mode);
  const s = num(sales);
  return (
    <div className="space-y-5">
      <div className={toolBox}>
        <div className={toolLeft}>
          <Choice legend="What do you want to do?" value={mode} onChange={setMode}
            options={[{ value: "add", label: "Add VAT to a price" }, { value: "remove", label: "Take VAT out of a total" }]} />
          <MoneyField id="vat-amount" label={mode === "add" ? "Price before VAT" : "Total including VAT"} value={amount} onChange={setAmount}
            hint={mode === "add" ? "The amount you charge before tax." : "The amount on the receipt or invoice, with the 5% already in it."} />
        </div>
        <div className={toolRight}>
          <Big label={mode === "add" ? "Total to charge" : "Price before VAT"} value={aed(mode === "add" ? r.gross : r.net, 2)} />
          <Line label="Price before VAT" value={aed(r.net, 2)} />
          <Line label="VAT at 5%" value={aed(r.vat, 2)} />
          <Line label="Total including VAT" value={aed(r.gross, 2)} strong />
        </div>
      </div>

      <div className={toolBox}>
        <div className={toolLeft}>
          <MoneyField id="vat-sales" label="Do I need to register? Enter your taxable sales and imports for the last 12 months" value={sales} onChange={setSales}
            hint="Include sales at 5% and at 0%. Leave out exempt income, such as rent from homes, and salaries." />
        </div>
        <div className={toolRight} aria-live="polite">
          {s === 0 ? (
            <p className="text-sm leading-6 text-foreground/75">Enter a figure to compare it with the AED 375,000 and AED 187,500 thresholds for UAE residents.</p>
          ) : s > VAT_MANDATORY ? (
            <><p className="text-lg font-bold text-foreground mb-1">You must register for VAT</p>
              <p className="text-sm leading-6 text-foreground/80">You are over AED 375,000. Apply on EmaraTax within 30 days of passing it. The penalty for registering late is AED 10,000.</p></>
          ) : s > VAT_VOLUNTARY ? (
            <><p className="text-lg font-bold text-foreground mb-1">You can register if you want to</p>
              <p className="text-sm leading-6 text-foreground/80">You are over the AED 187,500 voluntary threshold. Registration becomes compulsory if you pass AED 375,000, or expect to in the next 30 days.</p></>
          ) : (
            <><p className="text-lg font-bold text-foreground mb-1">You do not need to register now</p>
              <p className="text-sm leading-6 text-foreground/80">You are at or below AED 187,500. You may still register voluntarily if your taxable expenses are above that amount. Check again as sales grow, and if you expect to pass AED 375,000 in the next 30 days.</p></>
          )}
        </div>
      </div>
    </div>
  );
}

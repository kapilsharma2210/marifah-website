"use client";

import { useState } from "react";
import { eInvoicing, type EInvAnswers } from "@/lib/guide-calcs";
import { Choice, Line, toolBox, toolLeft, toolRight } from "./fields";

export function EInvoicingChecker() {
  const [a, setA] = useState<Partial<EInvAnswers>>({});
  const r = a.who ? eInvoicing(a as EInvAnswers) : null;
  const askCustomers = a.who === "company" || (a.who === "individual" && a.vatPerson);
  return (
    <div className={toolBox}>
      <div className={toolLeft}>
        <Choice legend="1. Who issues the invoices?" value={a.who} onChange={(who) => setA({ who })}
          options={[
            { value: "company", label: "A company (LLC, free zone company, branch)" },
            { value: "individual", label: "An individual (freelancer, sole establishment)" },
            { value: "government", label: "A government entity" },
          ]} />
        {a.who === "individual" && (
          <Choice legend="2. Are you VAT registered, or over AED 375,000 of taxable sales in 12 months?" value={a.vatPerson === undefined ? undefined : a.vatPerson ? "yes" : "no"}
            onChange={(v) => setA({ who: "individual", vatPerson: v === "yes" })} options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No" }]} />
        )}
        {askCustomers && (
          <Choice legend={`${a.who === "individual" ? 3 : 2}. Who do you sell to?`} value={a.customers} onChange={(customers) => setA({ ...a, customers, large: undefined })}
            options={[
              { value: "business", label: "Businesses or government" },
              { value: "consumers", label: "Only consumers" },
              { value: "both", label: "Both" },
            ]} />
        )}
        {askCustomers && a.customers && a.customers !== "consumers" && (
          <Choice legend={`${a.who === "individual" ? 4 : 3}. What was your revenue in your latest financial year?`} value={a.large === undefined ? undefined : a.large ? "large" : "small"}
            onChange={(v) => setA({ ...a, large: v === "large" })}
            options={[{ value: "small", label: "Below AED 50 million" }, { value: "large", label: "AED 50 million or more" }]} />
        )}
      </div>
      <div className={toolRight} aria-live="polite">
        {!r ? (
          <p className="text-sm leading-6 text-foreground/75">Answer the questions to see whether you are covered, and the date you must start.</p>
        ) : (
          <>
            <p className="text-xl font-bold text-foreground mb-3 leading-snug">{r.title}</p>
            {r.asp && <Line label="Appoint an Accredited Service Provider by" value={r.asp} />}
            {r.start && <Line label="Issue e-invoices from" value={r.start} strong />}
            <p className="mt-4 text-sm leading-6 text-foreground/80">{r.why}</p>
            {r.status === "in" && <p className="mt-3 text-sm leading-6 text-foreground/80">Some transactions are excluded even when the business is covered. See the list below.</p>}
            <button type="button" onClick={() => setA({})} className="mt-5 text-sm font-semibold text-primary hover:underline">Start again</button>
          </>
        )}
      </div>
    </div>
  );
}

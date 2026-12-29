// Calculations behind the tools on the topic pages. Kept free of React so they can be tested.

export const num = (s: string) => {
  const n = Number(String(s).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
export const aed = (n: number, dp = 0) =>
  `AED ${n.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp })}`;
const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

// ── VAT ──────────────────────────────────────────────────────────────────
export const VAT_RATE = 0.05;
export const VAT_MANDATORY = 375_000;
export const VAT_VOLUNTARY = 187_500;

export function vat(amount: number, mode: "add" | "remove") {
  const net = mode === "add" ? round2(amount) : round2(amount / (1 + VAT_RATE));
  const gross = mode === "add" ? round2(amount * (1 + VAT_RATE)) : round2(amount);
  return { net, vat: round2(gross - net), gross };
}

// ── Corporate Tax ────────────────────────────────────────────────────────
export const CT_BAND = 375_000;
export const CT_RATE = 0.09;
export const CT_LOSS_CAP = 0.75;
export const SBR_LIMIT = 3_000_000;
export const INDIVIDUAL_LIMIT = 1_000_000;

/** Tax on ordinary taxable income: 0% up to AED 375,000, 9% above it. */
export const ctOn = (taxable: number) => round2(Math.max(0, taxable - CT_BAND) * CT_RATE);

export type CtInput = {
  profit: number;
  /** Fines, penalties and other costs that are not deductible at all. */
  nonDeductible: number;
  /** Client entertainment included in the accounts; half of it is added back. */
  entertainment: number;
  exemptIncome: number;
  lossesBroughtForward: number;
};

export function corporateTax(i: CtInput) {
  const beforeLosses = i.profit + i.nonDeductible + i.entertainment * 0.5 - i.exemptIncome;
  const cap = Math.max(0, beforeLosses) * CT_LOSS_CAP;
  const lossUsed = Math.min(Math.max(0, i.lossesBroughtForward), cap);
  const taxable = Math.max(0, beforeLosses - lossUsed);
  return {
    beforeLosses,
    lossUsed,
    lossLeft: Math.max(0, i.lossesBroughtForward) - lossUsed + Math.max(0, -beforeLosses),
    taxable,
    tax: ctOn(taxable),
  };
}

const LAST = (y: number, m0: number) => new Date(Date.UTC(y, m0 + 1, 0));

/** Return and payment deadline: 9 months after the end of the tax period. `m0` is 0–11. */
export function ctDueDate(endYear: number, m0: number): string {
  return LAST(endYear, m0 + 9).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// ── Freelancers and sole establishments ──────────────────────────────────
export function freelancer(i: { turnover: number; costs: number; vatable: number }) {
  const inCt = i.turnover > INDIVIDUAL_LIMIT;
  const profit = Math.max(0, i.turnover - i.costs);
  const sbrPossible = inCt && i.turnover <= SBR_LIMIT;
  const vatStatus: "must" | "may" | "no" = i.vatable > VAT_MANDATORY ? "must" : i.vatable > VAT_VOLUNTARY ? "may" : "no";
  return { inCt, profit, tax: inCt ? ctOn(profit) : 0, sbrPossible, vatStatus };
}

// ── E-invoicing ──────────────────────────────────────────────────────────
export type EInvAnswers = {
  who: "company" | "individual" | "government";
  /** Individuals only: registered, or required to register, for VAT. */
  vatPerson?: boolean;
  customers?: "consumers" | "business" | "both";
  large?: boolean;
};
export type EInvResult = { status: "in" | "out"; title: string; asp?: string; start?: string; why: string };

export function eInvoicing(a: EInvAnswers): EInvResult | null {
  if (a.who === "individual") {
    if (a.vatPerson === undefined) return null;
    if (!a.vatPerson)
      return {
        status: "out",
        title: "E-invoicing does not apply to your business transactions",
        why: "You are an individual who is neither registered nor required to register for VAT. Ministerial Decision No. 269 of 2026 excludes these transactions. Check again if your taxable sales approach AED 375,000 in 12 months.",
      };
  }
  if (a.who === "government")
    return {
      status: "in",
      title: "Government entity: go live by 1 October 2027",
      asp: "31 March 2027",
      start: "1 October 2027",
      why: "Government entities have their own start date. Activities carried out in a sovereign capacity, and not in competition with the private sector, are excluded.",
    };
  if (!a.customers) return null;
  if (a.customers === "consumers")
    return {
      status: "out",
      title: "You are outside e-invoicing for now",
      why: "Sales to consumers are excluded until the Minister of Finance sets a date. If you make even one kind of sale to businesses or government, those sales are in scope. Tax invoice rules under the VAT law still apply.",
    };
  if (a.large === undefined) return null;
  const mix = a.customers === "both" ? " Your sales to consumers stay outside the system for now, so you need a way to separate the two." : "";
  return a.large
    ? {
        status: "in",
        title: "Large business: go live by 1 January 2027",
        asp: "30 October 2026",
        start: "1 January 2027",
        why: `Your revenue is AED 50 million or more, so you are in the first phase. If you missed the date for appointing a service provider, do it now: the penalty grows every month.${mix}`,
      }
    : {
        status: "in",
        title: "Your start date is 1 July 2027",
        asp: "31 March 2027",
        start: "1 July 2027",
        why: `Your revenue is below AED 50 million, so you are in the second phase. A small business is not exempt; it only starts later.${mix}`,
      };
}

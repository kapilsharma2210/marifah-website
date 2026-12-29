"use client";

import { useState } from "react";
import { Choice, toolBox, toolLeft, toolRight } from "./fields";

type Res = "yes" | "no";

export function BankRouteFinder() {
  const [owner, setOwner] = useState<Res>();
  const [signatory, setSignatory] = useState<Res>();
  const [type, setType] = useState<"service" | "trading">();
  const ready = type && (owner === "yes" || (owner === "no" && signatory));
  const route =
    owner === "yes"
      ? { title: "Apply as a UAE resident", body: "You can use the widest choice of banks, and most online applications are open to you. A low-risk SME's account must be opened within three business days once the bank has every document it needs.", href: "/blog/open-business-bank-account-uae-residents", link: "Read the full guide for residents" }
      : signatory === "yes"
        ? { title: "Apply with your UAE-resident signatory", body: "A partner, manager or attorney with an Emirates ID opens the way to online applications at several banks. Set signing rules so that you keep control of larger payments.", href: "/blog/open-business-bank-account-uae-non-residents", link: "Read the full guide for non-residents" }
        : { title: "Apply as a non-resident, or get a visa first", body: "Some banks accept companies whose owners all live abroad, usually through their business banking team with a video call or a meeting. Allow several weeks. A residence visa through your company takes longer to set up but gives you every option residents have.", href: "/blog/open-business-bank-account-uae-non-residents", link: "Read the full guide for non-residents" };
  return (
    <div className={toolBox}>
      <div className={toolLeft}>
        <Choice<Res> legend="Do you, the owner, live in the UAE with an Emirates ID?" value={owner} onChange={(v) => { setOwner(v); setSignatory(undefined); }}
          options={[{ value: "yes", label: "Yes" }, { value: "no", label: "No, I live abroad" }]} />
        {owner === "no" && (
          <Choice<Res> legend="Can someone who lives in the UAE be a signatory?" value={signatory} onChange={setSignatory}
            options={[{ value: "yes", label: "Yes, a partner, manager or attorney" }, { value: "no", label: "No" }]} />
        )}
        <Choice legend="What does the company do?" value={type} onChange={setType}
          options={[{ value: "service", label: "Services or consulting" }, { value: "trading", label: "Buying and selling goods" }]} />
      </div>
      <div className={toolRight} aria-live="polite">
        {!ready ? (
          <p className="text-sm leading-6 text-foreground/75">Answer the questions to see your route and what kind of account to look for.</p>
        ) : (
          <>
            <p className="text-xl font-bold text-foreground mb-2 leading-snug">{route.title}</p>
            <p className="text-sm leading-6 text-foreground/80">{route.body}</p>
            <p className="mt-5 text-base font-bold text-foreground mb-1">What to look for</p>
            <p className="text-sm leading-6 text-foreground/80">
              {type === "service"
                ? "Low fixed cost and good online banking. An account with no minimum balance and a flat monthly fee usually fits."
                : "Trade finance such as letters of credit, accounts in US dollars or euros, and a relationship manager. Expect a minimum balance at most banks."}
            </p>
            <a href={route.href} className="mt-5 inline-block text-sm font-semibold text-primary hover:underline">{route.link}</a>
          </>
        )}
      </div>
    </div>
  );
}

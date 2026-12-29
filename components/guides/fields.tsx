"use client";

import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";

export const toolBox = "rounded-2xl border border-border bg-card overflow-hidden grid lg:grid-cols-2";
export const toolLeft = "p-5 sm:p-8 space-y-5";
export const toolRight = "p-5 sm:p-8 bg-primary/5 border-t lg:border-t-0 lg:border-l border-border";

export function MoneyField({ id, label, hint, value, onChange }: { id: string; label: string; hint?: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-foreground block mb-1.5">{label}</label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground pointer-events-none">AED</span>
        <Input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          value={value}
          placeholder="0"
          onChange={(e) => {
            const raw = e.target.value.replace(/[^\d.]/g, "");
            const [whole, ...rest] = raw.split(".");
            const grouped = whole.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
            onChange(rest.length ? `${grouped}.${rest.join("").slice(0, 2)}` : grouped);
          }}
          className="h-12 rounded-xl pl-14 text-base"
        />
      </div>
      {hint && <p className="text-xs text-muted-foreground mt-1.5 leading-5">{hint}</p>}
    </div>
  );
}

export function Choice<T extends string>({ legend, options, value, onChange }: { legend: string; options: { value: T; label: string }[]; value?: T; onChange: (v: T) => void }) {
  return (
    <fieldset>
      <legend className="text-sm font-medium text-foreground mb-2">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-xl border px-4 py-2.5 text-sm text-left transition-colors ${
              value === o.value ? "border-primary bg-primary text-primary-foreground font-semibold" : "border-border bg-background text-foreground hover:border-primary"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex items-start gap-3 text-sm leading-6 text-foreground cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 w-4 h-4 accent-[#1B2B5B] shrink-0" />
      <span>{children}</span>
    </label>
  );
}

export function Line({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5 border-b border-border last:border-0">
      <span className="text-sm text-foreground/75">{label}</span>
      <span className={`text-right tabular-nums ${strong ? "text-base font-bold text-foreground" : "text-sm font-semibold text-foreground"}`}>{value}</span>
    </div>
  );
}

export function Big({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-4" aria-live="polite">
      <p className="text-sm font-medium text-foreground/75">{label}</p>
      <p className="text-3xl sm:text-4xl font-bold text-foreground tabular-nums break-words">{value}</p>
    </div>
  );
}

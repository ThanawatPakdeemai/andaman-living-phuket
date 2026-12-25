"use client";

import { useId } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fill } from "@/i18n";
import { useI18n } from "@/i18n/use-i18n";
import { baht, fmt } from "@/lib/loan";
import { useCalculatorStore } from "@/stores/calculator-store";
import { cn } from "@/lib/utils";

type Variant = "section" | "page";

function Field({
  label,
  unit,
  hint,
  ...input
}: { label: string; unit: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <label htmlFor={id} className="flex flex-col gap-1">
      <span className="font-label text-label-md text-light-on-surface-variant">{label}</span>
      <div className="flex items-center border-b border-light-outline-variant focus-within:border-light-secondary py-1.5">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          className="w-full border-0 p-0 bg-transparent font-title text-title-md text-light-on-surface tabular-nums focus:ring-0"
          {...input}
        />
        <span className="font-body text-body-md text-light-on-surface-variant shrink-0 pl-2">{unit}</span>
      </div>
      {hint && <span className="font-body text-body-sm text-light-on-surface-variant">{hint}</span>}
    </label>
  );
}

function Actions({ onReset }: { onReset: () => void }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-center gap-3 pt-2">
      <button type="button" onClick={onReset} className="px-6 py-2.5 rounded-full border border-light-secondary text-light-secondary hover:bg-light-surface-container-low font-label text-label-lg cursor-pointer transition-colors duration-state-change">
        {t.loan.reset}
      </button>
      <button type="submit" className="px-6 py-2.5 rounded-full bg-light-secondary text-light-on-secondary hover:opacity-90 font-label text-label-lg cursor-pointer transition-opacity duration-state-change">
        {t.loan.submit}
      </button>
    </div>
  );
}

const presets = [
  { label: "exampleCondo", amount: 4950000 },
  { label: "exampleCondo", amount: 7490000 },
  { label: "exampleVilla", amount: 16900000 },
] as const;

export function LoanCalculator({ variant = "section" }: { variant?: Variant }) {
  const t = useI18n().t.loan;
  const s = useCalculatorStore();
  const page = variant === "page";
  const narrow = page ? "" : "max-w-xl mx-auto w-full";
  const head = page ? "flex flex-col gap-1" : "text-center flex flex-col gap-1";
  const H = page ? "h2" : "h3";
  const result = cn("bg-light-surface-container-low rounded-lg p-5 text-center flex flex-col gap-2", narrow);
  const big = "font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums";

  return (
    <Tabs value={s.tab} onValueChange={(tab) => s.set({ tab: tab as "monthly" | "limit" })}>
      <TabsList aria-label={t.mode}>
        <TabsTrigger value="monthly">{t.monthlyTab}</TabsTrigger>
        <TabsTrigger value="limit">{t.limitTab}</TabsTrigger>
      </TabsList>

      <TabsContent value="monthly" className="pt-6 flex flex-col gap-6">
        <div className={head}>
          <H className="font-title text-title-lg text-light-on-surface">{t.monthlyTab}</H>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.reducing}</p>
        </div>

        {page && (
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant">{t.examples}</span>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button key={p.amount} type="button" onClick={() => s.applyAmount(p.amount)} className="px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary font-label text-label-md text-light-on-surface cursor-pointer tabular-nums">
                  {fill(t[p.label], { price: baht(p.amount) })}
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            s.calculateMonthly();
          }}
          className={cn("flex flex-col gap-4", narrow)}
        >
          <Field label={t.amount} unit={t.baht} min={100000} step={50000} value={s.amount} onChange={(e) => s.set({ amount: e.target.value })} />
          <Field label={t.rate} unit={t.perYear} min={0.5} max={20} step={0.1} value={s.rate} onChange={(e) => s.set({ rate: e.target.value })} />
          <Field label={t.term} unit={t.years} hint={t.termHint} min={1} max={30} step={1} value={s.years} onChange={(e) => s.set({ years: e.target.value })} />
          <Actions onReset={s.resetMonthly} />
        </form>

        <div className={result} aria-live="polite">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-title text-title-md text-light-on-surface">{t.monthly}</span>
            <span className={big}>{fmt(s.monthly.monthly)}</span>
            <span className="font-body text-body-md text-light-on-surface">{t.baht}*</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface">
            {t.minIncome} <span className="font-title text-title-md text-light-secondary tabular-nums">{fmt(s.monthly.minIncome)}</span> {t.baht}*
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            {t.monthlyNote}
          </p>
        </div>
      </TabsContent>

      <TabsContent value="limit" className="pt-6 flex flex-col gap-6">
        <div className={head}>
          <H className="font-title text-title-lg text-light-on-surface">{t.limitTab}</H>
          {page && <p className="font-body text-body-md text-light-on-surface-variant">{t.limitLead}</p>}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            s.calculateLimit();
          }}
          className={cn("flex flex-col gap-4", narrow)}
        >
          <Field label={t.income} unit={t.baht} min={5000} step={1000} value={s.income} onChange={(e) => s.set({ income: e.target.value })} />
          <Field label={t.debt} unit={t.baht} min={0} step={500} value={s.debt} onChange={(e) => s.set({ debt: e.target.value })} />
          <Field label={t.term} unit={t.years} hint={t.termHint} min={1} max={30} step={1} value={s.limitYears} onChange={(e) => s.set({ limitYears: e.target.value })} />
          <Actions onReset={s.resetLimit} />
        </form>

        <div className={result} aria-live="polite">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-title text-title-md text-light-on-surface">{t.maxLoan}</span>
            <span className={big}>{fmt(s.limit.maxLoan)}</span>
            <span className="font-body text-body-md text-light-on-surface">{t.baht}*</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface">
            {t.capacity} <span className="font-title text-title-md text-light-secondary tabular-nums">{fmt(s.limit.capacity)}</span> {t.baht}*
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            {t.limitNote}
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}

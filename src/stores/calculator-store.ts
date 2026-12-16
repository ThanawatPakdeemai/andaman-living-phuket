import { create } from "zustand";
import { calcLimit, calcMonthly } from "@/lib/loan";

const D = { amount: "3500000", rate: "5.3", years: "30", income: "20000", debt: "0", limitYears: "30" };

interface CalcState {
  tab: "monthly" | "limit";
  amount: string;
  rate: string;
  years: string;
  income: string;
  debt: string;
  limitYears: string;
  monthly: ReturnType<typeof calcMonthly>;
  limit: ReturnType<typeof calcLimit>;
  set: (patch: Partial<Pick<CalcState, "tab" | "amount" | "rate" | "years" | "income" | "debt" | "limitYears">>) => void;
  calculateMonthly: () => void;
  calculateLimit: () => void;
  resetMonthly: () => void;
  resetLimit: () => void;
  applyAmount: (amount: number) => void;
}

const m = (s: Pick<CalcState, "amount" | "rate" | "years">) => calcMonthly(s.amount, s.rate, s.years);
const l = (s: Pick<CalcState, "income" | "debt" | "limitYears">) => calcLimit(s.income, s.debt, s.limitYears);

export const useCalculatorStore = create<CalcState>((set) => ({
  tab: "monthly",
  ...D,
  monthly: m(D),
  limit: l(D),
  set: (patch) => set(patch),
  calculateMonthly: () => set((s) => ({ monthly: m(s) })),
  calculateLimit: () => set((s) => ({ limit: l(s) })),
  resetMonthly: () => set({ amount: D.amount, rate: D.rate, years: D.years, monthly: m(D) }),
  resetLimit: () => set({ income: D.income, debt: D.debt, limitYears: D.limitYears, limit: l(D) }),
  applyAmount: (amount) =>
    set((s) => {
      const next = { ...s, amount: String(amount) };
      return { amount: next.amount, monthly: m(next) };
    }),
}));

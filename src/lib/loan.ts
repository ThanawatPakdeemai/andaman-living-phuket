/** Loan maths (reducing-balance). Ported 1:1 from the mockups' calculator. */
export const MAX_YEARS = 30;
export const DEFAULT_RATE = 5.3;
const INCOME_RATIO = 0.4; // debt-service ratio used by the mockups

export const num = (v: string | number, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) && v !== "" ? n : fallback;
};

export const fmt = (n: number) => n.toLocaleString("en-US");
export const baht = (n: number) => `฿${fmt(n)}`;

export function monthlyPayment(principal: number, annualRatePct: number, years: number) {
  const r = annualRatePct / 100 / 12;
  const n = years * 12;
  return Math.round((principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1));
}

export function calcMonthly(amount: string | number, rate: string | number, years: string | number) {
  const P = Math.max(0, num(amount));
  const annualRate = Math.max(0.1, num(rate) || DEFAULT_RATE);
  const y = Math.min(MAX_YEARS, Math.max(1, num(years) || MAX_YEARS));
  const monthly = monthlyPayment(P, annualRate, y);
  const total = monthly * y * 12;
  return {
    principal: P,
    monthly,
    minIncome: Math.round(monthly / INCOME_RATIO),
    total,
    interest: Math.max(0, total - P),
  };
}

export function calcLimit(income: string | number, debt: string | number, years: string | number) {
  const inc = Math.max(0, num(income));
  const d = Math.max(0, num(debt));
  const y = Math.min(MAX_YEARS, Math.max(1, num(years) || MAX_YEARS));
  const capacity = Math.max(0, Math.round(inc * INCOME_RATIO - d));
  const r = DEFAULT_RATE / 100 / 12;
  const n = y * 12;
  const maxLoan = Math.round((capacity * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n)) / 10000) * 10000;
  return { capacity, maxLoan };
}

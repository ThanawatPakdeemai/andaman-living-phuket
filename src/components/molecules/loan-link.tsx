"use client";

import Link from "next/link";
import { Icon } from "@/components/atoms/icon";
import { useCalculatorStore } from "@/stores/calculator-store";

/** Opens the calculator pre-filled with this property's price. */
export function LoanLink({ amount }: { amount: number }) {
  const applyAmount = useCalculatorStore((s) => s.applyAmount);
  return (
    <Link
      href="/loan-calculator"
      onClick={() => applyAmount(amount)}
      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-secondary text-light-on-secondary hover:opacity-90 font-label text-label-lg shrink-0 transition-opacity"
    >
      <Icon name="calculate" size={18} />
      <span>คำนวณสินเชื่อ</span>
    </Link>
  );
}

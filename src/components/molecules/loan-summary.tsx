"use client";

import { baht } from "@/lib/loan";
import { useCalculatorStore } from "@/stores/calculator-store";

export function LoanSummary() {
  const { principal, interest, total } = useCalculatorStore((s) => s.monthly);
  const pct = total > 0 ? Math.round((principal / total) * 100) : 50;

  return (
    <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 shadow-sm flex flex-col gap-4">
      <h2 className="font-title text-title-lg text-light-on-surface">สรุปโครงสร้างเงินกู้ตลอดสัญญา</h2>

      <div className="w-full h-3 rounded-full bg-light-surface-container-high overflow-hidden flex" role="img" aria-label={`เงินต้น ${pct}% ดอกเบี้ย ${100 - pct}%`}>
        <div className="h-full bg-light-primary" style={{ width: `${pct}%` }} />
        <div className="h-full bg-light-secondary" style={{ width: `${100 - pct}%` }} />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-light-surface-container-low rounded-md p-3 flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary" />
            <span className="font-label text-label-sm text-light-on-surface-variant">เงินต้นทั้งหมด</span>
          </div>
          <span className="font-title text-title-md text-light-on-surface tabular-nums">{baht(principal)}</span>
        </div>
        <div className="bg-light-surface-container-low rounded-md p-3 flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-light-secondary" />
            <span className="font-label text-label-sm text-light-on-surface-variant">ดอกเบี้ยโดยประมาณ</span>
          </div>
          <span className="font-title text-title-md text-light-secondary tabular-nums">{baht(interest)}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between">
        <span className="font-body text-body-md text-light-on-surface-variant">ยอดชำระรวมตลอดอายุสัญญา</span>
        <span className="font-title text-title-md text-light-primary tabular-nums">{baht(total)}</span>
      </div>
    </div>
  );
}

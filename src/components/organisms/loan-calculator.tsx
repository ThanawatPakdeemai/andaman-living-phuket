"use client";

import { useId } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fmt } from "@/lib/loan";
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
  return (
    <div className="flex items-center justify-center gap-3 pt-2">
      <button type="button" onClick={onReset} className="px-6 py-2.5 rounded-full border border-light-secondary text-light-secondary hover:bg-light-surface-container-low font-label text-label-lg cursor-pointer transition-colors duration-state-change">
        เริ่มใหม่
      </button>
      <button type="submit" className="px-6 py-2.5 rounded-full bg-light-secondary text-light-on-secondary hover:opacity-90 font-label text-label-lg cursor-pointer transition-opacity duration-state-change">
        คำนวณเงินกู้
      </button>
    </div>
  );
}

const presets = [
  { label: "คอนโด ฿2,700,000", amount: 2700000 },
  { label: "ทาวน์โฮม ฿3,450,000", amount: 3450000 },
  { label: "บ้านเดี่ยว ฿8,900,000", amount: 8900000 },
];

export function LoanCalculator({ variant = "section" }: { variant?: Variant }) {
  const s = useCalculatorStore();
  const page = variant === "page";
  const narrow = page ? "" : "max-w-xl mx-auto w-full";
  const head = page ? "flex flex-col gap-1" : "text-center flex flex-col gap-1";
  const H = page ? "h2" : "h3";
  const result = cn("bg-light-surface-container-low rounded-lg p-5 text-center flex flex-col gap-2", narrow);
  const big = "font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary tabular-nums";

  return (
    <Tabs value={s.tab} onValueChange={(tab) => s.set({ tab: tab as "monthly" | "limit" })}>
      <TabsList aria-label="โหมดคำนวณสินเชื่อ">
        <TabsTrigger value="monthly">คำนวณยอดผ่อนต่อเดือน</TabsTrigger>
        <TabsTrigger value="limit">คำนวณวงเงินที่สามารถกู้ได้</TabsTrigger>
      </TabsList>

      <TabsContent value="monthly" className="pt-6 flex flex-col gap-6">
        <div className={head}>
          <H className="font-title text-title-lg text-light-on-surface">คำนวณยอดผ่อนต่อเดือน</H>
          <p className="font-body text-body-md text-light-on-surface-variant">แบบลดต้น ลดดอก</p>
        </div>

        {page && (
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-on-surface-variant">เลือกตัวอย่างราคาโครงการในภูเก็ต</span>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button key={p.amount} type="button" onClick={() => s.applyAmount(p.amount)} className="px-3.5 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary font-label text-label-md text-light-on-surface cursor-pointer tabular-nums">
                  {p.label}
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
          <Field label="จำนวนเงินที่ขอกู้" unit="บาท" min={100000} step={50000} value={s.amount} onChange={(e) => s.set({ amount: e.target.value })} />
          <Field label="อัตราดอกเบี้ยเฉลี่ย 3 ปีแรก (% ต่อปี)" unit="% ต่อปี" min={0.5} max={20} step={0.1} value={s.rate} onChange={(e) => s.set({ rate: e.target.value })} />
          <Field label="ระยะเวลาที่ขอกู้ (ปี)" unit="ปี" hint="*สูงสุดไม่เกิน 30 ปี" min={1} max={30} step={1} value={s.years} onChange={(e) => s.set({ years: e.target.value })} />
          <Actions onReset={s.resetMonthly} />
        </form>

        <div className={result} aria-live="polite">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-title text-title-md text-light-on-surface">ผ่อนต่อเดือน</span>
            <span className={big}>{fmt(s.monthly.monthly)}</span>
            <span className="font-body text-body-md text-light-on-surface">บาท*</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface">
            รายได้รวมขั้นต่ำของผู้กู้ร่วม <span className="font-title text-title-md text-light-secondary tabular-nums">{fmt(s.monthly.minIncome)}</span> บาท*
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            *ผลการคำนวณข้างต้นเป็นเพียงการคำนวณเบื้องต้นเท่านั้น อาจมีการเปลี่ยนแปลงได้ ภายใต้หลักเกณฑ์และเงื่อนไขของธนาคาร
          </p>
        </div>
      </TabsContent>

      <TabsContent value="limit" className="pt-6 flex flex-col gap-6">
        <div className={head}>
          <H className="font-title text-title-lg text-light-on-surface">คำนวณวงเงินที่สามารถกู้ได้</H>
          {page && <p className="font-body text-body-md text-light-on-surface-variant">ประเมินจากรายได้ต่อเดือนและภาระหนี้ปัจจุบัน</p>}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            s.calculateLimit();
          }}
          className={cn("flex flex-col gap-4", narrow)}
        >
          <Field label="รายได้ต่อเดือน (รวมรายได้ผู้กู้ร่วม (ถ้ามี))" unit="บาท" min={5000} step={1000} value={s.income} onChange={(e) => s.set({ income: e.target.value })} />
          <Field label="ภาระหนี้ที่ต้องผ่อนชำระต่อเดือน (ถ้ามี)" unit="บาท" min={0} step={500} value={s.debt} onChange={(e) => s.set({ debt: e.target.value })} />
          <Field label="ระยะเวลาที่ขอกู้ (ปี)" unit="ปี" hint="*สูงสุดไม่เกิน 30 ปี" min={1} max={30} step={1} value={s.limitYears} onChange={(e) => s.set({ limitYears: e.target.value })} />
          <Actions onReset={s.resetLimit} />
        </form>

        <div className={result} aria-live="polite">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="font-title text-title-md text-light-on-surface">เฉลี่ยกู้ได้สูงสุด</span>
            <span className={big}>{fmt(s.limit.maxLoan)}</span>
            <span className="font-body text-body-md text-light-on-surface">บาท*</span>
          </div>
          <p className="font-body text-body-md text-light-on-surface">
            ความสามารถในการผ่อนต่อเดือน <span className="font-title text-title-md text-light-secondary tabular-nums">{fmt(s.limit.capacity)}</span> บาท*
          </p>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            การคำนวณนี้เป็นการประมาณการยอดเงินกู้ได้สูงสุดเพื่อที่อยู่อาศัย ซึ่งขึ้นอยู่กับรายได้ต่อปีของคุณและความสามารถในการบริการสินเชื่อ
          </p>
        </div>
      </TabsContent>
    </Tabs>
  );
}

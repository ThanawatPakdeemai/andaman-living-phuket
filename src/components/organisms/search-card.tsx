"use client";

import { Icon } from "@/components/atoms/icon";
import { useListingStore, type TxFilter, type CategoryFilter } from "@/stores/listing-store";
import { cn } from "@/lib/utils";

const txModes: TxFilter[] = ["ทั้งหมด", "ซื้อ", "เช่า"];
const field =
  "w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary";

export function SearchCard() {
  const { draft, applied, setDraft, apply, setTx, setContactTitle } = useListingStore();

  const sell = () => {
    setContactTitle("สนใจฝากขาย / ปล่อยเช่าอสังหาริมทรัพย์ในภูเก็ต");
    document.getElementById("contact-us")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-light-surface-container-lowest text-light-on-surface rounded-lg p-4 md:p-6 shadow-md border border-light-outline-variant flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="ประเภทธุรกรรม">
        {txModes.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={applied.tx === m}
            onClick={() => setTx(m)}
            className={cn(
              "px-4 py-1.5 rounded-full font-label text-label-md cursor-pointer transition-colors duration-state-change",
              applied.tx === m
                ? "bg-light-primary text-light-on-primary"
                : "bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container",
            )}
          >
            {m}
          </button>
        ))}
        <button
          type="button"
          onClick={sell}
          className="px-4 py-1.5 rounded-full font-label text-label-md bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer transition-colors duration-state-change"
        >
          ฝากขาย / ปล่อยเช่า
        </button>
      </div>

      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          apply();
        }}
        className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
      >
        <label className="md:col-span-5 flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">ทำเล หรือ ชื่อโครงการ</span>
          <div className="relative flex items-center">
            <Icon name="search" size={20} className="text-light-on-surface-variant absolute left-3" />
            <input
              type="search"
              value={draft.keyword}
              onChange={(e) => setDraft({ keyword: e.target.value })}
              placeholder="เช่น ป่าตอง, ราไวย์, บางเทา, กมลา"
              className={cn(field, "pl-10 pr-3.5")}
            />
          </div>
        </label>

        <label className="md:col-span-3 flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">ประเภทอสังหาฯ</span>
          <select value={draft.category} onChange={(e) => setDraft({ category: e.target.value as CategoryFilter })} className={field}>
            <option value="ทั้งหมด">ทุกประเภท</option>
            <option value="บ้าน">บ้าน</option>
            <option value="คอนโดมิเนียม">คอนโดมิเนียม</option>
            <option value="ที่ดิน">ที่ดิน</option>
          </select>
        </label>

        <label className="md:col-span-2 flex flex-col gap-1.5">
          <span className="font-label text-label-md text-light-on-surface">งบประมาณสูงสุด</span>
          <select value={draft.maxPrice} onChange={(e) => setDraft({ maxPrice: e.target.value })} className={field}>
            <option value="all">ไม่จำกัด</option>
            <option value="5000000">ไม่เกิน 5 ล้าน</option>
            <option value="10000000">ไม่เกิน 10 ล้าน</option>
            <option value="20000000">ไม่เกิน 20 ล้าน</option>
            <option value="30000000">ไม่เกิน 30 ล้าน</option>
            <option value="50000000">ไม่เกิน 50 ล้าน</option>
          </select>
        </label>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <Icon name="search" size={18} />
            <span className="font-label text-label-lg">ค้นหา</span>
          </button>
        </div>
      </form>
    </div>
  );
}

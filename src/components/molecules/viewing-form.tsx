"use client";

import { useEffect, useState, useTransition } from "react";
import { Icon } from "@/components/atoms/icon";
import type { Property } from "@/data/properties";
import { bookViewing, takenHours, type BookResult } from "@/app/book-viewing/actions";
import { DatePicker, thaiDate } from "@/components/molecules/date-picker";
import { normalizePhone, PHONE_ERROR } from "@/lib/phone";
import { HOURS, MAX_DAYS_AHEAD, pad } from "@/lib/viewing";
import { cn } from "@/lib/utils";

const field =
  "w-full px-3.5 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary";
const label = "flex flex-col gap-1.5";
const labelText = "font-label text-label-md text-light-on-surface";

const iso = (d: Date) => new Date(d.getTime() + 7 * 3600e3).toISOString().slice(0, 10); // Phuket date

export function ViewingForm({ properties, defaultProperty, compact }: { properties: Property[]; defaultProperty?: string; compact?: boolean }) {
  const [propertyId, setPropertyId] = useState(properties.find((p) => p.id === defaultProperty)?.id ?? properties[0].id);
  const [date, setDate] = useState("");
  const [hour, setHour] = useState<number | null>(null);
  const [taken, setTaken] = useState<{ key: string; hours: number[] }>({ key: "", hours: [] });
  const [nowHour] = useState(() => new Date(Date.now() + 7 * 3600e3).getUTCHours()); // Phuket hour, to grey out past slots today
  const [result, setResult] = useState<BookResult | null>(null);
  const [pending, start] = useTransition();
  const [[min, max]] = useState(() => [iso(new Date()), iso(new Date(Date.now() + MAX_DAYS_AHEAD * 864e5))]);

  useEffect(() => {
    if (!date) return;
    let stale = false;
    takenHours(propertyId, date).then((hours) => !stale && setTaken({ key: `${propertyId}|${date}`, hours }));
    return () => {
      stale = true;
    };
  }, [propertyId, date]);

  const change = (set: (v: string) => void) => (v: string) => {
    set(v);
    setHour(null);
  };

  const loading = !!date && taken.key !== `${propertyId}|${date}`;
  const full = (h: number) => taken.hours.includes(h) || (date === min && h <= nowHour);
  const free = loading ? 0 : HOURS.filter((h) => !full(h)).length;

  if (result?.ok)
    return (
      <p role="status" className="font-body text-body-lg text-light-primary">
        จองสำเร็จแล้ว {result.emailed ? "เราส่งอีเมลยืนยันให้คุณแล้ว" : "แต่ส่งอีเมลยืนยันไม่สำเร็จ กรุณาจดวันเวลานัดไว้ หรือติดต่อทีมงานทางไลน์"}
      </p>
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        start(async () => {
          const r = await bookViewing(f);
          setResult(r);
          if (!r.ok) setTaken({ key: `${propertyId}|${date}`, hours: await takenHours(propertyId, date) }); // refresh: someone may have just taken it
        });
      }}
      className="flex flex-col gap-4"
    >
      {properties.length === 1 && <input type="hidden" name="propertyId" value={propertyId} />}
      <label className={cn(label, properties.length === 1 && "hidden")}>
        <span className={labelText}>ทรัพย์ที่ต้องการชม</span>
        <select name="propertyId" value={propertyId} disabled={properties.length === 1} onChange={(e) => change(setPropertyId)(e.target.value)} className={field}>
          {properties.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-1.5">
        <span className={labelText}>วันที่ <span className="font-normal text-light-on-surface-variant">(จองล่วงหน้าได้ไม่เกิน 30 วัน)</span></span>
        <input type="hidden" name="date" value={date} />
        <DatePicker value={date} onChange={change(setDate)} min={min} max={max} />
      </div>

      <fieldset className="flex flex-col gap-1.5" disabled={!date}>
        <legend className={labelText}>เวลา (เวลาภูเก็ต)</legend>
        <input type="hidden" name="hour" value={hour ?? ""} />
        <p aria-live="polite" className="font-body text-body-sm text-light-on-surface-variant">
          {!date ? "เลือกวันที่ก่อน แล้วระบบจะแสดงเวลาที่ว่าง" : loading ? "กำลังตรวจสอบเวลาว่าง..." : free ? `${thaiDate(date)} · ว่าง ${free} ช่วง` : `${thaiDate(date)} · เต็มแล้ว ลองเลือกวันอื่น`}
        </p>
        <div className={cn("grid grid-cols-3 gap-2", !compact && "sm:grid-cols-5")}>
          {HOURS.map((h) => (
            <button
              key={h}
              type="button"
              disabled={!date || loading || full(h)}
              aria-pressed={hour === h}
              onClick={() => setHour(h)}
              className={cn(
                "px-3 py-2.5 rounded-md border font-label text-label-lg tabular-nums cursor-pointer disabled:cursor-not-allowed disabled:opacity-40",
                date && !loading && "disabled:line-through",
                loading && "animate-pulse",
                hour === h ? "bg-light-primary text-light-on-primary border-light-primary" : "border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low",
              )}
            >
              {pad(h)}
            </button>
          ))}
        </div>
      </fieldset>

      <div className={cn("grid grid-cols-1 gap-4", !compact && "sm:grid-cols-2")}>
        <label className={label}>
          <span className={labelText}>ชื่อ-นามสกุล</span>
          <input name="name" required maxLength={100} autoComplete="name" className={field} />
        </label>
        <label className={label}>
          <span className={labelText}>เบอร์โทร</span>
          <input
            name="phone"
            type="tel"
            required
            maxLength={30}
            autoComplete="tel"
            placeholder="081-234-5678"
            onChange={(e) => e.target.setCustomValidity(!e.target.value || normalizePhone(e.target.value) ? "" : PHONE_ERROR)}
            className={field}
          />
        </label>
      </div>
      <label className={label}>
        <span className={labelText}>Email (สำหรับรับอีเมลยืนยัน)</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="name@example.com" className={field} />
      </label>

      <div className="flex items-center justify-between gap-4 flex-wrap">
        <span role="alert" hidden={result?.ok !== false} className="font-body text-body-sm text-light-error">
          {result?.ok === false && result.error}
        </span>
        <button
          type="submit"
          disabled={pending || hour === null}
          className="ml-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-50 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <Icon name="check_circle" size={18} />
          <span className="font-label text-label-lg">{pending ? "กำลังจอง..." : hour === null ? "เลือกวันและเวลา" : `ยืนยันนัด ${pad(hour)} น.`}</span>
        </button>
      </div>
    </form>
  );
}

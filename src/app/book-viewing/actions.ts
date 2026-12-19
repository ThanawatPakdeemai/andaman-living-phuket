"use server";

import { getProperties } from "@/lib/catalog";
import { site } from "@/lib/site";
import { HOURS, MAX_DAYS_AHEAD, slotISO, pad } from "@/lib/viewing";

const { SUPABASE_URL, SUPABASE_ANON_KEY, RESEND_API_KEY, RESEND_TEMPLATE_ID, MAIL_FROM } = process.env;
// The anon key is not a secret: the table is locked by RLS and only these two Postgres functions are callable.
const rpc = (fn: string, args: object) =>
  fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: "POST",
    cache: "no-store",
    headers: { apikey: SUPABASE_ANON_KEY!, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify(args),
  });

const today = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10); // date in Phuket
const validDate = (d: string) => {
  const max = new Date(Date.parse(today()) + MAX_DAYS_AHEAD * 864e5).toISOString().slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= today() && d <= max;
};

/** Hours already booked for this property on this date. */
export async function takenHours(propertyId: string, date: string): Promise<number[]> {
  if (!validDate(date)) return [];
  const res = await rpc("taken_hours", { p_property: propertyId, p_date: date });
  return res.ok ? res.json() : [];
}

export type BookResult = { ok: true; emailed: boolean } | { ok: false; error: string };

export async function bookViewing(form: FormData): Promise<BookResult> {
  const v = (k: string) => String(form.get(k) ?? "").trim();
  const [propertyId, date, name, email, phone] = ["propertyId", "date", "name", "email", "phone"].map(v);
  const hour = Number(v("hour"));
  const property = (await getProperties()).find((p) => p.id === propertyId);
  if (!property || !validDate(date) || !HOURS.includes(hour) || !name || !/^\S+@\S+\.\S+$/.test(email) || phone.length < 8 || name.length > 100 || email.length > 200 || phone.length > 30)
    return { ok: false, error: "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง" };
  if (new Date(slotISO(date, hour)).getTime() < Date.now()) return { ok: false, error: "ช่วงเวลานี้ผ่านไปแล้ว" };

  const res = await rpc("book_viewing", { p_property: propertyId, p_starts: slotISO(date, hour), p_name: name, p_email: email, p_phone: phone });
  if (!res.ok) return { ok: false, error: "ระบบขัดข้อง กรุณาลองใหม่หรือติดต่อทางไลน์" };
  const status = await res.json();
  if (status === "taken") return { ok: false, error: "ช่วงเวลานี้ถูกจองแล้ว กรุณาเลือกเวลาอื่น" };
  if (status !== "ok") return { ok: false, error: "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง" };

  // Booking is saved; a failed email must not undo it, so report it instead of throwing.
  // Template variables use {{{ }}} (unescaped), so user text is escaped here.
  const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const mail = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: MAIL_FROM,
      to: email,
      subject: `ยืนยันนัดชม ${property.name} วันที่ ${date} เวลา ${pad(hour)} น.`,
      template: { id: RESEND_TEMPLATE_ID, variables: { NAME: esc(name), PROPERTY: esc(property.title), ADDRESS: esc(property.address), DATE: date, TIME: pad(hour), PHONE: site.phone, LINE_ID: site.lineId } },
    }),
  }).catch(() => null);
  return { ok: true, emailed: !!mail?.ok };
}

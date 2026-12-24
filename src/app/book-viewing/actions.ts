"use server";

import { getProperties } from "@/lib/catalog";
import { normalizePhone, PHONE_ERROR } from "@/lib/phone";
import { HOURS, MAX_DAYS_AHEAD, slotISO } from "@/lib/viewing";

const { SUPABASE_URL, SUPABASE_ANON_KEY, BOOKING_EMAIL_WEBHOOK_URL } = process.env;
// The anon key is not a secret: the table is locked by RLS and only the booking-related RPC functions are callable.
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
  const [propertyId, date, name, email] = ["propertyId", "date", "name", "email"].map(v);
  const phone = normalizePhone(v("phone"));
  const hour = Number(v("hour"));
  const property = (await getProperties()).find((p) => p.id === propertyId);
  if (!property || !validDate(date) || !HOURS.includes(hour) || !name || !/^\S+@\S+\.\S+$/.test(email) || name.length > 100 || email.length > 200)
    return { ok: false, error: "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง" };
  if (!phone) return { ok: false, error: PHONE_ERROR };
  if (new Date(slotISO(date, hour)).getTime() < Date.now()) return { ok: false, error: "ช่วงเวลานี้ผ่านไปแล้ว" };

  const res = await rpc("book_viewing_with_email", { p_property: propertyId, p_starts: slotISO(date, hour), p_name: name, p_email: email, p_phone: phone });
  if (!res.ok) return { ok: false, error: "ระบบขัดข้อง กรุณาลองใหม่หรือติดต่อทางไลน์" };
  const { status, delivery } = await res.json();
  if (status === "taken") return { ok: false, error: "ช่วงเวลานี้ถูกจองแล้ว กรุณาเลือกเวลาอื่น" };
  if (status !== "ok") return { ok: false, error: "ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง" };

  // A one-use capability lets the mail workflow claim the committed booking, without accepting recipient or message overrides.
  if (!BOOKING_EMAIL_WEBHOOK_URL || typeof delivery !== "string") {
    console.error(`[book-viewing] email skipped: webhookUrl=${!!BOOKING_EMAIL_WEBHOOK_URL} deliveryType=${typeof delivery}`);
    return { ok: true, emailed: false };
  }
  const mail = await fetch(BOOKING_EMAIL_WEBHOOK_URL, {
    method: "POST", cache: "no-store", redirect: "error",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ delivery }),
    signal: AbortSignal.timeout(30_000),
  }).then(async (response) => {
    const body = response.ok ? await response.json() : null;
    if (body?.emailed !== true) console.error(`[book-viewing] confirmation email not sent: status=${response.status} emailed=${body?.emailed}`);
    return body?.emailed === true;
  }).catch((err) => {
    console.error(`[book-viewing] email webhook failed: ${err instanceof Error ? err.message : err}`);
    return false;
  });
  return { ok: true, emailed: mail };
}

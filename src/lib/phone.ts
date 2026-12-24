// Same rule as the SQL function public.book_viewing and the LINE staff signup: 0 + 8-9 digits, or + and country code.
export const PHONE_ERROR =
  "กรุณากรอกเบอร์โทรให้ถูกต้อง เช่น 081-234-5678 หรือ +44 20 7946 0958 / Please enter a valid phone number, with +country code if outside Thailand";

/** Digits only (with a leading + if given), or null when it is not a phone number. */
export function normalizePhone(input: string): string | null {
  const phone = input.replace(/[\s().\u2010-\u2015-]/g, "");
  return /^(\+[1-9]\d{7,14}|0\d{8,9})$/.test(phone) ? phone : null;
}

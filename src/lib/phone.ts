// Same rule as the SQL function public.book_viewing and the LINE staff signup: 0 + 8-9 digits, or + and country code.
/** Digits only (with a leading + if given), or null when it is not a phone number. */
export function normalizePhone(input: string): string | null {
  const phone = input.replace(/[\s().\u2010-\u2015-]/g, "");
  return /^(\+[1-9]\d{7,14}|0\d{8,9})$/.test(phone) ? phone : null;
}

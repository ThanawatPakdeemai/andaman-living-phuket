// Shared by the booking form and its server actions. Phuket is UTC+7 with no DST.
export const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
export const MAX_DAYS_AHEAD = 30;
export const slotISO = (date: string, hour: number) => `${date}T${String(hour).padStart(2, "0")}:00:00+07:00`;
export const pad = (n: number) => `${String(n).padStart(2, "0")}:00`;

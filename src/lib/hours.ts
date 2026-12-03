import { site } from "@/data/site";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const toHHMM = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/** Booking time slots for a given YYYY-MM-DD, excluding break windows (e.g. Friday prayers). */
export function slotsFor(isoDate: string): string[] {
  if (!isoDate) return [];
  const [y, m, d] = isoDate.split("-").map(Number);
  const day = new Date(y, m - 1, d).getDay();
  const breaks = (site.hours.breaks[day] ?? []).map(([a, b]) => [toMin(a), toMin(b)] as const);
  const open = toMin(site.hours.open);
  // last slot must start at least one slot before closing
  const lastStart = toMin(site.hours.close) - site.slotMinutes;
  const slots: string[] = [];
  for (let t = open; t <= lastStart; t += site.slotMinutes) {
    if (breaks.some(([a, b]) => t >= a && t < b)) continue;
    slots.push(toHHMM(t));
  }
  return slots;
}

/** Today's date as YYYY-MM-DD in the visitor's local time. */
export function todayISO(): string {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
}

import type { Locale } from "@/i18n/config";
import { formatDate, formatPrice, formatTime } from "@/lib/format";
import { site } from "@/data/site";

/** Build a wa.me click-to-chat link. `number` must be digits only incl. country code. */
export function waLink(number: string, text?: string): string {
  const digits = number.replace(/\D/g, "");
  return text ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : `https://wa.me/${digits}`;
}

export type BookingDetails = {
  serviceName: string;
  branchName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  checkoutDate?: string; // YYYY-MM-DD (boarding)
  ownerName: string;
  phone: string;
  catCount: number;
  catName?: string;
  breed?: string;
  notes?: string;
};

const bookingCopy = {
  en: {
    hi: (b: string) => `Hi ${site.shortName} (${b})! I'd like to make a booking:`,
    service: "Service",
    date: "Date",
    time: "Time",
    checkout: "Check-out",
    cats: "No. of cats",
    catName: "Cat name",
    breed: "Breed",
    name: "Name",
    phone: "Phone",
    notes: "Notes",
    thanks: "Please confirm availability. Thank you!",
  },
  ms: {
    hi: (b: string) => `Salam ${site.shortName} (${b})! Saya ingin membuat tempahan:`,
    service: "Perkhidmatan",
    date: "Tarikh",
    time: "Masa",
    checkout: "Tarikh keluar",
    cats: "Bil. kucing",
    catName: "Nama kucing",
    breed: "Baka",
    name: "Nama",
    phone: "Telefon",
    notes: "Catatan",
    thanks: "Mohon sahkan kekosongan. Terima kasih!",
  },
} satisfies Record<Locale, unknown>;

export function buildBookingMessage(d: BookingDetails, locale: Locale): string {
  const c = bookingCopy[locale];
  const lines = [
    c.hi(d.branchName),
    "",
    `• ${c.service}: ${d.serviceName}`,
    `• ${c.date}: ${formatDate(d.date, locale)}`,
    `• ${c.time}: ${formatTime(d.time, locale)}`,
  ];
  if (d.checkoutDate) lines.push(`• ${c.checkout}: ${formatDate(d.checkoutDate, locale)}`);
  lines.push(`• ${c.cats}: ${d.catCount}`);
  if (d.catName) lines.push(`• ${c.catName}: ${d.catName}`);
  if (d.breed) lines.push(`• ${c.breed}: ${d.breed}`);
  lines.push(`• ${c.name}: ${d.ownerName}`, `• ${c.phone}: ${d.phone}`);
  if (d.notes) lines.push(`• ${c.notes}: ${d.notes}`);
  lines.push("", c.thanks);
  return lines.join("\n");
}

export type OrderLine = { name: string; variant?: string; qty: number; unitPrice: number | null };

const orderCopy = {
  en: {
    hi: `Hi ${site.shortName}! I'd like to order:`,
    subtotal: "Subtotal",
    tbc: "price to confirm",
    plusTbc: "+ items with price to confirm",
    branch: "Pick-up branch",
    end: "Please confirm stock and total. Thank you!",
  },
  ms: {
    hi: `Salam ${site.shortName}! Saya ingin memesan:`,
    subtotal: "Jumlah kecil",
    tbc: "harga untuk disahkan",
    plusTbc: "+ item dengan harga untuk disahkan",
    branch: "Cawangan ambil",
    end: "Mohon sahkan stok dan jumlah. Terima kasih!",
  },
} satisfies Record<Locale, unknown>;

export function buildOrderMessage(
  items: OrderLine[],
  locale: Locale,
  branchName?: string,
): string {
  const c = orderCopy[locale];
  const subtotal = items.reduce((s, i) => s + i.qty * (i.unitPrice ?? 0), 0);
  const hasTbc = items.some((i) => i.unitPrice == null);
  const lines = [c.hi, ""];
  for (const i of items) {
    const label = i.variant ? `${i.name} (${i.variant})` : i.name;
    const price = i.unitPrice == null ? c.tbc : formatPrice(i.qty * i.unitPrice, locale);
    lines.push(`• ${i.qty} × ${label} — ${price}`);
  }
  if (subtotal > 0) lines.push("", `${c.subtotal}: ${formatPrice(subtotal, locale)}${hasTbc ? ` ${c.plusTbc}` : ""}`);
  else lines.push("");
  if (branchName) lines.push(`${c.branch}: ${branchName}`);
  lines.push("", c.end);
  return lines.join("\n");
}

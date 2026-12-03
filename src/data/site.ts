/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE EDIT POINT for shop-wide details.
 *  Values marked TODO were found in public directory listings
 *  and should be confirmed by the owner before going live.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: "FG Kitty Pet House",
  shortName: "FG Kitty",
  /** Public URL. Set NEXT_PUBLIC_SITE_URL in your host (e.g. Vercel) — no trailing slash. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://fgkittypethouse.com").replace(/\/$/, ""), // TODO: confirm domain
  currency: "BND",
  country: "Brunei Darussalam",
  /** Main WhatsApp number (digits only, with country code) used when no branch is chosen. */
  whatsapp: "6738716383", // TODO: confirm
  phone: "+673 245 7683", // TODO: confirm
  email: "hello@fgkittypethouse.com", // TODO: placeholder
  socials: {
    instagram: "https://www.instagram.com/fgkittypethouse/",
    facebook: "https://www.facebook.com/Fgkittypethouse/",
  },
  /**
   * Opening hours, 24h "HH:MM". Used for display and to limit booking time slots.
   * Day index follows JS Date#getDay(): 0 = Sunday … 6 = Saturday.
   * `breaks` are closed windows inside the open period (e.g. Friday prayers).
   */
  hours: {
    open: "08:30",
    close: "21:00",
    breaks: { 5: [["12:00", "14:00"]] } as Partial<Record<number, [string, string][]>>, // TODO: confirm
  },
  /** Booking slot length in minutes. */
  slotMinutes: 30,
} as const;

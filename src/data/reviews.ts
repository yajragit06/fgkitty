import type { Localized } from "@/i18n/config";

export type Review = {
  author: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: Localized;
  branchId?: string;
  /**
   * true = sample text, NOT a real customer review.
   * Replace with genuine Google reviews (copy text + first name with permission)
   * and set placeholder to false. Placeholder reviews are visibly labelled on the site.
   */
  placeholder: boolean;
};

export const reviews: Review[] = [
  {
    author: "Sample review",
    rating: 5,
    branchId: "tanjung-bunut",
    placeholder: true,
    text: {
      en: "Replace this with a real Google review from the Tanjung Bunut branch.",
      ms: "Gantikan ini dengan ulasan Google sebenar dari cawangan Tanjung Bunut.",
    },
  },
  {
    author: "Sample review",
    rating: 5,
    branchId: "gadong",
    placeholder: true,
    text: {
      en: "Replace this with a real Google review from the Gadong branch.",
      ms: "Gantikan ini dengan ulasan Google sebenar dari cawangan Gadong.",
    },
  },
  {
    author: "Sample review",
    rating: 5,
    placeholder: true,
    text: {
      en: "Paste a customer's words here — what they loved about the shop, staff or products.",
      ms: "Tampal kata-kata pelanggan di sini — apa yang mereka suka tentang kedai, staf atau produk.",
    },
  },
];

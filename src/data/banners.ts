import type { Localized } from "@/i18n/config";

/**
 * Home page carousel slides (shown after the main hero slide).
 * Posters live in public/images/posters/ (4:5 ratio works best, e.g. 1350×1688).
 *
 * - `href` is a locale-relative path ("/shop/..."); it's prefixed with /en or /ms automatically.
 * - `endsAt` (YYYY-MM-DD, optional): the slide hides itself after this date — handy for promos.
 */
export type Banner = {
  id: string;
  image: string;
  imageAlt: Localized;
  eyebrow: Localized;
  title: Localized;
  text: Localized;
  cta: { label: Localized; href: string };
  cta2?: { label: Localized; href: string };
  endsAt?: string;
};

export const banners: Banner[] = [
  {
    id: "promo-1010",
    image: "/images/posters/promo-1010-treats.jpg",
    // TODO: set endsAt (e.g. "2026-10-11") so this promo hides automatically once it's over.
    imageAlt: {
      en: "10.10 Promo: Buy 1 Free 1 on Sparkles Purrfectlicious and Gaviar+ Creamy cat treats, 9/10 until 11/10",
      ms: "Promosi 10.10: Beli 1 Percuma 1 untuk snek kucing Sparkles Purrfectlicious dan Gaviar+ Creamy, 9/10 hingga 11/10",
    },
    eyebrow: { en: "10.10 Promo · 9/10 – 11/10", ms: "Promosi 10.10 · 9/10 – 11/10" },
    title: { en: "Buy 1 Free 1 on cat treats", ms: "Beli 1 Percuma 1 snek kucing" },
    text: {
      en: "Sparkles Purrfectlicious freeze-dried bites and Gaviar+ Creamy lickable treats. Available at all FG Kitty Pet House branches and Wonderpets Rimba Point.",
      ms: "Snek beku-kering Sparkles Purrfectlicious dan snek jilat Gaviar+ Creamy. Terdapat di semua cawangan FG Kitty Pet House dan Wonderpets Rimba Point.",
    },
    cta: { label: { en: "Shop the treats", ms: "Beli snek" }, href: "/shop/sparkles-purrfectlicious-treats" },
    cta2: { label: { en: "Gaviar+ Creamy", ms: "Gaviar+ Creamy" }, href: "/shop/gaviar-creamy-lickable-treat" },
  },
  {
    id: "pawsagree-cassava",
    image: "/images/posters/pawsagree-cassava-litter.jpg",
    imageAlt: {
      en: "Pawsagree Cassava Cat Litter in Jasmine and Cherry Blossom scents, 2.5kg",
      ms: "Pasir Kucing Ubi Kayu Pawsagree perisa Melati dan Bunga Sakura, 2.5kg",
    },
    eyebrow: { en: "Pawsagree · 2.5kg", ms: "Pawsagree · 2.5kg" },
    title: { en: "Cassava Cat Litter", ms: "Pasir Kucing Ubi Kayu" },
    text: {
      en: "Superb odour control, flushable, low dust and fast clumping. In Jasmine and Cherry Blossom scents.",
      ms: "Kawalan bau yang hebat, boleh dibuang ke tandas, kurang debu dan cepat menggumpal. Dalam haruman Melati dan Bunga Sakura.",
    },
    cta: { label: { en: "View litter", ms: "Lihat pasir" }, href: "/shop/pawsagree-cassava-cat-litter" },
    cta2: { label: { en: "All litter", ms: "Semua pasir" }, href: "/shop?category=litter" },
  },
  {
    id: "happy-cat-adult",
    image: "/images/posters/happy-cat-adult-kibbles.jpg",
    imageAlt: {
      en: "Happy Cat Adult Dry Kibbles in beef, lamb, salmon and duck flavours",
      ms: "Makanan Kering Dewasa Happy Cat perisa daging lembu, kambing, salmon dan itik",
    },
    eyebrow: { en: "Happy Cat · Adult 1+ years", ms: "Happy Cat · Dewasa 1+ tahun" },
    title: { en: "Adult dry kibbles", ms: "Makanan kering dewasa" },
    text: {
      en: "Choose your cat's favourite flavour: beef, lamb, salmon or duck — plus an indoor recipe.",
      ms: "Pilih perisa kegemaran kucing anda: daging lembu, kambing, salmon atau itik — serta resipi dalam rumah.",
    },
    cta: { label: { en: "Choose a flavour", ms: "Pilih perisa" }, href: "/shop/happy-cat-adult-dry-kibbles" },
    cta2: { label: { en: "All cat food", ms: "Semua makanan" }, href: "/shop?category=food" },
  },
  {
    id: "me-o-persian",
    image: "/images/posters/me-o-persian-kibble.jpg",
    imageAlt: {
      en: "Me-O Kibble Special: Persian Cat and Persian Kitten dry food",
      ms: "Me-O Kibble Special: makanan kering Kucing Parsi dan Anak Kucing Parsi",
    },
    eyebrow: { en: "Me-O · Kibble special", ms: "Me-O · Istimewa kibble" },
    title: { en: "Made for Persians", ms: "Khas untuk kucing Parsi" },
    text: {
      en: "Persian Cat and Persian Kitten recipes for healthy skin and a shiny coat, hairball management and digestive support.",
      ms: "Resipi Kucing Parsi dan Anak Kucing Parsi untuk kulit sihat dan bulu berkilat, kawalan bola rambut dan sokongan pencernaan.",
    },
    cta: { label: { en: "View Me-O Persian", ms: "Lihat Me-O Persian" }, href: "/shop/me-o-persian-kibble" },
    cta2: { label: { en: "All cat food", ms: "Semua makanan" }, href: "/shop?category=food" },
  },
];

/** Banners still running on the given date (YYYY-MM-DD). */
export function activeBanners(todayISO: string): Banner[] {
  return banners.filter((b) => !b.endsAt || b.endsAt >= todayISO);
}

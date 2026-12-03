import type { Localized } from "@/i18n/config";

/**
 * Product catalog. Everything here is PLACEHOLDER data —
 * replace names, prices and images with the shop's real stock.
 * The shape is designed to map cleanly onto Shopify / Stripe products later.
 */

export type CategoryId = "food" | "litter" | "toys" | "beds" | "health" | "accessories";

export type Category = {
  id: CategoryId;
  name: Localized;
};

export const categories: Category[] = [
  { id: "food", name: { en: "Food & Treats", ms: "Makanan & Snek" } },
  { id: "litter", name: { en: "Litter & Hygiene", ms: "Pasir & Kebersihan" } },
  { id: "toys", name: { en: "Toys & Scratchers", ms: "Mainan & Penggaru" } },
  { id: "beds", name: { en: "Beds & Housing", ms: "Katil & Rumah" } },
  { id: "health", name: { en: "Vitamins & Health", ms: "Vitamin & Kesihatan" } },
  { id: "accessories", name: { en: "Clothing & Accessories", ms: "Pakaian & Aksesori" } },
];

export type ProductVariant = {
  id: string;
  label: string;
  priceBND: number;
  inStock: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  category: CategoryId;
  /** Base price in BND (used when a product has no variants). */
  priceBND: number;
  images: string[];
  variants?: ProductVariant[];
  inStock: boolean;
  tags?: string[];
  featured?: boolean;
};

const img = (c: CategoryId) => [`/images/products/${c}.svg`];

export const products: Product[] = [
  {
    id: "p-001",
    slug: "premium-dry-food-adult",
    category: "food",
    priceBND: 18.9,
    images: img("food"),
    inStock: true,
    featured: true,
    tags: ["adult", "dry"],
    name: { en: "Premium Dry Food — Adult", ms: "Makanan Kering Premium — Dewasa" },
    description: {
      en: "Complete, balanced dry food for adult cats. High protein for healthy muscles and a shiny coat.",
      ms: "Makanan kering lengkap dan seimbang untuk kucing dewasa. Tinggi protein untuk otot sihat dan bulu berkilat.",
    },
    variants: [
      { id: "1-2kg", label: "1.2 kg", priceBND: 18.9, inStock: true },
      { id: "3kg", label: "3 kg", priceBND: 39.9, inStock: true },
      { id: "7kg", label: "7 kg", priceBND: 79.0, inStock: false },
    ],
  },
  {
    id: "p-002",
    slug: "kitten-wet-food-pouch",
    category: "food",
    priceBND: 1.6,
    images: img("food"),
    inStock: true,
    tags: ["kitten", "wet"],
    name: { en: "Kitten Wet Food Pouch", ms: "Makanan Basah Anak Kucing (Pek)" },
    description: {
      en: "Soft, tender chunks in gravy made for growing kittens.",
      ms: "Ketulan lembut dalam kuah untuk anak kucing yang sedang membesar.",
    },
    variants: [
      { id: "single", label: "1 pouch", priceBND: 1.6, inStock: true },
      { id: "box-12", label: "Box of 12", priceBND: 17.5, inStock: true },
    ],
  },
  {
    id: "p-003",
    slug: "creamy-lickable-treats",
    category: "food",
    priceBND: 6.5,
    images: img("food"),
    inStock: true,
    featured: true,
    name: { en: "Creamy Lickable Treats (4 pack)", ms: "Snek Krim Jilat (4 batang)" },
    description: {
      en: "The treat cats go crazy for. Great for bonding, training and hiding pills.",
      ms: "Snek kegemaran kucing. Sesuai untuk bermesra, latihan dan menyembunyikan ubat.",
    },
  },
  {
    id: "p-004",
    slug: "tofu-clumping-litter",
    category: "litter",
    priceBND: 12.0,
    images: img("litter"),
    inStock: true,
    featured: true,
    name: { en: "Tofu Clumping Litter 6L", ms: "Pasir Tauhu Menggumpal 6L" },
    description: {
      en: "Low-dust, flushable plant-based litter with strong odour control.",
      ms: "Pasir berasaskan tumbuhan, kurang debu, boleh dibuang ke tandas dan mengawal bau.",
    },
  },
  {
    id: "p-005",
    slug: "covered-litter-box",
    category: "litter",
    priceBND: 35.0,
    images: img("litter"),
    inStock: true,
    name: { en: "Covered Litter Box", ms: "Kotak Pasir Bertutup" },
    description: {
      en: "Hooded litter box with swing door and carbon filter for a fresher home.",
      ms: "Kotak pasir bertutup dengan pintu dan penapis karbon untuk rumah lebih segar.",
    },
  },
  {
    id: "p-006",
    slug: "feather-wand-toy",
    category: "toys",
    priceBND: 4.5,
    images: img("toys"),
    inStock: true,
    name: { en: "Feather Wand Toy", ms: "Mainan Tongkat Bulu" },
    description: {
      en: "Interactive teaser wand to keep indoor cats active and happy.",
      ms: "Tongkat mainan interaktif untuk memastikan kucing dalam rumah aktif dan gembira.",
    },
  },
  {
    id: "p-007",
    slug: "cat-tree-tower",
    category: "toys",
    priceBND: 89.0,
    images: img("toys"),
    inStock: true,
    featured: true,
    name: { en: "Cat Tree Tower (120cm)", ms: "Menara Pokok Kucing (120cm)" },
    description: {
      en: "Multi-level scratching tower with condo, perches and hanging toys.",
      ms: "Menara penggaru pelbagai tingkat dengan rumah kecil, tempat bertenggek dan mainan.",
    },
  },
  {
    id: "p-008",
    slug: "donut-plush-bed",
    category: "beds",
    priceBND: 28.0,
    images: img("beds"),
    inStock: true,
    featured: true,
    name: { en: "Donut Plush Bed", ms: "Katil Donut Gebu" },
    description: {
      en: "Ultra-soft calming bed with raised rim for cats who love to curl up.",
      ms: "Katil sangat lembut dengan bibir tinggi untuk kucing yang suka bergulung.",
    },
    variants: [
      { id: "s", label: "S (50cm)", priceBND: 28.0, inStock: true },
      { id: "m", label: "M (60cm)", priceBND: 36.0, inStock: true },
    ],
  },
  {
    id: "p-009",
    slug: "wooden-cat-house",
    category: "beds",
    priceBND: 65.0,
    images: img("beds"),
    inStock: false,
    name: { en: "Wooden Cat House", ms: "Rumah Kucing Kayu" },
    description: {
      en: "Cosy wooden hideaway with cushion, perfect for shy cats.",
      ms: "Rumah kayu selesa dengan kusyen, sesuai untuk kucing pemalu.",
    },
  },
  {
    id: "p-010",
    slug: "multivitamin-paste",
    category: "health",
    priceBND: 15.0,
    images: img("health"),
    inStock: true,
    name: { en: "Multivitamin Paste", ms: "Pes Multivitamin" },
    description: {
      en: "Tasty daily supplement to support immunity, coat and appetite.",
      ms: "Suplemen harian yang sedap untuk sokongan imuniti, bulu dan selera makan.",
    },
  },
  {
    id: "p-011",
    slug: "hairball-remedy-gel",
    category: "health",
    priceBND: 13.5,
    images: img("health"),
    inStock: true,
    name: { en: "Hairball Remedy Gel", ms: "Gel Bola Rambut" },
    description: {
      en: "Helps long-haired cats pass hairballs naturally.",
      ms: "Membantu kucing berbulu panjang menyingkirkan bola rambut secara semula jadi.",
    },
  },
  {
    id: "p-012",
    slug: "adjustable-collar-bell",
    category: "accessories",
    priceBND: 5.9,
    images: img("accessories"),
    inStock: true,
    name: { en: "Breakaway Collar with Bell", ms: "Kolar Keselamatan dengan Loceng" },
    description: {
      en: "Soft, adjustable safety collar that releases if it gets caught.",
      ms: "Kolar lembut boleh laras yang akan terlepas jika tersangkut.",
    },
  },
  {
    id: "p-013",
    slug: "cat-carrier-bag",
    category: "accessories",
    priceBND: 42.0,
    images: img("accessories"),
    inStock: true,
    name: { en: "Ventilated Cat Carrier", ms: "Beg Pembawa Kucing Berudara" },
    description: {
      en: "Airline-style carrier with mesh windows for vet trips and travel.",
      ms: "Beg pembawa dengan tingkap jaring untuk ke klinik veterinar dan perjalanan.",
    },
  },
];

import type { Localized } from "@/i18n/config";

/**
 * Product catalog.
 * - Products marked `real: true` come from FG Kitty's own posters (brands they stock).
 *   Their prices are not known yet, so priceBND is null → shown as "Price on request".
 * - Everything else is PLACEHOLDER data — replace with the shop's real stock.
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
  /** null = price on request */
  priceBND: number | null;
  inStock: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: Localized;
  description: Localized;
  category: CategoryId;
  /** Base price in BND (used when a product has no variants). null = price on request. */
  priceBND: number | null;
  images: string[];
  variants?: ProductVariant[];
  inStock: boolean;
  tags?: string[];
  featured?: boolean;
  /** true = real product the shop stocks (from their posters) */
  real?: boolean;
};

const img = (c: CategoryId) => [`/images/products/${c}.svg`];
const poster = (name: string) => [`/images/posters/${name}.jpg`];

export const products: Product[] = [
  // ── Real products (from FG Kitty posters) — TODO: add prices ──
  {
    id: "r-happy-cat-adult",
    slug: "happy-cat-adult-dry-kibbles",
    category: "food",
    priceBND: null,
    images: poster("happy-cat-adult-kibbles"),
    inStock: true,
    featured: true,
    real: true,
    tags: ["adult", "dry", "happy-cat"],
    name: { en: "Happy Cat Adult Dry Kibbles", ms: "Makanan Kering Dewasa Happy Cat" },
    description: {
      en: "Premium adult dry food for cats 1+ years. Choose your cat's favourite flavour — beef, lamb, salmon or duck — plus an indoor recipe.",
      ms: "Makanan kering premium untuk kucing dewasa 1 tahun ke atas. Pilih perisa kegemaran kucing anda — daging lembu, kambing, salmon atau itik — serta resipi dalam rumah.",
    },
    variants: [
      { id: "salmon", label: "Atlantic Salmon", priceBND: null, inStock: true },
      { id: "beef", label: "Bavarian Beef", priceBND: null, inStock: true },
      { id: "lamb", label: "Farm Lamb", priceBND: null, inStock: true },
      { id: "duck", label: "Farm Duck", priceBND: null, inStock: true },
      { id: "indoor", label: "Indoor Atlantic Salmon", priceBND: null, inStock: true },
    ],
  },
  {
    id: "r-me-o-persian",
    slug: "me-o-persian-kibble",
    category: "food",
    priceBND: null,
    images: poster("me-o-persian-kibble"),
    inStock: true,
    featured: true,
    real: true,
    tags: ["persian", "dry", "me-o"],
    name: { en: "Me-O Persian Kibble", ms: "Makanan Kering Me-O Persian" },
    description: {
      en: "Complete and balanced nutrition made for Persians — for healthy skin and a shiny coat, hairball management and digestive support.",
      ms: "Nutrisi lengkap dan seimbang khas untuk kucing Parsi — untuk kulit sihat dan bulu berkilat, kawalan bola rambut dan sokongan pencernaan.",
    },
    variants: [
      { id: "persian-cat", label: "Persian Cat (1+ yrs, anti-hairball)", priceBND: null, inStock: true },
      { id: "persian-kitten", label: "Persian Kitten", priceBND: null, inStock: true },
    ],
  },
  {
    id: "r-sparkles-purrfectlicious",
    slug: "sparkles-purrfectlicious-treats",
    category: "food",
    priceBND: null,
    images: poster("promo-1010-treats"),
    inStock: true,
    featured: true,
    real: true,
    tags: ["treats", "freeze-dried", "sparkles"],
    name: { en: "Sparkles Purrfectlicious Freeze-Dried Treats", ms: "Snek Beku-Kering Sparkles Purrfectlicious" },
    description: {
      en: "Healthy, tasty, natural freeze-dried bites cats love — great for rewards and training.",
      ms: "Snek beku-kering yang sihat, sedap dan semula jadi kegemaran kucing — sesuai untuk ganjaran dan latihan.",
    },
    variants: [
      { id: "soft-duck", label: "Meaty Bites — Soft Duck", priceBND: null, inStock: true },
      { id: "chicken-cod", label: "Meaty Bites — Chicken & Cod Sandwich", priceBND: null, inStock: true },
      { id: "duck", label: "100% Natural Freeze-Dried Duck", priceBND: null, inStock: true },
      { id: "chicken-catnip", label: "Crunchy & Creamy — Chicken & Catnip", priceBND: null, inStock: true },
    ],
  },
  {
    id: "r-gaviar-creamy",
    slug: "gaviar-creamy-lickable-treat",
    category: "food",
    priceBND: null,
    images: poster("promo-1010-treats"),
    inStock: true,
    real: true,
    tags: ["treats", "lickable", "gaviar"],
    name: { en: "Gaviar+ Creamy Lickable Treat (5 × 10g)", ms: "Snek Jilat Gaviar+ Creamy (5 × 10g)" },
    description: {
      en: "Creamy lickable cat treat in 10g sticks — perfect for bonding, hydration and hiding pills.",
      ms: "Snek krim jilat dalam batang 10g — sesuai untuk bermesra, hidrasi dan menyembunyikan ubat.",
    },
    variants: [
      { id: "catnip-fish", label: "Catnip & Ocean Fish", priceBND: null, inStock: true },
      { id: "caviar-duck", label: "Caviar & Duck", priceBND: null, inStock: true },
      { id: "caviar-fish", label: "Caviar & Ocean Fish", priceBND: null, inStock: true },
      { id: "caviar-chicken", label: "Caviar & Chicken", priceBND: null, inStock: true },
    ],
  },
  {
    id: "r-pawsagree-cassava",
    slug: "pawsagree-cassava-cat-litter",
    category: "litter",
    priceBND: null,
    images: poster("pawsagree-cassava-litter"),
    inStock: true,
    featured: true,
    real: true,
    tags: ["litter", "cassava", "pawsagree"],
    name: { en: "Pawsagree Cassava Cat Litter 2.5kg", ms: "Pasir Kucing Ubi Kayu Pawsagree 2.5kg" },
    description: {
      en: "Plant-based cassava litter with superb odour control. Flushable, low dust and fast clumping.",
      ms: "Pasir kucing berasaskan ubi kayu dengan kawalan bau yang hebat. Boleh dibuang ke tandas, kurang debu dan cepat menggumpal.",
    },
    variants: [
      { id: "jasmine", label: "Jasmine", priceBND: null, inStock: true },
      { id: "cherry-blossom", label: "Cherry Blossom", priceBND: null, inStock: true },
    ],
  },
  // ── Sample products (placeholders) ──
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

/**
 * Commerce seam.
 *
 * UI code only talks to `commerce` and `booking` below — never to the data files
 * or WhatsApp helpers directly. To move to a real backend later (Shopify Storefront
 * API, Stripe Checkout, Medusa, a booking calendar…), write another implementation
 * of these interfaces and swap the exported instances. No component changes needed.
 */
import { products, categories, type Product, type CategoryId } from "@/data/products";
import { getBranch } from "@/data/branches";
import { getService } from "@/data/services";
import { site } from "@/data/site";
import { t, type Locale } from "@/i18n/config";
import { buildBookingMessage, buildOrderMessage, waLink, type BookingDetails } from "@/lib/whatsapp";
import type { CartItem } from "@/lib/cart-store";

export type ResolvedLine = {
  item: CartItem;
  product: Product;
  variantLabel?: string;
  /** null = price on request */
  unitPrice: number | null;
};

/** Result of starting a checkout or booking: where to send the user. */
export type RedirectResult = { url: string };

export interface CommerceProvider {
  getProducts(filter?: { category?: CategoryId }): Product[];
  getProduct(slug: string): Product | undefined;
  getCategories(): typeof categories;
  resolveCart(items: CartItem[]): ResolvedLine[];
  checkout(items: CartItem[], locale: Locale, branchId?: string): RedirectResult;
}

export type BookingRequest = Omit<BookingDetails, "serviceName" | "branchName"> & {
  serviceId: string;
  branchId: string;
};

export interface BookingProvider {
  submit(req: BookingRequest, locale: Locale): RedirectResult;
}

function unitPrice(p: Product, variantId?: string) {
  const v = variantId ? p.variants?.find((x) => x.id === variantId) : undefined;
  return { price: v?.priceBND ?? p.priceBND, label: v?.label };
}

/* ---------- Local data + WhatsApp implementation ---------- */

const localCommerce: CommerceProvider = {
  getProducts: (filter) =>
    filter?.category ? products.filter((p) => p.category === filter.category) : products,
  getProduct: (slug) => products.find((p) => p.slug === slug),
  getCategories: () => categories,
  resolveCart: (items) =>
    items.flatMap((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return [];
      const { price, label } = unitPrice(product, item.variantId);
      return [{ item, product, variantLabel: label, unitPrice: price }];
    }),
  checkout(items, locale, branchId) {
    const branch = branchId ? getBranch(branchId) : undefined;
    const lines = this.resolveCart(items).map((l) => ({
      name: t(l.product.name, locale),
      variant: l.variantLabel,
      qty: l.item.qty,
      unitPrice: l.unitPrice,
    }));
    const text = buildOrderMessage(lines, locale, branch?.name);
    return { url: waLink(branch?.whatsapp ?? site.whatsapp, text) };
  },
};

const whatsappBooking: BookingProvider = {
  submit(req, locale) {
    const branch = getBranch(req.branchId);
    const service = getService(req.serviceId);
    if (!branch || !service) throw new Error("Unknown branch or service");
    const text = buildBookingMessage(
      { ...req, serviceName: t(service.name, locale), branchName: branch.name },
      locale,
    );
    return { url: waLink(branch.whatsapp, text) };
  },
};

export const commerce: CommerceProvider = localCommerce;
export const booking: BookingProvider = whatsappBooking;

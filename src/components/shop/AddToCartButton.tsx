"use client";

import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import type { Product } from "@/data/products";
import { useCart } from "@/lib/cart-store";
import { formatPrice } from "@/lib/format";
import { buttonClass } from "@/components/ui/button";

export function AddToCartButton({
  product,
  locale,
  dict,
}: {
  product: Product;
  locale: Locale;
  dict: Dictionary["shop"];
}) {
  const add = useCart((s) => s.add);
  const variants = product.variants ?? [];
  const firstAvailable = variants.find((v) => v.inStock) ?? variants[0];
  const [variantId, setVariantId] = useState(firstAvailable?.id);
  const variant = variants.find((v) => v.id === variantId);
  const price = variant?.priceBND ?? product.priceBND;
  const inStock = product.inStock && (variant ? variant.inStock : true);

  return (
    <div className="space-y-6">
      <p className="text-3xl font-bold" data-testid="product-price">
        {price == null ? dict.priceOnRequest : formatPrice(price, locale)}
      </p>

      {variants.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">{product.real ? dict.flavour : dict.size}</legend>
          <div className="flex flex-wrap gap-2">
            {variants.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariantId(v.id)}
                aria-pressed={v.id === variantId}
                className={`rounded-full border-2 px-4 py-2 text-sm font-medium transition ${
                  v.id === variantId ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink"
                } ${!v.inStock ? "line-through opacity-60" : ""}`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <button
        type="button"
        disabled={!inStock}
        onClick={() => add(product.id, variant?.id)}
        className={buttonClass("brand", "lg", "w-full sm:w-auto")}
        data-testid="add-to-cart"
      >
        <ShoppingBag className="h-5 w-5" />
        {inStock ? dict.addToCart : dict.outOfStock}
      </button>
    </div>
  );
}

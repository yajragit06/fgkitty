"use client";

import { ShoppingBag } from "lucide-react";
import { useCart, useCartCount } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";

export function CartButton({ label }: { label: string }) {
  const count = useCartCount();
  const open = useCart((s) => s.open);
  const hydrated = useHydrated();
  const shown = hydrated ? count : 0;

  return (
    <button
      type="button"
      onClick={open}
      className="relative rounded-full p-2 text-ink transition hover:bg-sand"
      aria-label={`${label} (${shown})`}
      data-testid="cart-button"
    >
      <ShoppingBag className="h-6 w-6" />
      {shown > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-500 px-1 text-[11px] font-bold text-white">
          {shown}
        </span>
      )}
    </button>
  );
}

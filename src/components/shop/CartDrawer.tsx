"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { useCart } from "@/lib/cart-store";
import { useHydrated } from "@/lib/use-hydrated";
import { commerce } from "@/lib/commerce";
import { formatPrice } from "@/lib/format";
import { href } from "@/lib/paths";
import { branches } from "@/data/branches";
import { buttonClass } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function CartDrawer({ locale, dict }: { locale: Locale; dict: Dictionary["cart"] }) {
  const { items, isOpen, close, setQty, remove } = useCart();
  const hydrated = useHydrated();
  const [branchId, setBranchId] = useState(branches[0]?.id ?? "");

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  if (!hydrated || !isOpen) return null;

  const lines = commerce.resolveCart(items);
  const subtotal = lines.reduce((s, l) => s + (l.unitPrice ?? 0) * l.item.qty, 0);
  const hasTbc = lines.some((l) => l.unitPrice == null);
  const checkoutUrl = lines.length ? commerce.checkout(items, locale, branchId).url : "#";

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <button type="button" aria-label="Close" className="absolute inset-0 bg-ink/40" onClick={close} />
      <aside className="absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 id="cart-title" className="text-xl font-bold">
            {dict.title}
          </h2>
          <button type="button" onClick={close} className="rounded-full p-2 hover:bg-sand" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="text-muted">{dict.empty}</p>
            <Link href={href(locale, "/shop")} onClick={close} className={buttonClass("primary")}>
              {dict.continue}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5" data-testid="cart-lines">
              {lines.map(({ item, product, variantLabel, unitPrice }) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <Image
                    src={product.images[0]}
                    alt=""
                    width={72}
                    height={72}
                    className="h-18 w-18 shrink-0 rounded-xl bg-sand object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{t(product.name, locale)}</p>
                        {variantLabel && <p className="text-sm text-muted">{variantLabel}</p>}
                      </div>
                      <p className={`shrink-0 text-right ${unitPrice == null ? "text-xs text-muted" : "font-semibold"}`}>
                        {unitPrice == null ? dict.priceTbc : formatPrice(unitPrice * item.qty, locale)}
                      </p>
                    </div>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-full border border-line bg-white">
                        <button
                          type="button"
                          aria-label={dict.decrease}
                          onClick={() => setQty(item.key, item.qty - 1)}
                          className="p-1.5 hover:text-brand-600"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-semibold" data-testid="cart-qty">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          aria-label={dict.increase}
                          onClick={() => setQty(item.key, item.qty + 1)}
                          className="p-1.5 hover:text-brand-600"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.key)}
                        className="flex items-center gap-1 text-sm text-muted hover:text-brand-700"
                      >
                        <Trash2 className="h-4 w-4" /> {dict.remove}
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="space-y-4 border-t border-line px-5 py-5">
              <label className="block text-sm">
                <span className="font-medium">{dict.branch}</span>
                <select
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-line bg-white px-3 py-2.5"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex justify-between text-lg font-bold">
                <span>{dict.subtotal}</span>
                <span data-testid="cart-subtotal">{subtotal > 0 ? formatPrice(subtotal, locale) : "—"}</span>
              </div>
              {hasTbc && <p className="-mt-2 text-xs text-muted">{dict.someTbc}</p>}
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("whatsapp", "lg", "w-full")}
                data-testid="cart-checkout"
              >
                <WhatsAppIcon /> {dict.checkout}
              </a>
              <p className="text-center text-xs text-muted">{dict.note}</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

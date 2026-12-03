import Image from "next/image";
import Link from "next/link";
import { t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import type { Product } from "@/data/products";
import { categories } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { href } from "@/lib/paths";
import { Badge } from "@/components/ui/primitives";

export function ProductCard({ product, locale, dict }: { product: Product; locale: Locale; dict: Dictionary["shop"] }) {
  const prices = (product.variants?.length ? product.variants.map((v) => v.priceBND) : [product.priceBND]).filter(
    (p): p is number => p != null,
  );
  const minPrice = prices.length ? Math.min(...prices) : null;
  const multiple = (product.variants?.length ?? 0) > 1;
  const cat = categories.find((c) => c.id === product.category);

  return (
    <Link
      href={href(locale, `/shop/${product.slug}`)}
      className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-100"
    >
      <div className="relative aspect-[4/5] bg-sand">
        <Image
          src={product.images[0]}
          alt={t(product.name, locale)}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          className="object-cover transition group-hover:scale-105"
        />
        {!product.inStock && (
          <span className="absolute top-3 left-3">
            <Badge tone="muted">{dict.outOfStock}</Badge>
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        {cat && <p className="text-xs font-medium text-brand-600">{t(cat.name, locale)}</p>}
        <h3 className="mt-1 font-sans text-sm font-semibold leading-snug text-ink sm:text-base">
          {t(product.name, locale)}
        </h3>
        <p className="mt-auto pt-3 font-semibold text-ink">
          {minPrice == null ? (
            <span className="text-sm font-medium text-brand-600">{dict.priceOnRequest}</span>
          ) : (
            <>
              {multiple ? <span className="text-sm font-normal text-muted">{dict.from} </span> : null}
              {formatPrice(minPrice, locale)}
            </>
          )}
        </p>
      </div>
    </Link>
  );
}

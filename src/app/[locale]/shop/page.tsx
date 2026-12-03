import type { Metadata } from "next";
import Link from "next/link";
import { t } from "@/i18n/config";
import { commerce } from "@/lib/commerce";
import { alternatesFor, href } from "@/lib/paths";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import type { CategoryId } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container, PageHeader, PlaceholderNote } from "@/components/ui/primitives";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return { title: dict.shop.title, description: dict.shop.subtitle, alternates: alternatesFor(locale, "/shop") };
}

export default async function ShopPage({
  params,
  searchParams,
}: LocaleParams & { searchParams: Promise<{ category?: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const { category } = await searchParams;
  const categories = commerce.getCategories();
  const active = categories.find((c) => c.id === category)?.id as CategoryId | undefined;
  const products = commerce.getProducts(active ? { category: active } : undefined);
  const base = href(locale, "/shop");

  const pill = (isActive: boolean) =>
    `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive ? "bg-ink text-white" : "bg-white text-ink border border-line hover:border-ink"
    }`;

  return (
    <>
      <PageHeader title={dict.shop.title} subtitle={dict.shop.subtitle} />
      <Container>
        <nav aria-label="Categories" className="-mx-4 overflow-x-auto px-4 pb-2">
          <ul className="flex gap-2 sm:flex-wrap sm:justify-center">
            <li>
              <Link href={base} className={pill(!active)} aria-current={!active ? "page" : undefined}>
                {dict.shop.all}
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`${base}?category=${c.id}`}
                  className={pill(active === c.id)}
                  aria-current={active === c.id ? "page" : undefined}
                >
                  {t(c.name, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {products.length ? (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4" data-testid="product-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} locale={locale} dict={dict.shop} />
            ))}
          </div>
        ) : (
          <p className="mt-16 text-center text-muted">{dict.shop.empty}</p>
        )}
        <PlaceholderNote>{dict.shop.placeholderNote}</PlaceholderNote>
      </Container>
    </>
  );
}

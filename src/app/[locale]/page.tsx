import Link from "next/link";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { notFound } from "next/navigation";
import { commerce } from "@/lib/commerce";
import { href } from "@/lib/paths";
import { Hero, Features, Brands, Reviews, BranchesPreview, Cta } from "@/components/home/sections";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container, SectionHead } from "@/components/ui/primitives";
import { buttonClass } from "@/components/ui/button";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const featured = commerce.getProducts().filter((p) => p.featured).slice(0, 4);

  return (
    <>
      <Hero locale={locale} dict={dict} />
      <Features locale={locale} dict={dict} />

      <Container className="py-16">
        <SectionHead eyebrow={dict.nav.shop} title={dict.shop.featured} />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} locale={locale} dict={dict.shop} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href={href(locale, "/shop")} className={buttonClass("outline", "md")}>
            {dict.hero.ctaShop} →
          </Link>
        </div>
      </Container>

      <Brands locale={locale} dict={dict} />
      <Reviews locale={locale} dict={dict} />
      <BranchesPreview locale={locale} dict={dict} />
      <Cta locale={locale} dict={dict} />
    </>
  );
}

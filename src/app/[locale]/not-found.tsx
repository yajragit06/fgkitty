import Link from "next/link";
import { getDictionary } from "@/i18n/get-dictionary";
import { defaultLocale } from "@/i18n/config";
import { buttonClass } from "@/components/ui/button";
import { Container } from "@/components/ui/primitives";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/data/site";

// not-found receives no params; fall back to the default locale's copy.
export default function NotFound() {
  const dict = getDictionary(defaultLocale);
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <Logo name={site.name} className="h-20 w-auto" />
      <p className="mt-6 font-display text-6xl font-bold text-brand-500">404</p>
      <h1 className="mt-4 text-3xl font-bold">{dict.notFound.title}</h1>
      <p className="mt-3 max-w-md text-muted">{dict.notFound.text}</p>
      <Link href={`/${defaultLocale}`} className={buttonClass("primary", "lg", "mt-8")}>
        {dict.notFound.home}
      </Link>
    </Container>
  );
}

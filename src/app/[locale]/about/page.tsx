import type { Metadata } from "next";
import { alternatesFor } from "@/lib/paths";
import { HandHeart, MessageCircleHeart, Store } from "lucide-react";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { Container, PageHeader, PlaceholderNote, SectionHead } from "@/components/ui/primitives";
import { HeroIllustration } from "@/components/home/HeroIllustration";
import { Cta } from "@/components/home/sections";

const valueIcons = [HandHeart, MessageCircleHeart, Store];

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return { title: dict.nav.about, description: dict.about.lead, alternates: alternatesFor(locale, "/about") };
}

export default async function AboutPage({ params }: LocaleParams) {
  const { locale, dict } = await resolveLocale(params);
  const a = dict.about;
  return (
    <>
      <PageHeader title={a.title} subtitle={a.lead} />
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <HeroIllustration className="mx-auto w-full max-w-sm" />
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {a.body.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </Container>
      <PlaceholderNote>{a.placeholderNote}</PlaceholderNote>

      <Container className="py-20">
        <SectionHead title={a.valuesTitle} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {a.values.map((v, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <div key={v.title} className="rounded-3xl border border-line bg-white p-7">
                <Icon className="h-8 w-8 text-brand-500" />
                <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-muted">{v.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
      <Cta locale={locale} dict={dict} />
    </>
  );
}

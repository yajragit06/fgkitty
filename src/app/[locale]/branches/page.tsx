import type { Metadata } from "next";
import { alternatesFor } from "@/lib/paths";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { branches } from "@/data/branches";
import { BranchCards } from "@/components/home/sections";
import { Container, PageHeader } from "@/components/ui/primitives";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return { title: dict.nav.branches, description: dict.branchesSection.subtitle, alternates: alternatesFor(locale, "/branches") };
}

export default async function BranchesPage({ params }: LocaleParams) {
  const { locale, dict } = await resolveLocale(params);
  return (
    <>
      <PageHeader title={dict.branchesSection.title} subtitle={dict.branchesSection.subtitle} />
      <Container className="space-y-10">
        <BranchCards locale={locale} dict={dict} />
        <div className="grid gap-6 md:grid-cols-2">
          {branches.map((b) => (
            <iframe
              key={b.id}
              title={`Map — ${b.name}`}
              src={`https://maps.google.com/maps?q=${b.lat},${b.lng}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full rounded-3xl border border-line bg-sand"
            />
          ))}
        </div>
      </Container>
    </>
  );
}

import type { Metadata } from "next";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { BookingForm } from "@/components/booking/BookingForm";
import { Container, PageHeader } from "@/components/ui/primitives";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { dict } = await resolveLocale(params);
  return { title: dict.booking.title, description: dict.booking.subtitle };
}

export default async function BookingPage({
  params,
  searchParams,
}: LocaleParams & { searchParams: Promise<{ service?: string }> }) {
  const { locale, dict } = await resolveLocale(params);
  const { service } = await searchParams;
  return (
    <>
      <PageHeader title={dict.booking.title} subtitle={dict.booking.subtitle} />
      <Container className="max-w-3xl">
        <div className="rounded-[2rem] border border-line bg-white p-6 shadow-sm sm:p-10">
          <BookingForm key={service ?? "default"} locale={locale} dict={dict.booking} initialService={service} />
        </div>
      </Container>
    </>
  );
}

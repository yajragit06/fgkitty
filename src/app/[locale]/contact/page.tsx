import type { Metadata } from "next";
import { alternatesFor } from "@/lib/paths";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { resolveLocale, type LocaleParams } from "@/lib/page";
import { site } from "@/data/site";
import { branches } from "@/data/branches";
import { Container, PageHeader } from "@/components/ui/primitives";
import { ContactForm } from "@/components/booking/ContactForm";
import { FacebookIcon, InstagramIcon } from "@/components/ui/BrandIcons";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale, dict } = await resolveLocale(params);
  return { title: dict.contact.title, description: dict.contact.subtitle, alternates: alternatesFor(locale, "/contact") };
}

export default async function ContactPage({ params }: LocaleParams) {
  const { dict } = await resolveLocale(params);
  const b = dict.branchesSection;
  return (
    <>
      <PageHeader title={dict.contact.title} subtitle={dict.contact.subtitle} />
      <Container className="grid gap-10 md:grid-cols-5">
        <div className="space-y-8 md:col-span-2">
          {branches.map((br) => (
            <div key={br.id}>
              <h2 className="text-xl font-bold">{br.name}</h2>
              <ul className="mt-3 space-y-2 text-muted">
                <li className="flex gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-ink" /> {br.address}
                </li>
                <li className="flex gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-ink" />
                  <a href={`tel:${br.phone.replace(/\s/g, "")}`} className="hover:text-brand-600">
                    {br.phone}
                  </a>
                </li>
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-xl font-bold">{b.hours}</h2>
            <p className="mt-3 flex gap-3 text-muted">
              <Clock className="h-5 w-5 shrink-0 text-ink" />
              <span>
                {b.daily}: {site.hours.open}–{site.hours.close}
                <br />
                {b.friday}: {b.fridayBreak} (12:00–14:00)
              </span>
            </p>
          </div>
          <div>
            <h2 className="text-xl font-bold">{dict.contact.follow}</h2>
            <div className="mt-3 flex flex-col gap-2 text-muted">
              <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-600">
                <InstagramIcon /> @fgkittypethouse
              </a>
              <a href={site.socials.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand-600">
                <FacebookIcon /> Fgkittypethouse
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-brand-600">
                <Mail className="h-5 w-5" /> {dict.contact.emailUs}
              </a>
            </div>
          </div>
        </div>
        <div className="rounded-[2rem] border border-line bg-white p-6 shadow-sm sm:p-10 md:col-span-3">
          <ContactForm dict={dict.contact} branchLabel={dict.booking.branch} />
        </div>
      </Container>
    </>
  );
}

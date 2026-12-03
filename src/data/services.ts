import type { Localized } from "@/i18n/config";

export type ServiceId = "grooming" | "boarding" | "consultation";

export type Service = {
  id: ServiceId;
  name: Localized;
  description: Localized;
  /** Starting price in BND, or null to show "Ask us". TODO: placeholder prices. */
  fromPrice: number | null;
  icon: "scissors" | "home" | "stethoscope";
  /** Boarding needs a check-out date. */
  multiDay?: boolean;
};

export const services: Service[] = [
  {
    id: "grooming",
    icon: "scissors",
    fromPrice: null,
    name: { en: "Cat Grooming", ms: "Dandanan Kucing" },
    description: {
      en: "Bath, blow-dry, brushing, nail trim and ear cleaning by gentle, cat-savvy hands.",
      ms: "Mandi, keringkan, sikat, potong kuku dan bersihkan telinga dengan penuh kelembutan.",
    },
  },
  {
    id: "boarding",
    icon: "home",
    fromPrice: null,
    multiDay: true,
    name: { en: "Cat Boarding", ms: "Penginapan Kucing" },
    description: {
      en: "Going away? Your cat stays in a clean, calm space with daily feeding and care.",
      ms: "Bercuti? Kucing anda tinggal di ruang yang bersih dan tenang dengan penjagaan harian.",
    },
  },
  {
    id: "consultation",
    icon: "stethoscope",
    fromPrice: null,
    name: { en: "Cat Care Advice", ms: "Nasihat Penjagaan Kucing" },
    description: {
      en: "Not sure which food, litter or vitamins suit your cat? Book a chat with our team.",
      ms: "Tidak pasti makanan, pasir atau vitamin yang sesuai? Tempah sesi bersama pasukan kami.",
    },
  },
];

export function getService(id: string | undefined | null): Service | undefined {
  return services.find((s) => s.id === id);
}

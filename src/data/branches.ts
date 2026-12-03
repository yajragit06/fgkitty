import type { Localized } from "@/i18n/config";

export type Branch = {
  id: string;
  name: string;
  area: Localized;
  address: string;
  phone: string;
  /** WhatsApp number for this branch, digits only incl. country code. */
  whatsapp: string;
  lat: number;
  lng: number;
  mapsUrl: string;
};

export const branches: Branch[] = [
  {
    id: "gadong",
    name: "Gadong",
    area: { en: "Kampong Gadong, Brunei-Muara", ms: "Kampong Gadong, Brunei-Muara" },
    address: "Block C, Unit No. 4, Jalan Batu Bersurat, BE3519 Gadong", // TODO: confirm
    phone: "+673 245 7683", // TODO: confirm
    whatsapp: "6738716383", // TODO: placeholder — set this branch's WhatsApp
    lat: 4.916,
    lng: 114.913,
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=FG+Kitty+Pet+House+Gadong",
  },
  {
    id: "tanjung-bunut",
    name: "Tanjung Bunut",
    area: { en: "Tanjung Bunut, Brunei-Muara", ms: "Tanjung Bunut, Brunei-Muara" },
    address: "Tanjung Bunut, Brunei-Muara", // TODO: full street address
    phone: "+673 245 7683", // TODO: confirm
    whatsapp: "6738716383", // TODO: placeholder — set this branch's WhatsApp
    lat: 4.8908462,
    lng: 114.8562115,
    mapsUrl:
      "https://www.google.com/maps/place/FG+KITTY+PET+HOUSE+(+Tanjung+Bunut+Branch)/@4.8908462,114.8562115,17z",
  },
];

export function getBranch(id: string): Branch | undefined {
  return branches.find((b) => b.id === id);
}

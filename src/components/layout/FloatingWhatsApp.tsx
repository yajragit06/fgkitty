"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { Dictionary } from "@/i18n/en";
import { branches } from "@/data/branches";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function FloatingWhatsApp({ dict }: { dict: Dictionary["floating"] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <div className="w-64 rounded-2xl border border-line bg-white p-4 shadow-xl">
          <p className="text-sm font-medium">{dict.choose}</p>
          <ul className="mt-3 space-y-2">
            {branches.map((b) => (
              <li key={b.id}>
                <a
                  href={waLink(b.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-cream px-3 py-2.5 text-sm font-medium hover:bg-brand-50"
                >
                  <WhatsAppIcon className="h-4 w-4 text-whatsapp-dark" /> {b.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={dict.label}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/20 transition hover:scale-105 hover:bg-whatsapp-dark"
      >
        {open ? <X className="h-6 w-6" /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>
    </div>
  );
}

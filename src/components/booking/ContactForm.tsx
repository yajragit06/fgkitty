"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/en";
import { branches } from "@/data/branches";
import { waLink } from "@/lib/whatsapp";
import { buttonClass } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const input =
  "mt-1.5 w-full rounded-xl border border-line bg-white px-3.5 py-2.5 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none";

export function ContactForm({ dict, branchLabel }: { dict: Dictionary["contact"]; branchLabel: string }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [branchId, setBranchId] = useState(branches[0].id);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    const branch = branches.find((b) => b.id === branchId) ?? branches[0];
    const text = name.trim() ? `${name.trim()}: ${message.trim()}` : message.trim();
    window.open(waLink(branch.whatsapp, text), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block text-sm font-medium">
        {dict.name}
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={input} />
      </label>
      <label className="block text-sm font-medium">
        {branchLabel}
        <select value={branchId} onChange={(e) => setBranchId(e.target.value)} className={input}>
          {branches.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium">
        {dict.message}
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={input} />
      </label>
      <button type="submit" className={buttonClass("whatsapp", "lg", "w-full")}>
        <WhatsAppIcon /> {dict.send}
      </button>
    </form>
  );
}

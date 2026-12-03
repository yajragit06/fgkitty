"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { CalendarCheck, ExternalLink } from "lucide-react";
import { t, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/en";
import { services, getService, type ServiceId } from "@/data/services";
import { branches } from "@/data/branches";
import { booking } from "@/lib/commerce";
import { slotsFor, todayISO } from "@/lib/hours";
import { formatTime } from "@/lib/format";
import { buttonClass } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

type Fields = {
  serviceId: ServiceId;
  branchId: string;
  date: string;
  checkoutDate: string;
  time: string;
  ownerName: string;
  phone: string;
  catCount: string;
  catName: string;
  breed: string;
  notes: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const inputCls =
  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-ink placeholder:text-muted/60 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 focus:outline-none";

function Field({
  id,
  label,
  error,
  optional,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  optional?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {optional ? <span className="font-normal text-muted"> ({optional})</span> : <span className="text-brand-600"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function BookingForm({
  locale,
  dict,
  initialService,
}: {
  locale: Locale;
  dict: Dictionary["booking"];
  initialService?: string;
}) {
  const [f, setF] = useState<Fields>({
    serviceId: getService(initialService)?.id ?? services[0].id,
    branchId: "",
    date: "",
    checkoutDate: "",
    time: "",
    ownerName: "",
    phone: "",
    catCount: "1",
    catName: "",
    breed: "",
    notes: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const service = getService(f.serviceId)!;
  const slots = useMemo(() => slotsFor(f.date), [f.date]);
  const isFriday = f.date ? new Date(`${f.date}T00:00`).getDay() === 5 : false;

  const set = <K extends keyof Fields>(k: K, v: Fields[K]) => {
    setF((prev) => {
      const next = { ...prev, [k]: v };
      // clear a chosen time that's no longer valid for the new date
      if (k === "date" && next.time && !slotsFor(next.date).includes(next.time)) next.time = "";
      return next;
    });
    setErrors((e) => ({ ...e, [k]: undefined }));
    setWaUrl(null);
  };

  function validate(): Errors {
    const e: Errors = {};
    const req = dict.errors.required;
    if (!f.branchId) e.branchId = req;
    if (!f.date) e.date = req;
    else if (f.date < todayISO()) e.date = dict.errors.date;
    if (!f.time) e.time = req;
    if (service.multiDay) {
      if (!f.checkoutDate) e.checkoutDate = req;
      else if (f.date && f.checkoutDate <= f.date) e.checkoutDate = dict.errors.checkout;
    }
    if (!f.ownerName.trim()) e.ownerName = req;
    if (!f.phone.trim()) e.phone = req;
    else if (!/^\+?[\d\s-]{7,15}$/.test(f.phone.trim())) e.phone = dict.errors.phone;
    const n = Number(f.catCount);
    if (!Number.isInteger(n) || n < 1 || n > 10) e.catCount = dict.errors.catCount;
    return e;
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.getElementById(`bk-${first}`)?.focus();
      return;
    }
    const { url } = booking.submit(
      {
        serviceId: f.serviceId,
        branchId: f.branchId,
        date: f.date,
        time: f.time,
        checkoutDate: service.multiDay ? f.checkoutDate : undefined,
        ownerName: f.ownerName.trim(),
        phone: f.phone.trim(),
        catCount: Number(f.catCount),
        catName: f.catName.trim() || undefined,
        breed: f.breed.trim() || undefined,
        notes: f.notes.trim() || undefined,
      },
      locale,
    );
    setWaUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const cls = (k: keyof Fields) => `${inputCls} ${errors[k] ? "border-red-400" : "border-line"}`;
  const aria = (k: keyof Fields) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `bk-${k}-error` } : {};

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-8" data-testid="booking-form">
      {/* Service */}
      <fieldset>
        <legend className="text-sm font-medium">
          {dict.service} <span className="text-brand-600">*</span>
        </legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {services.map((s) => (
            <label
              key={s.id}
              className={`cursor-pointer rounded-2xl border-2 p-4 text-sm font-semibold transition ${
                f.serviceId === s.id ? "border-brand-500 bg-brand-50" : "border-line bg-white hover:border-ink/40"
              }`}
            >
              <input
                type="radio"
                name="service"
                value={s.id}
                checked={f.serviceId === s.id}
                onChange={() => set("serviceId", s.id)}
                className="sr-only"
              />
              {t(s.name, locale)}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Branch */}
      <fieldset>
        <legend className="text-sm font-medium">
          {dict.branch} <span className="text-brand-600">*</span>
        </legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {branches.map((b, i) => (
            <label
              key={b.id}
              className={`cursor-pointer rounded-2xl border-2 p-4 transition ${
                f.branchId === b.id ? "border-brand-500 bg-brand-50" : "border-line bg-white hover:border-ink/40"
              }`}
            >
              <input
                id={i === 0 ? "bk-branchId" : undefined}
                type="radio"
                name="branch"
                value={b.id}
                checked={f.branchId === b.id}
                onChange={() => set("branchId", b.id)}
                className="sr-only"
              />
              <span className="block font-semibold">{b.name}</span>
              <span className="block text-sm text-muted">{t(b.area, locale)}</span>
            </label>
          ))}
        </div>
        {errors.branchId && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {errors.branchId}
          </p>
        )}
      </fieldset>

      {/* Date / time */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="bk-date" label={dict.date} error={errors.date}>
          <input
            id="bk-date"
            type="date"
            min={todayISO()}
            value={f.date}
            onChange={(e) => set("date", e.target.value)}
            className={cls("date")}
            {...aria("date")}
          />
        </Field>
        <Field id="bk-time" label={dict.time} error={errors.time}>
          <select
            id="bk-time"
            value={f.time}
            onChange={(e) => set("time", e.target.value)}
            disabled={!f.date}
            className={cls("time")}
            {...aria("time")}
          >
            <option value="">{f.date ? dict.selectTime : dict.pickDateFirst}</option>
            {slots.map((s) => (
              <option key={s} value={s}>
                {formatTime(s, locale)}
              </option>
            ))}
          </select>
          {isFriday && <p className="mt-1 text-xs text-muted">{dict.fridayNote}</p>}
        </Field>
        {service.multiDay && (
          <Field id="bk-checkoutDate" label={dict.checkoutDate} error={errors.checkoutDate}>
            <input
              id="bk-checkoutDate"
              type="date"
              min={f.date || todayISO()}
              value={f.checkoutDate}
              onChange={(e) => set("checkoutDate", e.target.value)}
              className={cls("checkoutDate")}
              {...aria("checkoutDate")}
            />
          </Field>
        )}
      </div>

      {/* Owner */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="bk-ownerName" label={dict.ownerName} error={errors.ownerName}>
          <input
            id="bk-ownerName"
            autoComplete="name"
            value={f.ownerName}
            onChange={(e) => set("ownerName", e.target.value)}
            className={cls("ownerName")}
            {...aria("ownerName")}
          />
        </Field>
        <Field id="bk-phone" label={dict.phone} error={errors.phone}>
          <input
            id="bk-phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="+673 …"
            value={f.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={cls("phone")}
            {...aria("phone")}
          />
        </Field>
      </div>

      {/* Cat */}
      <div className="grid gap-5 sm:grid-cols-3">
        <Field id="bk-catCount" label={dict.catCount} error={errors.catCount}>
          <input
            id="bk-catCount"
            type="number"
            min={1}
            max={10}
            value={f.catCount}
            onChange={(e) => set("catCount", e.target.value)}
            className={cls("catCount")}
            {...aria("catCount")}
          />
        </Field>
        <Field id="bk-catName" label={dict.catName} optional={dict.optional}>
          <input id="bk-catName" value={f.catName} onChange={(e) => set("catName", e.target.value)} className={cls("catName")} />
        </Field>
        <Field id="bk-breed" label={dict.breed} optional={dict.optional}>
          <input id="bk-breed" value={f.breed} onChange={(e) => set("breed", e.target.value)} className={cls("breed")} />
        </Field>
      </div>

      <Field id="bk-notes" label={dict.notes} optional={dict.optional}>
        <textarea
          id="bk-notes"
          rows={3}
          placeholder={dict.notesPlaceholder}
          value={f.notes}
          onChange={(e) => set("notes", e.target.value)}
          className={cls("notes")}
        />
      </Field>

      <div className="space-y-3">
        <button type="submit" className={buttonClass("whatsapp", "lg", "w-full")} data-testid="booking-submit">
          <WhatsAppIcon /> {dict.submit}
        </button>
        {waUrl && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="booking-wa-link"
            className="flex items-center justify-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700"
          >
            <CalendarCheck className="h-4 w-4" />
            {dict.submit} <ExternalLink className="h-4 w-4" />
          </a>
        )}
        <p className="text-center text-xs text-muted">{dict.disclaimer}</p>
      </div>
    </form>
  );
}

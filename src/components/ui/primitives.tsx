import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function SectionHead({
  eyebrow,
  title,
  subtitle,
  as: Tag = "h2",
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "mx-auto text-center" : "text-left";
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
      )}
      <Tag
        className={`font-display font-bold text-ink ${Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl"}`}
      >
        {title}
      </Tag>
      {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
    </div>
  );
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Container className="pt-14 pb-10 sm:pt-20">
      <SectionHead as="h1" title={title} subtitle={subtitle} />
    </Container>
  );
}

export function Badge({ children, tone = "brand" }: { children: ReactNode; tone?: "brand" | "muted" }) {
  const cls = tone === "brand" ? "bg-brand-100 text-brand-700" : "bg-sand text-muted";
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${cls}`}>
      {children}
    </span>
  );
}

export function PlaceholderNote({ children }: { children: ReactNode }) {
  return (
    <p className="mx-auto mt-6 w-fit rounded-full border border-dashed border-brand-300 bg-brand-50 px-4 py-1.5 text-center text-xs font-medium text-brand-700">
      {children}
    </p>
  );
}

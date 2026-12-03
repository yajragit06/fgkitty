export function CatMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#f26a1b" />
      <path
        d="M10 30V13.5c0-.9 1-1.3 1.7-.7l5 4.4a13 13 0 0 1 6.6 0l5-4.4c.7-.6 1.7-.2 1.7.7V30c0 1.1-.9 2-2 2H12a2 2 0 0 1-2-2Z"
        fill="#fffaf3"
      />
      <circle cx="16" cy="23" r="1.6" fill="#1c1917" />
      <circle cx="24" cy="23" r="1.6" fill="#1c1917" />
      <path d="M18.6 26.4h2.8L20 28z" fill="#f26a1b" />
    </svg>
  );
}

export function Logo({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-2.5">
      <CatMark />
      <span className="font-display text-lg font-bold leading-none text-ink">
        {name.replace(" Pet House", "")}
        <span className="block text-[11px] font-medium tracking-[0.2em] text-muted uppercase">Pet House</span>
      </span>
    </span>
  );
}

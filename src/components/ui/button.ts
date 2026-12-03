export type ButtonVariant = "primary" | "brand" | "outline" | "whatsapp" | "inverted" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-ink text-white hover:bg-stone-800",
  brand: "bg-brand-500 text-white hover:bg-brand-600",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark",
  inverted: "bg-white text-ink hover:bg-brand-50",
  ghost: "text-ink hover:bg-sand",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md", extra = "") {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim();
}

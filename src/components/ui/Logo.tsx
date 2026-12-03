import Image from "next/image";

/**
 * Brand logo. Source: the shop's own logo, background removed and cropped
 * (public/images/logo.png, plus logo-white.png for dark backgrounds).
 * TODO: swap for a vector (SVG) or high-res PNG from the owner for sharper rendering.
 */
export function Logo({
  name,
  variant = "color",
  className = "h-11 w-auto",
  priority = false,
}: {
  name: string;
  variant?: "color" | "white";
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={variant === "white" ? "/images/logo-white.png" : "/images/logo.png"}
      alt={name}
      width={364}
      height={200}
      priority={priority}
      className={className}
    />
  );
}

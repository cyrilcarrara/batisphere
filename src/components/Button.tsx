import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "outline-light" | "light";

const styles: Record<Variant, string> = {
  primary: "bg-terracotta text-white hover:bg-terracotta-dark shadow-[0_10px_30px_-12px_rgba(166,94,67,0.7)]",
  dark: "bg-anthracite text-white hover:bg-black",
  outline: "border border-anthracite/25 text-anthracite hover:border-anthracite hover:bg-anthracite hover:text-white",
  "outline-light": "border border-white/40 text-white hover:bg-white hover:text-anthracite",
  light: "bg-cream text-anthracite hover:bg-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
};

export function Button({ href, children, variant = "primary", className = "", ariaLabel }: Props) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[0.95rem] font-semibold tracking-wide transition-all duration-300 ease-out-soft ${styles[variant]} ${className}`;
  const external = href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http");
  if (external) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "outline-light" | "text";

const styles: Record<Variant, string> = {
  primary:
    "bg-violet-600 text-white border border-violet-600 hover:bg-violet-700 hover:border-violet-700 hover:-translate-y-px hover:shadow-[0_10px_24px_-10px_rgb(112_25_214/0.65)]",
  secondary: "bg-white/0 text-ink border border-line-strong hover:border-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink border border-white hover:bg-violet-50 hover:-translate-y-px",
  "outline-light": "bg-transparent text-white border border-white/35 hover:border-white hover:bg-white hover:text-ink",
  text: "text-ink underline-offset-4 hover:underline px-0! py-0! border-0",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
  ...rest
}: { href: string; children: ReactNode; variant?: Variant; arrow?: boolean } & Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link
      href={href}
      className={`group/btn inline-flex min-h-12 items-center justify-center gap-2 rounded-sm px-6 py-3 text-[0.95rem] font-semibold transition-all duration-300 ease-out ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-x-1" strokeWidth={2} />}
    </Link>
  );
}

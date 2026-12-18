import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/button inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap " +
  "transition-[background-color,border-color,color,transform] duration-200 ease-out-soft " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-brand-ink hover:bg-brand-soft",
  secondary: "border border-line-strong bg-surface text-fg hover:border-fg-subtle hover:bg-surface-raised",
  ghost: "text-fg-muted hover:bg-surface hover:text-fg",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-[0.9375rem]",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Ícone à direita, com leve deslocamento no hover. */
  trailingIcon?: ReactNode;
}

export function Button({
  variant,
  size,
  className,
  trailingIcon,
  children,
  type = "button",
  ...props
}: CommonProps & ComponentProps<"button">) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {trailingIcon && <TrailingIcon>{trailingIcon}</TrailingIcon>}
    </button>
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  trailingIcon,
  children,
  ...props
}: CommonProps & ComponentProps<typeof Link>) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {trailingIcon && <TrailingIcon>{trailingIcon}</TrailingIcon>}
    </Link>
  );
}

function TrailingIcon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden className="transition-transform duration-200 ease-out-soft group-hover/button:translate-x-0.5">
      {children}
    </span>
  );
}

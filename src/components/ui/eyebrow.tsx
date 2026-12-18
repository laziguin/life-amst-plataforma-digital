import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Rótulo técnico em monoespaçada, usado acima de títulos. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-brand uppercase", className)}>
      <span aria-hidden className="h-px w-5 bg-brand/70" />
      {children}
    </p>
  );
}

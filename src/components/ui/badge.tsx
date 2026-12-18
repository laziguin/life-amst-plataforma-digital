import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "brand" | "warning";

const tones: Record<Tone, string> = {
  neutral: "border-line-strong text-fg-muted",
  brand: "border-brand/35 bg-brand/10 text-brand-soft",
  warning: "border-warning/35 bg-warning-deep/60 text-warning",
};

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 text-xs leading-5 font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Marca tipográfica PROVISÓRIA — substituir pelo logotipo oficial da Life AMST
 * (arquivo vetorial pendente, ver docs/PENDENCIAS.md).
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Life AMST — página inicial"
      className={cn("group inline-flex items-center gap-2.5 rounded-sm", className)}
    >
      <svg aria-hidden viewBox="0 0 28 28" className="size-7 shrink-0">
        <rect x="0.75" y="0.75" width="26.5" height="26.5" rx="6" className="fill-brand-deep stroke-brand/50" />
        <path
          d="M9 7.5v13h10"
          fill="none"
          className="stroke-brand transition-[stroke-dashoffset] duration-500"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="19" cy="9.5" r="2" className="fill-brand-soft" />
      </svg>
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className="text-[1.0625rem] font-semibold tracking-tight text-fg">Life</span>
        <span className="font-mono text-[0.8125rem] font-medium tracking-[0.12em] text-brand">AMST</span>
      </span>
    </Link>
  );
}

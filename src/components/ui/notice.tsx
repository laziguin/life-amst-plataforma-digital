import { CircleAlert, Info } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "info" | "pending";

/**
 * Aviso contextual. O tom "pending" sinaliza conteúdo que aguarda informação oficial da Life AMST —
 * é intencionalmente visível para que pendências não passem despercebidas.
 */
export function Notice({
  tone = "info",
  title,
  children,
  className,
}: {
  tone?: Tone;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  const Icon = tone === "pending" ? CircleAlert : Info;
  return (
    <div
      className={cn(
        "flex gap-3 rounded-md border p-4 text-sm",
        tone === "pending" ? "border-warning/30 bg-warning-deep/40" : "border-line-strong bg-surface",
        className,
      )}
    >
      <Icon
        aria-hidden
        className={cn("mt-0.5 size-4 shrink-0", tone === "pending" ? "text-warning" : "text-brand")}
      />
      <div className="space-y-1 text-fg-muted">
        {title && <p className="font-medium text-fg">{title}</p>}
        <div className="text-pretty">{children}</div>
      </div>
    </div>
  );
}

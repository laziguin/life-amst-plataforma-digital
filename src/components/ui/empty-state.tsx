import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: {
  icon: LucideIcon;
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-lg border border-dashed border-line-strong px-6 py-14 text-center",
        className,
      )}
    >
      <span className="grid size-11 place-items-center rounded-md border border-line-strong bg-surface text-fg-muted">
        <Icon aria-hidden className="size-5" />
      </span>
      <p className="mt-5 font-medium">{title}</p>
      {description && <div className="mt-2 max-w-md text-sm text-pretty text-fg-muted">{description}</div>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

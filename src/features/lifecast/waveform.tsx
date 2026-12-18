import { cn } from "@/lib/cn";

/** Forma de onda decorativa e determinística (mesmo resultado no servidor e no cliente). */
const BARS = Array.from({ length: 56 }, (_, i) => {
  const v = Math.abs(Math.sin(i * 0.55) * 0.6 + Math.sin(i * 1.7) * 0.3 + Math.sin(i * 0.13) * 0.25);
  return Math.round((0.18 + Math.min(v, 1) * 0.82) * 100) / 100;
});

export function Waveform({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <div aria-hidden className={cn("flex h-full items-center justify-between gap-[3px] overflow-hidden", className)}>
      {BARS.map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[3px] shrink-0 origin-center rounded-full bg-current",
            animated && "motion-safe:animate-[wave_2.4s_ease-in-out_infinite]",
          )}
          style={{ height: `${h * 100}%`, animationDelay: animated ? `${(i % 14) * -0.17}s` : undefined }}
        />
      ))}
    </div>
  );
}

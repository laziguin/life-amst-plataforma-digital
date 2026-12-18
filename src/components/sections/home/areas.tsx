import { GraduationCap, HardHat, HeartPulse } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { SERVICE_AREAS } from "@/content/services";

const ICONS = {
  "seguranca-do-trabalho": HardHat,
  "saude-ocupacional": HeartPulse,
  capacitacao: GraduationCap,
} as const;

export function HomeAreas() {
  return (
    <section aria-labelledby="areas-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <SectionHeader id="areas-title" eyebrow="Áreas de atuação" title="Três frentes, um mesmo compromisso com a prevenção." />
        <ul className="mt-14 grid border-t border-line md:grid-cols-3">
          {SERVICE_AREAS.map((area, index) => {
            const Icon = ICONS[area.id as keyof typeof ICONS] ?? HardHat;
            return (
              <li
                key={area.id}
                className="border-b border-line py-8 md:border-b-0 md:px-8 md:py-10 md:first:pl-0 md:[&:not(:first-child)]:border-l"
              >
                <div className="flex items-center justify-between">
                  <Icon aria-hidden className="size-6 text-brand" strokeWidth={1.5} />
                  <span className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 text-xl font-semibold">{area.title}</h3>
                <p className="mt-3 text-pretty text-fg-muted">{area.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

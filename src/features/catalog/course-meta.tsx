import { Clock, MonitorPlay } from "lucide-react";
import { MODALITY_LABEL, type Course } from "@/modules/catalog/types";

export function formatWorkload(hours: number | null): string {
  if (hours === null) return "Carga horária a confirmar";
  return `${hours.toLocaleString("pt-BR")} ${hours === 1 ? "hora" : "horas"}`;
}

export function formatModalities(course: Pick<Course, "modalities">): string {
  if (course.modalities.length === 0) return "Modalidade a definir";
  return course.modalities.map((m) => MODALITY_LABEL[m]).join(" · ");
}

export function CourseMeta({ course }: { course: Course }) {
  return (
    <dl className="flex flex-col gap-1.5 text-sm text-fg-muted">
      <div className="flex items-center gap-2">
        <dt className="sr-only">Carga horária</dt>
        <Clock aria-hidden className="size-4 text-fg-subtle" />
        <dd className={course.workloadHours === null ? "text-fg-subtle" : undefined}>{formatWorkload(course.workloadHours)}</dd>
      </div>
      <div className="flex items-center gap-2">
        <dt className="sr-only">Modalidade</dt>
        <MonitorPlay aria-hidden className="size-4 text-fg-subtle" />
        <dd className={course.modalities.length === 0 ? "text-fg-subtle" : undefined}>{formatModalities(course)}</dd>
      </div>
    </dl>
  );
}

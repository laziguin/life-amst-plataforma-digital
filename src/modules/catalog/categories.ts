import type { Category, CategoryId } from "./types";

export const CATEGORIES: readonly Category[] = [
  { id: "normas-regulamentadoras", label: "Normas Regulamentadoras" },
  { id: "seguranca-do-trabalho", label: "Segurança do Trabalho" },
  { id: "saude-ocupacional", label: "Saúde Ocupacional" },
  { id: "medicina-do-trabalho", label: "Medicina do Trabalho" },
  { id: "capacitacao-profissional", label: "Capacitação profissional" },
  { id: "outros", label: "Outros treinamentos" },
];

const byId = new Map(CATEGORIES.map((c) => [c.id, c]));

export function getCategoryLabel(id: CategoryId): string {
  return byId.get(id)?.label ?? id;
}

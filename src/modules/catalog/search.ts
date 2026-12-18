import type { CategoryId, Course, Modality } from "./types";

/** Remove acentos e normaliza caixa para busca tolerante ("eletricidade" ≈ "Eletricidade"). */
export function normalizeText(value: string): string {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export interface CatalogFilters {
  query: string;
  category: CategoryId | null;
  modality: Modality | null;
}

export function filterCourses(courses: readonly Course[], filters: CatalogFilters): Course[] {
  const terms = normalizeText(filters.query).split(/\s+/).filter(Boolean);
  return courses.filter((course) => {
    if (filters.category && course.categoryId !== filters.category) return false;
    if (filters.modality && !course.modalities.includes(filters.modality)) return false;
    if (terms.length === 0) return true;
    const haystack = normalizeText(
      [course.title, course.norm?.code, course.norm?.officialTitle, course.summary].filter(Boolean).join(" "),
    );
    // "NR 35", "nr35" e "NR-35" devem encontrar o mesmo treinamento
    const compactHaystack = haystack.replace(/[\s-]/g, "");
    return terms.every((t) => haystack.includes(t) || compactHaystack.includes(t.replace(/-/g, "")));
  });
}

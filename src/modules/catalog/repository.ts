import "server-only";
import { COURSES } from "@/content/courses";
import type { Course } from "./types";

/**
 * Ponto único de acesso ao catálogo.
 * Hoje lê do conteúdo versionado no repositório; quando o catálogo migrar para o banco,
 * apenas este arquivo muda — páginas e componentes continuam iguais.
 */
export async function listCourses(): Promise<Course[]> {
  return [...COURSES].sort((a, b) => a.title.localeCompare(b.title, "pt-BR", { numeric: true }));
}

export async function listFeaturedCourses(limit = 6): Promise<Course[]> {
  const all = await listCourses();
  return all.filter((c) => c.featured).slice(0, limit);
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  return COURSES.find((c) => c.slug === slug) ?? null;
}

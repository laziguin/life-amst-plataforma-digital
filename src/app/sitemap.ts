import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { listCourses } from "@/modules/catalog/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const url = (path: string) => new URL(path, base).toString();
  const staticPaths = ["/", "/cursos", "/empresas", "/servicos", "/lifecast", "/sobre", "/contato", "/privacidade"];
  const courses = await listCourses();
  return [
    ...staticPaths.map((path) => ({ url: url(path) })),
    ...courses.map((c) => ({ url: url(`/cursos/${c.slug}`) })),
  ];
}

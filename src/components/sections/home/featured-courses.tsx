import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { CourseCard } from "@/features/catalog/course-card";
import { listFeaturedCourses } from "@/modules/catalog/repository";

export async function HomeFeaturedCourses() {
  const courses = await listFeaturedCourses(6);
  if (courses.length === 0) return null;

  return (
    <section aria-labelledby="featured-title" className="border-t border-line bg-bg-subtle py-20 md:py-28">
      <Container>
        <SectionHeader
          id="featured-title"
          eyebrow="Treinamentos"
          title="Capacitação alinhada às Normas Regulamentadoras."
          description="Conheça alguns dos treinamentos do catálogo. Cada um tem modalidade, carga horária e critérios de certificação próprios."
          action={
            <ButtonLink href="/cursos" variant="secondary" trailingIcon={<ArrowRight className="size-4" />}>
              Ver catálogo completo
            </ButtonLink>
          }
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <li key={course.slug}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

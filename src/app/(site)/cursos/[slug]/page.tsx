import { ArrowRight, Building2, MessageSquare } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { CourseCard } from "@/features/catalog/course-card";
import { formatModalities, formatWorkload } from "@/features/catalog/course-meta";
import { SITE } from "@/content/site";
import { getCategoryLabel } from "@/modules/catalog/categories";
import { getCourseBySlug, listCourses } from "@/modules/catalog/repository";
import type { Course } from "@/modules/catalog/types";

export async function generateStaticParams() {
  const courses = await listCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cursos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) return {};
  return {
    title: course.title,
    description: course.summary,
    alternates: { canonical: `/cursos/${course.slug}` },
  };
}

/** Campos que ainda não foram preenchidos — listados de forma transparente ao visitante. */
function missingFields(course: Course): string[] {
  const missing: [boolean, string][] = [
    [course.description.length === 0, "descrição completa"],
    [course.objectives.length === 0, "objetivos"],
    [course.syllabus.length === 0, "conteúdo programático"],
    [course.workloadHours === null, "carga horária"],
    [course.modalities.length === 0, "modalidade"],
    [course.audience.length === 0, "público-alvo"],
    [course.requirements.length === 0, "requisitos"],
    [course.instructor === null, "instrutor"],
    [course.certification === null, "condições de certificação"],
  ];
  return missing.filter(([isMissing]) => isMissing).map(([, label]) => label);
}

export default async function CoursePage({ params }: PageProps<"/cursos/[slug]">) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  const related = (await listCourses())
    .filter((c) => c.slug !== course.slug && c.categoryId === course.categoryId)
    .slice(0, 3);
  const missing = missingFields(course);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    provider: { "@type": "Organization", name: SITE.name },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <PageHero
        eyebrow={course.norm?.code ?? getCategoryLabel(course.categoryId)}
        title={course.title}
        description={course.summary}
        breadcrumbs={[{ label: "Cursos e NRs", href: "/cursos" }, { label: course.norm?.code ?? course.title }]}
      />

      <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-12 lg:col-span-8">
          {course.pendingValidation && (
            <Notice tone="pending" title="Informações em validação">
              Os detalhes deste treinamento estão sendo revisados pela equipe técnica da Life AMST
              {missing.length > 0 && <> — ainda serão publicados: {missing.join(", ")}</>}. Para disponibilidade,
              datas e condições, fale com a nossa equipe.
            </Notice>
          )}

          {course.norm && (
            <DetailSection title="Norma de referência">
              <p className="text-fg">
                <span className="font-mono text-brand">{course.norm.code}</span> — {course.norm.officialTitle}
              </p>
            </DetailSection>
          )}

          {course.description.length > 0 && (
            <DetailSection title="Sobre o treinamento">
              <div className="space-y-4 text-pretty text-fg-muted">
                {course.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </DetailSection>
          )}

          {course.objectives.length > 0 && (
            <DetailSection title="Objetivos">
              <BulletList items={course.objectives} />
            </DetailSection>
          )}

          {course.syllabus.length > 0 && (
            <DetailSection title="Conteúdo programático">
              <ol className="divide-y divide-line border-y border-line">
                {course.syllabus.map((module, index) => (
                  <li key={module.title} className="grid gap-2 py-5 sm:grid-cols-[3rem_1fr]">
                    <span className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <p className="font-medium">{module.title}</p>
                      {module.topics.length > 0 && (
                        <ul className="mt-2 space-y-1 text-sm text-fg-muted">
                          {module.topics.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </DetailSection>
          )}

          {course.audience.length > 0 && (
            <DetailSection title="Público-alvo">
              <BulletList items={course.audience} />
            </DetailSection>
          )}

          {course.requirements.length > 0 && (
            <DetailSection title="Requisitos">
              <BulletList items={course.requirements} />
            </DetailSection>
          )}

          {course.instructor && (
            <DetailSection title="Instrutor">
              <p className="font-medium">{course.instructor.name}</p>
              <p className="mt-1 text-sm text-fg-muted">{course.instructor.credentials}</p>
            </DetailSection>
          )}

          {course.certification && (
            <DetailSection title="Certificação">
              <BulletList items={course.certification.conditions} />
            </DetailSection>
          )}
        </div>

        <aside aria-label="Resumo do treinamento" className="lg:col-span-4">
          <div className="space-y-6 rounded-lg border border-line bg-surface p-6 lg:sticky lg:top-28">
            <dl className="divide-y divide-line text-sm">
              <Fact label="Categoria">{getCategoryLabel(course.categoryId)}</Fact>
              <Fact label="Carga horária" muted={course.workloadHours === null}>
                {formatWorkload(course.workloadHours)}
              </Fact>
              <Fact label="Modalidade" muted={course.modalities.length === 0}>
                {formatModalities(course)}
              </Fact>
              <Fact label="Investimento" muted={!course.commercial?.priceLabel}>
                {course.commercial?.priceLabel ?? "Sob consulta"}
              </Fact>
            </dl>
            {course.commercial?.notes && <p className="text-xs text-fg-subtle">{course.commercial.notes}</p>}
            <div className="flex flex-col gap-2.5">
              <ButtonLink href="/contato" trailingIcon={<MessageSquare className="size-4" />}>
                Tenho interesse
              </ButtonLink>
              <ButtonLink href="/empresas#proposta" variant="secondary" trailingIcon={<Building2 className="size-4" />}>
                Treinar minha equipe
              </ButtonLink>
            </div>
            <p className="text-xs text-pretty text-fg-subtle">
              Inscrições online estarão disponíveis com a abertura da plataforma de alunos.
            </p>
          </div>
        </aside>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="border-t border-line bg-bg-subtle py-16 md:py-20">
          <Container>
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="text-2xl font-semibold">
                Outros treinamentos
              </h2>
              <ButtonLink href="/cursos" variant="ghost" trailingIcon={<ArrowRight className="size-4" />}>
                Catálogo
              </ButtonLink>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}

function DetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 text-xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-fg-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-brand" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Fact({ label, children, muted }: { label: string; children: ReactNode; muted?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <dt className="text-fg-subtle">{label}</dt>
      <dd className={muted ? "text-right text-fg-subtle" : "text-right font-medium text-fg"}>{children}</dd>
    </div>
  );
}

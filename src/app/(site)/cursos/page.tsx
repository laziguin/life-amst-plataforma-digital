import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Container } from "@/components/ui/container";
import { CatalogBrowser } from "@/features/catalog/catalog-browser";
import { CourseGrid } from "@/features/catalog/course-card";
import { CATEGORIES } from "@/modules/catalog/categories";
import { listCourses } from "@/modules/catalog/repository";

export const metadata: Metadata = {
  title: "Cursos e NRs",
  description: "Catálogo de treinamentos em Segurança e Saúde do Trabalho e Normas Regulamentadoras da Life AMST.",
  alternates: { canonical: "/cursos" },
};

export default async function CoursesPage() {
  const courses = await listCourses();

  return (
    <>
      <PageHero
        eyebrow="Catálogo"
        title="Cursos e Normas Regulamentadoras"
        description="Encontre o treinamento certo por nome, norma, categoria ou modalidade. Não é preciso cadastro para consultar o catálogo."
        breadcrumbs={[{ label: "Cursos e NRs" }]}
      />
      <Container className="py-12 md:py-16">
        {/* Os filtros leem a URL no navegador; enquanto carregam, a lista completa já é exibida (e indexável). */}
        <Suspense fallback={<CourseGrid courses={courses} />}>
          <CatalogBrowser courses={courses} categories={CATEGORIES} />
        </Suspense>
      </Container>
      <CtaBand
        title="Precisa treinar uma equipe inteira?"
        description="Monte uma solução para a sua empresa com os treinamentos que a operação exige."
        primary={{ href: "/empresas#proposta", label: "Solicitar proposta" }}
        secondary={{ href: "/contato", label: "Tirar dúvidas" }}
      />
    </>
  );
}

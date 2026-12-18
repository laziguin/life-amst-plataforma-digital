import { ArrowRight, ClipboardCheck } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeader } from "@/components/ui/section-header";
import { SERVICES, SERVICE_AREAS } from "@/content/services";

export const metadata: Metadata = {
  title: "Serviços de SST",
  description: "Serviços de Segurança e Saúde do Trabalho da Life AMST para empresas.",
  alternates: { canonical: "/servicos" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Serviços de SST"
        title="Segurança e Saúde do Trabalho, do diagnóstico à prática."
        description="Além da capacitação, a Life AMST atua junto às empresas em Segurança do Trabalho, Saúde Ocupacional e Medicina do Trabalho."
        breadcrumbs={[{ label: "Serviços de SST" }]}
      />

      {SERVICE_AREAS.map((area, index) => {
        const services = SERVICES.filter((s) => s.areaId === area.id);
        return (
          <section
            key={area.id}
            aria-labelledby={`area-${area.id}`}
            className={index % 2 === 1 ? "border-y border-line bg-bg-subtle py-16 md:py-20" : "py-16 md:py-20"}
          >
            <Container className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-fg-subtle">{String(index + 1).padStart(2, "0")}</span>
                <h2 id={`area-${area.id}`} className="mt-3 text-2xl font-semibold text-balance md:text-3xl">
                  {area.title}
                </h2>
                <p className="mt-3 text-pretty text-fg-muted">{area.description}</p>
              </div>
              <div className="lg:col-span-8">
                {services.length > 0 ? (
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {services.map((service) => (
                      <li key={service.slug} className="rounded-lg border border-line bg-surface p-6">
                        <h3 className="font-semibold">{service.title}</h3>
                        <p className="mt-2 text-sm text-pretty text-fg-muted">{service.summary}</p>
                        {service.deliverables.length > 0 && (
                          <ul className="mt-4 space-y-1.5 text-sm text-fg-muted">
                            {service.deliverables.map((d) => (
                              <li key={d} className="flex gap-2.5">
                                <span aria-hidden className="mt-2 h-px w-2.5 shrink-0 bg-brand" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState
                    icon={ClipboardCheck}
                    title="Portfólio de serviços em detalhamento"
                    description="A relação completa de serviços desta área será publicada em breve. Fale com a equipe para entender como a Life AMST pode apoiar sua empresa."
                    action={
                      <ButtonLink href="/contato" variant="secondary" trailingIcon={<ArrowRight className="size-4" />}>
                        Falar com a equipe
                      </ButtonLink>
                    }
                  />
                )}
              </div>
            </Container>
          </section>
        );
      })}

      <section className="border-t border-line py-16 md:py-20">
        <Container>
          <SectionHeader
            eyebrow="Treinamentos"
            title="Serviço e capacitação caminham juntos."
            description="Quando a necessidade envolve formar pessoas, o catálogo de treinamentos complementa os serviços."
            action={
              <ButtonLink href="/cursos" variant="secondary" trailingIcon={<ArrowRight className="size-4" />}>
                Ver cursos e NRs
              </ButtonLink>
            }
          />
        </Container>
      </section>

      <CtaBand
        title="Sua empresa precisa de apoio em SST?"
        description="Conte o cenário e a equipe da Life AMST retorna com os próximos passos."
        primary={{ href: "/contato", label: "Fale com a Life AMST" }}
        secondary={{ href: "/empresas#proposta", label: "Solicitar proposta" }}
      />
    </>
  );
}

import { Award, BookOpenCheck, LineChart, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Área do aluno",
  description: "Plataforma de aprendizagem e certificação da Life AMST — em desenvolvimento.",
  robots: { index: false },
};

const FEATURES = [
  { icon: PlayCircle, title: "Aulas sob demanda", text: "Módulos, aulas gravadas e materiais complementares." },
  { icon: LineChart, title: "Progresso", text: "Acompanhamento do avanço em cada treinamento." },
  { icon: BookOpenCheck, title: "Avaliações", text: "Avaliações vinculadas aos requisitos de cada curso." },
  { icon: Award, title: "LifeCert", text: "Certificados com identificador único, QR Code e validação pública." },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Área do aluno"
        title="A plataforma de alunos da Life AMST está em construção."
        description="O acesso de alunos será liberado com a abertura das inscrições online. Enquanto isso, consulte o catálogo ou fale com a equipe."
        breadcrumbs={[{ label: "Área do aluno" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/cursos" size="lg">
            Ver cursos e NRs
          </ButtonLink>
          <ButtonLink href="/contato" size="lg" variant="secondary">
            Falar com a equipe
          </ButtonLink>
        </div>
      </PageHero>
      <section aria-labelledby="roadmap-title" className="py-16 md:py-24">
        <Container>
          <h2 id="roadmap-title" className="text-2xl font-semibold">
            O que a plataforma vai oferecer
          </h2>
          <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-line pt-5">
                <Icon aria-hidden className="size-5 text-brand" strokeWidth={1.75} />
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

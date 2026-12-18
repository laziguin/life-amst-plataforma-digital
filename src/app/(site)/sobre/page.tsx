import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { SERVICE_AREAS } from "@/content/services";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a Life AMST: Segurança e Saúde do Trabalho, Medicina do Trabalho e educação profissional.",
  alternates: { canonical: "/sobre" },
};

const PILLARS = [
  { title: "Educação profissional", text: "Treinamentos e Normas Regulamentadoras, presenciais e online, conforme cada exigência." },
  { title: "Serviços de SST", text: "Atuação junto às empresas em Segurança do Trabalho, Saúde Ocupacional e Medicina do Trabalho." },
  { title: "Conteúdo", text: "O LifeCast amplia o diálogo sobre prevenção e saúde no trabalho." },
  { title: "Plataforma", text: "Ambiente de aprendizagem e certificação próprio (LifeCert), em desenvolvimento." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre a Life AMST"
        title="Educação e serviços em Segurança e Saúde do Trabalho."
        description="A Life AMST atua em Segurança e Saúde do Trabalho, Medicina do Trabalho e áreas relacionadas, apresentando-se a profissionais e empresas como parceira na construção de ambientes de trabalho mais seguros."
        breadcrumbs={[{ label: "Sobre" }]}
      />

      <section aria-labelledby="what-title" className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="what-title" className="text-2xl font-semibold text-balance">
              O que fazemos
            </h2>
          </div>
          <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {PILLARS.map((p) => (
              <li key={p.title} className="border-t border-line pt-5">
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-pretty text-fg-muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="areas-title" className="border-t border-line bg-bg-subtle py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="areas-title" className="text-2xl font-semibold text-balance">
              Áreas de atuação
            </h2>
          </div>
          <dl className="divide-y divide-line border-y border-line lg:col-span-8">
            {SERVICE_AREAS.map((a) => (
              <div key={a.id} className="grid gap-1 py-5 sm:grid-cols-[16rem_1fr] sm:gap-6">
                <dt className="font-medium">{a.title}</dt>
                <dd className="text-pretty text-fg-muted">{a.description}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/*
        Conteúdo institucional pendente: história, missão/propósito, equipe técnica e responsáveis.
        Ver docs/PENDENCIAS.md — substituir este aviso pelas seções reais quando o conteúdo for fornecido.
      */}
      <section aria-labelledby="story-title" className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="story-title" className="text-2xl font-semibold text-balance">
              História, propósito e equipe
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Notice tone="pending" title="Conteúdo institucional em preparação">
              A história da Life AMST, seu propósito e a apresentação da equipe técnica serão publicados em breve.
            </Notice>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

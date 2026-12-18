import { ClipboardList, FileSignature, MessagesSquare, Route as RouteIcon, ShieldCheck, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeader } from "@/components/ui/section-header";
import { ProposalForm } from "@/features/leads/proposal-form";
import { MODALITIES, MODALITY_LABEL, type Modality } from "@/modules/catalog/types";

export const metadata: Metadata = {
  title: "Treinamentos para empresas",
  description: "Soluções de treinamento em Segurança e Saúde do Trabalho para equipes. Solicite uma proposta à Life AMST.",
  alternates: { canonical: "/empresas" },
};

const BENEFITS = [
  {
    icon: Target,
    title: "Foco na sua operação",
    text: "Treinamentos escolhidos a partir das funções, atividades e riscos da sua equipe — não de um pacote genérico.",
  },
  {
    icon: ShieldCheck,
    title: "Apoio ao cumprimento das NRs",
    text: "Capacitação alinhada às Normas Regulamentadoras aplicáveis às atividades da empresa.",
  },
  {
    icon: Users,
    title: "Turmas para a sua equipe",
    text: "Planejamento de turmas e cronograma de acordo com a rotina e a disponibilidade da operação.",
  },
] as const;

const MODALITY_TEXT: Record<Modality, string> = {
  presencial: "Aulas e atividades práticas em ambiente presencial, indispensáveis para diversos treinamentos.",
  "online-ao-vivo": "Aulas síncronas com instrutor, quando a norma e o conteúdo permitem.",
  ead: "Conteúdo gravado sob demanda, para os treinamentos em que essa modalidade é admitida.",
  semipresencial: "Teoria a distância e prática presencial, combinando flexibilidade e exigência técnica.",
};

const STEPS = [
  { icon: MessagesSquare, title: "Solicitação", text: "Você conta a necessidade da empresa pelo formulário abaixo." },
  { icon: ClipboardList, title: "Diagnóstico", text: "Entendemos funções, normas envolvidas, número de pessoas e prazos." },
  { icon: FileSignature, title: "Proposta", text: "Apresentamos treinamentos, modalidades, cronograma e investimento." },
  { icon: RouteIcon, title: "Execução", text: "Realizamos os treinamentos conforme o planejamento aprovado." },
] as const;

export default function CorporatePage() {
  return (
    <>
      <PageHero
        eyebrow="Para empresas"
        title="Treinamentos em SST para equipes que não podem parar."
        description="A Life AMST planeja a capacitação da sua equipe a partir das exigências da operação e das normas que se aplicam a ela."
        breadcrumbs={[{ label: "Para empresas" }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="#proposta" size="lg">
            Solicitar proposta
          </ButtonLink>
          <ButtonLink href="/cursos" size="lg" variant="secondary">
            Ver catálogo
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="benefits-title" className="py-20 md:py-24">
        <Container>
          <SectionHeader id="benefits-title" eyebrow="Benefícios" title="Capacitação pensada para a realidade da empresa." />
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-lg border border-line bg-surface p-7">
                <Icon aria-hidden className="size-5 text-brand" strokeWidth={1.75} />
                <h3 className="mt-6 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-pretty text-fg-muted">{text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="modalities-title" className="border-t border-line bg-bg-subtle py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Modalidades</Eyebrow>
            <h2 id="modalities-title" className="mt-5 text-headline font-semibold text-balance">
              A modalidade é definida pela norma, não pela conveniência.
            </h2>
            <p className="mt-5 text-pretty text-fg-muted">
              Nem todo treinamento de SST pode ser realizado integralmente a distância. Para cada treinamento, a
              modalidade respeita as exigências legais e a carga prática necessária.
            </p>
          </div>
          <dl className="divide-y divide-line border-y border-line lg:col-span-7">
            {MODALITIES.map((m) => (
              <div key={m} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-medium">{MODALITY_LABEL[m]}</dt>
                <dd className="text-pretty text-fg-muted">{MODALITY_TEXT[m]}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="process-title" className="py-20 md:py-24">
        <Container>
          <SectionHeader id="process-title" eyebrow="Processo" title="Como funciona a contratação." />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="bg-bg p-7">
                <div className="flex items-center justify-between">
                  <Icon aria-hidden className="size-5 text-brand" strokeWidth={1.75} />
                  <span className="font-mono text-xs text-fg-subtle">Etapa {index + 1}</span>
                </div>
                <h3 className="mt-6 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-pretty text-fg-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="proposta" aria-labelledby="proposal-title" className="scroll-mt-20 border-t border-line bg-bg-subtle py-20 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Proposta</Eyebrow>
            <h2 id="proposal-title" className="mt-5 text-headline font-semibold text-balance">
              Solicite uma proposta.
            </h2>
            <p className="mt-5 text-pretty text-fg-muted">
              Quanto mais detalhes sobre a necessidade, mais precisa será a proposta. Usamos seus dados apenas para
              responder a esta solicitação.
            </p>
          </div>
          <div className="rounded-lg border border-line bg-bg p-6 sm:p-8 lg:col-span-8">
            <ProposalForm />
          </div>
        </Container>
      </section>
    </>
  );
}

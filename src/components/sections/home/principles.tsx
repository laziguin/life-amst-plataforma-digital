import { BadgeCheck, Building2, Layers, Radio } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";

/*
 * Diferenciais descritos a partir do modelo de atuação definido pela Life AMST.
 * Sem números, selos ou certificações não comprovados.
 */
const PRINCIPLES = [
  {
    icon: Layers,
    title: "Modalidade certa para cada treinamento",
    text: "Cada treinamento tem sua modalidade definida individualmente. O que exige prática presencial é oferecido presencialmente.",
  },
  {
    icon: Building2,
    title: "Profissionais e empresas",
    text: "Capacitação individual para quem busca qualificação e soluções estruturadas para equipes.",
  },
  {
    icon: BadgeCheck,
    title: "Certificação verificável",
    text: "O LifeCert, sistema próprio de certificação em desenvolvimento, permitirá validar cada certificado publicamente.",
    tag: "Em desenvolvimento",
  },
  {
    icon: Radio,
    title: "Conhecimento contínuo",
    text: "O LifeCast mantém o diálogo sobre SST além da sala de aula.",
  },
];

export function HomePrinciples() {
  return (
    <section aria-labelledby="principles-title" className="py-20 md:py-28">
      <Container>
        <SectionHeader id="principles-title" eyebrow="Diferenciais" title="Como a Life AMST trabalha." />
        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map(({ icon: Icon, title, text, tag }) => (
            <li key={title} className="border-t border-line pt-6">
              <Icon aria-hidden className="size-5 text-brand" strokeWidth={1.75} />
              <h3 className="mt-5 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-pretty text-fg-muted">{text}</p>
              {tag && (
                <span className="mt-4 inline-block font-mono text-[0.6875rem] tracking-wider text-fg-subtle uppercase">
                  {tag}
                </span>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

const POINTS = [
  "Treinamentos planejados a partir das funções e riscos de cada equipe",
  "Modalidade definida conforme as exigências de cada norma",
  "Um único ponto de contato para treinamentos e serviços de SST",
];

export function HomeCorporate() {
  return (
    <section aria-labelledby="corporate-title" className="py-20 md:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-lg border border-line bg-surface">
          <div aria-hidden className="absolute inset-y-0 right-0 hidden w-1/2 bg-grid opacity-40 [mask-image:linear-gradient(to_left,black,transparent)] lg:block" />
          <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-2 lg:p-16">
            <div>
              <Eyebrow>Para empresas</Eyebrow>
              <h2 id="corporate-title" className="mt-5 text-headline font-semibold text-balance">
                Capacite sua equipe com quem entende de SST.
              </h2>
              <p className="mt-5 max-w-lg text-lg text-pretty text-fg-muted">
                Soluções de treinamento para empresas que precisam cumprir as normas e, mais do que isso, formar
                profissionais preparados.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/empresas#proposta" size="lg" trailingIcon={<ArrowRight className="size-4" />}>
                  Solicitar proposta
                </ButtonLink>
                <ButtonLink href="/empresas" size="lg" variant="ghost">
                  Como funciona
                </ButtonLink>
              </div>
            </div>
            <ul className="space-y-5 self-center">
              {POINTS.map((point) => (
                <li key={point} className="flex gap-4">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-sm bg-brand/12 text-brand">
                    <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-pretty text-fg">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

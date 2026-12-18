import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

/** Chamada final reutilizável nas páginas públicas. */
export function CtaBand({
  title = "Vamos conversar sobre a capacitação da sua equipe?",
  description = "Conte o que você precisa e a equipe da Life AMST indica o melhor caminho.",
  primary = { href: "/contato", label: "Fale com a Life AMST" },
  secondary = { href: "/cursos", label: "Ver treinamentos" },
}: {
  title?: ReactNode;
  description?: ReactNode;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string } | null;
}) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden border-t border-line">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <Container className="relative flex flex-col items-start gap-8 py-20 md:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="cta-title" className="text-headline font-semibold text-balance">
            {title}
          </h2>
          <p className="mt-4 text-lg text-pretty text-fg-muted">{description}</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={primary.href} size="lg" trailingIcon={<ArrowRight className="size-4" />}>
            {primary.label}
          </ButtonLink>
          {secondary && (
            <ButtonLink href={secondary.href} size="lg" variant="secondary">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </Container>
    </section>
  );
}

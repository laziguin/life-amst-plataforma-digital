import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

const PILLARS = [
  { href: "/cursos", title: "Cursos e NRs", text: "Catálogo de treinamentos e Normas Regulamentadoras" },
  { href: "/empresas", title: "Para empresas", text: "Capacitação de equipes conforme a necessidade de cada operação" },
  { href: "/servicos", title: "Serviços de SST", text: "Segurança e Saúde do Trabalho" },
  { href: "/lifecast", title: "LifeCast", text: "Podcast e conteúdo sobre prevenção e saúde no trabalho" },
] as const;

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative -mt-16 overflow-hidden border-b border-line pt-16 lg:-mt-[4.5rem] lg:pt-[4.5rem]">
      <div aria-hidden className="bg-grid mask-fade-b absolute inset-0 opacity-50" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[28rem] w-[56rem] -translate-x-1/2 rounded-full bg-brand/[0.07] blur-3xl"
      />
      <Container className="relative grid gap-14 pt-16 pb-16 md:pt-24 lg:grid-cols-12 lg:gap-10 lg:pt-28 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.16em] text-fg-muted uppercase motion-safe:animate-rise">
            Segurança e Saúde do Trabalho
          </p>
          <h1
            id="hero-title"
            className="mt-6 text-display font-semibold text-balance motion-safe:animate-rise [animation-delay:60ms]"
          >
            Trabalho seguro começa com <span className="text-brand">gente preparada</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-pretty text-fg-muted motion-safe:animate-rise [animation-delay:120ms] md:text-xl">
            A Life AMST reúne treinamentos, serviços e conteúdo em Segurança e Saúde do Trabalho para profissionais e
            empresas que levam a prevenção a sério.
          </p>
          <div className="mt-9 flex flex-col gap-3 motion-safe:animate-rise [animation-delay:180ms] sm:flex-row">
            <ButtonLink href="/cursos" size="lg" trailingIcon={<ArrowRight className="size-4" />}>
              Explorar treinamentos
            </ButtonLink>
            <ButtonLink href="/empresas" size="lg" variant="secondary">
              Soluções para empresas
            </ButtonLink>
          </div>
        </div>

        <nav
          aria-label="Áreas da Life AMST"
          className="self-end motion-safe:animate-rise [animation-delay:240ms] lg:col-span-5 lg:pl-6"
        >
          <ol className="divide-y divide-line border-y border-line">
            {PILLARS.map((pillar, index) => (
              <li key={pillar.href}>
                <Link
                  href={pillar.href}
                  className="group grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 py-4 transition-colors"
                >
                  <span className="font-mono text-xs text-fg-subtle transition-colors group-hover:text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-medium text-fg">{pillar.title}</span>
                    <span className="mt-0.5 block text-sm text-fg-muted">{pillar.text}</span>
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 self-center text-fg-subtle transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}

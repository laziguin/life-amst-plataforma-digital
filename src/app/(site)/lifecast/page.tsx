import { Headphones, Mic2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { LIFECAST } from "@/content/lifecast";
import { EpisodeCard } from "@/features/lifecast/episode-card";
import { Waveform } from "@/features/lifecast/waveform";

export const metadata: Metadata = {
  title: "LifeCast",
  description: "LifeCast, o podcast da Life AMST: conversas sobre Segurança e Saúde do Trabalho.",
  alternates: { canonical: "/lifecast" },
};

export default function LifeCastPage() {
  const { episodes, seasons, guests, platforms } = LIFECAST;
  const seasonNumbers = [...new Set(episodes.map((e) => e.seasonNumber))].sort((a, b) => b - a);

  return (
    <>
      {/* Abertura própria do LifeCast: mesma base visual, assinatura editorial distinta */}
      <section aria-labelledby="lifecast-hero" className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 text-brand/[0.12] md:h-56">
          <Waveform className="justify-center" />
        </div>
        <Container className="relative pt-10 pb-28 md:pt-14 md:pb-40">
          <nav aria-label="Trilha de navegação" className="mb-12 font-mono text-xs text-fg-subtle">
            <Link href="/" className="hover:text-fg">
              Início
            </Link>{" "}
            <span aria-hidden>/</span> <span aria-current="page" className="text-fg-muted">LifeCast</span>
          </nav>
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-brand uppercase motion-safe:animate-rise">
            <Mic2 aria-hidden className="size-4" /> Podcast · Life AMST
          </div>
          <h1 id="lifecast-hero" className="mt-6 text-[clamp(3.5rem,2rem+8vw,8rem)] leading-[0.9] font-semibold tracking-[-0.05em] motion-safe:animate-rise [animation-delay:60ms]">
            Life<span className="text-brand">Cast</span>
          </h1>
          <p className="mt-6 max-w-xl text-xl text-pretty text-fg-muted motion-safe:animate-rise [animation-delay:120ms]">
            {LIFECAST.tagline}
          </p>
        </Container>
      </section>

      <section aria-labelledby="about-show" className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-show" className="text-2xl font-semibold">
              Sobre o programa
            </h2>
            <div className="mt-5 space-y-4 text-lg text-pretty text-fg-muted">
              {LIFECAST.description.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-surface p-6">
              <h2 className="flex items-center gap-2 font-semibold">
                <Headphones aria-hidden className="size-4 text-brand" /> Onde ouvir
              </h2>
              {platforms.length > 0 ? (
                <ul className="mt-4 divide-y divide-line">
                  {platforms.map((p) => (
                    <li key={p.url}>
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-3 text-fg-muted transition-colors hover:text-fg"
                      >
                        {p.label} <span aria-hidden>↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-fg-muted">
                  Os links para as plataformas de áudio e vídeo serão publicados no lançamento do programa.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="episodes-title" className="border-t border-line bg-bg-subtle py-16 md:py-24">
        <Container>
          <h2 id="episodes-title" className="text-2xl font-semibold">
            Episódios
          </h2>
          {episodes.length === 0 ? (
            <EmptyState
              className="mt-8"
              icon={Mic2}
              title="Primeiros episódios em produção"
              description="Assim que forem publicados, os episódios aparecerão aqui organizados por temporada, com vídeo, áudio e convidados."
            />
          ) : (
            <div className="mt-10 space-y-14">
              {seasonNumbers.map((number) => {
                const season = seasons.find((s) => s.number === number);
                const items = episodes
                  .filter((e) => e.seasonNumber === number)
                  .sort((a, b) => b.number - a.number);
                return (
                  <section key={number} aria-labelledby={`season-${number}`}>
                    <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-line pb-4">
                      <h3 id={`season-${number}`} className="font-mono text-sm text-brand">
                        Temporada {number}
                      </h3>
                      {season?.title && <p className="font-medium">{season.title}</p>}
                      {season?.description && <p className="w-full text-sm text-fg-muted">{season.description}</p>}
                    </div>
                    <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                      {items.map((episode) => (
                        <li key={episode.slug}>
                          <EpisodeCard episode={episode} guests={guests} />
                        </li>
                      ))}
                    </ul>
                  </section>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      {guests.length > 0 && (
        <section aria-labelledby="guests-title" className="border-t border-line py-16 md:py-24">
          <Container>
            <h2 id="guests-title" className="text-2xl font-semibold">
              Convidados
            </h2>
            <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
              {guests.map((g) => (
                <li key={g.id} className="border-t border-line pt-4">
                  <p className="font-medium">{g.name}</p>
                  {g.role && <p className="mt-1 text-sm text-fg-muted">{g.role}</p>}
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}

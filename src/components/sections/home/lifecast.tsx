import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { LIFECAST } from "@/content/lifecast";
import { Waveform } from "@/features/lifecast/waveform";

export function HomeLifeCast() {
  const latest = [...LIFECAST.episodes].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))[0];

  return (
    <section aria-labelledby="lifecast-title" className="border-y border-line bg-bg-subtle">
      <Container className="grid grid-cols-1 items-center gap-10 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-[0.16em] text-brand uppercase">LifeCast</p>
          <h2 id="lifecast-title" className="mt-4 text-headline font-semibold text-balance">
            {LIFECAST.tagline}
          </h2>
          <p className="mt-4 text-pretty text-fg-muted">{LIFECAST.description[1] ?? LIFECAST.description[0]}</p>
          <Link
            href="/lifecast"
            className="group mt-7 inline-flex items-center gap-2 font-medium text-brand transition-colors hover:text-brand-soft"
          >
            {latest ? "Ouvir o episódio mais recente" : "Conhecer o LifeCast"}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <div className="rounded-lg border border-line bg-surface p-6 md:p-8">
            <div className="flex items-center justify-between gap-4 font-mono text-xs text-fg-subtle">
              <span>{latest ? `T${latest.seasonNumber} · EP${String(latest.number).padStart(2, "0")}` : "Em produção"}</span>
              <span className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-brand motion-safe:animate-pulse" aria-hidden />
                {latest ? "Novo episódio" : "Primeiros episódios em breve"}
              </span>
            </div>
            <div className="mt-6 h-20 text-brand/70 md:h-24">
              <Waveform animated />
            </div>
            <p className="mt-6 text-lg font-medium text-balance">
              {latest?.title ?? "Prevenção, normas e saúde ocupacional, em conversas com quem vive a SST na prática."}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

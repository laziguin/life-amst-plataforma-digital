import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function HomeAbout() {
  return (
    <section aria-labelledby="about-title" className="py-20 md:py-28">
      <Container className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>A Life AMST</Eyebrow>
        </div>
        <div className="lg:col-span-8">
          <h2 id="about-title" className="text-2xl leading-snug font-medium text-balance md:text-[2rem] md:leading-tight">
            Atuamos em Segurança e Saúde do Trabalho e Medicina do Trabalho, unindo{" "}
            <span className="text-fg-muted">educação profissional, serviços técnicos e conteúdo</span> para que
            prevenção deixe de ser obrigação e passe a ser prática.
          </h2>
          <Link
            href="/sobre"
            className="group mt-8 inline-flex items-center gap-2 font-medium text-brand transition-colors hover:text-brand-soft"
          >
            Conheça a Life AMST
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

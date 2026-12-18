import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="flex flex-1 items-center">
        <Container className="py-24">
          <p className="font-mono text-sm text-brand">Erro 404</p>
          <h1 className="mt-4 text-headline font-semibold">Página não encontrada</h1>
          <p className="mt-4 max-w-lg text-fg-muted">
            O endereço pode ter mudado ou o conteúdo ainda não foi publicado.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="secondary">
              <ArrowLeft className="size-4" aria-hidden /> Voltar ao início
            </ButtonLink>
            <ButtonLink href="/cursos">Ver cursos e NRs</ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}

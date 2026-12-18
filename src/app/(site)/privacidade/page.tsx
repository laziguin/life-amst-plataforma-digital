import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/ui/container";
import { Notice } from "@/components/ui/notice";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacidade e LGPD",
  description: "Como a Life AMST trata os dados pessoais enviados por este site.",
  alternates: { canonical: "/privacidade" },
};

/*
 * Descreve o tratamento efetivamente realizado pelo site nesta etapa (formulários).
 * Itens dependentes da empresa (controlador, encarregado, prazo de retenção) aparecem como pendentes.
 * O texto final deve ser revisado pela assessoria jurídica da Life AMST antes da publicação.
 */
export default function PrivacyPage() {
  const dpo = SITE.dataProtectionOfficer;
  return (
    <>
      <PageHero
        eyebrow="Privacidade"
        title="Privacidade e proteção de dados"
        description="Transparência sobre quais dados este site coleta, para quê e como você pode exercer seus direitos previstos na Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
        breadcrumbs={[{ label: "Privacidade e LGPD" }]}
      />
      <Container className="max-w-3xl py-14 md:py-20">
        <Notice tone="pending" title="Documento em revisão" className="mb-12">
          Esta política descreve o funcionamento atual do site e será complementada após revisão jurídica, com a
          identificação completa do controlador e do encarregado.
        </Notice>
        <div className="space-y-10 text-pretty text-fg-muted [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-fg">
          <Block title="Quem trata os dados">
            <p>
              {SITE.legalName ?? SITE.name}
              {SITE.cnpj && <>, inscrita no CNPJ {SITE.cnpj}</>}, na condição de controladora dos dados enviados por este
              site.
            </p>
          </Block>
          <Block title="Quais dados coletamos">
            <p>
              Apenas os dados que você informa nos formulários de contato e de solicitação de proposta: nome, e-mail,
              telefone, empresa, cargo, cidade, informações sobre a necessidade e a mensagem enviada. Não solicitamos
              documentos de identificação nem dados sensíveis, e não armazenamos dados de cartão de pagamento.
            </p>
          </Block>
          <Block title="Para que usamos">
            <p>
              Exclusivamente para responder à sua solicitação e dar andamento ao atendimento solicitado. O tratamento se
              baseia no seu consentimento, registrado no momento do envio, e nos procedimentos preliminares relacionados a
              um eventual contrato a seu pedido.
            </p>
          </Block>
          <Block title="Como protegemos">
            <p>
              Os dados são transmitidos por conexão segura, validados no servidor e armazenados em banco de dados com
              acesso restrito à equipe responsável pelo atendimento.
            </p>
          </Block>
          <Block title="Por quanto tempo">
            <p>Os dados são mantidos pelo período necessário ao atendimento e às obrigações legais aplicáveis.</p>
          </Block>
          <Block title="Seus direitos">
            <p>
              Você pode solicitar confirmação do tratamento, acesso, correção, anonimização, portabilidade ou eliminação
              dos seus dados, bem como revogar o consentimento, conforme o art. 18 da LGPD.
              {dpo ? (
                <>
                  {" "}
                  Contato do encarregado: {dpo.name} —{" "}
                  <a href={`mailto:${dpo.email}`} className="text-fg underline underline-offset-4">
                    {dpo.email}
                  </a>
                  .
                </>
              ) : (
                <> O canal do encarregado pelo tratamento de dados será publicado nesta página.</>
              )}
            </p>
          </Block>
        </div>
      </Container>
    </>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

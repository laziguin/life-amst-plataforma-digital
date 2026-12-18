# Pendências de informação — Life AMST

Itens que **dependem da Life AMST** e não foram inventados. Onde aparecem no site, a interface omite o dado ou exibe um aviso de pendência.

## Essenciais para publicar

| # | Informação | Onde preencher | Efeito atual no site |
|---|---|---|---|
| 1 | **Logotipo oficial** (SVG) e eventuais cores institucionais | `src/components/layout/logo.tsx`, `src/app/icon.svg`, `globals.css` | Marca tipográfica provisória |
| 2 | **Razão social e CNPJ** | `src/content/site.ts` | Rodapé e política mostram apenas "Life AMST" |
| 3 | **Canais de contato**: e-mail, telefone, WhatsApp, endereço, horário | `src/content/site.ts` | Contato exibe "canais em publicação" |
| 4 | **Lista oficial de treinamentos** oferecidos | `src/content/courses.ts` | Catálogo-base com 11 NRs marcadas como "em validação" |
| 5 | Por treinamento: **carga horária, modalidade(s), objetivos, conteúdo programático, público-alvo, requisitos, instrutor, preço, regras de certificação** | `src/content/courses.ts` | "A confirmar" / "Sob consulta" + aviso na página |
| 6 | **Encarregado de dados (DPO)** e **prazo de retenção** dos dados dos formulários | `src/content/site.ts`, `/privacidade` | Política marcada "em revisão" |
| 7 | **Revisão jurídica** da Política de Privacidade | `src/app/(site)/privacidade/page.tsx` | Aviso "documento em revisão" |
| 8 | **Projeto Supabase** (URL + service role key) | `.env.local` / variáveis do servidor | Formulários validam, mas informam que o envio online não está habilitado |

## Conteúdo institucional

- História, propósito/missão e posicionamento (página **Sobre**).
- Equipe técnica e responsáveis (nomes, registros profissionais) — somente se a empresa desejar publicar.
- Lista de **serviços de SST** por área e eventuais habilitações/credenciamentos (`src/content/services.ts`).
- Confirmação das **formas de atendimento a empresas** (ex.: in company, turmas fechadas) e do **processo de contratação** descrito em `/empresas`.
- Redes sociais oficiais.

## LifeCast

- Temporadas, episódios (título, descrição, data, duração, vídeo do YouTube e/ou áudio), convidados e links das plataformas (`src/content/lifecast.ts`).

## Decisões futuras (não bloqueiam a etapa 1)

- Gateway de pagamento (ainda não contratado).
- Domínio definitivo (`NEXT_PUBLIC_SITE_URL`) e servidor/provedor de hospedagem (ver `docs/DEPLOY.md`).
- Ferramenta de e-mail transacional para notificar a equipe sobre novas solicitações.

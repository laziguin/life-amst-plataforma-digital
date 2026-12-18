# Arquitetura — Plataforma Life AMST

## Stack

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | **Next.js 16** (App Router, Cache Components, Turbopack) | SSR/SSG, Server Actions, PPR, SEO |
| Linguagem | **TypeScript** estrito | Contratos explícitos entre camadas |
| Estilo | **Tailwind CSS v4** com tokens em `@theme` | Design system em um só lugar, sem CSS morto |
| Validação | **Zod 4** | Mesmo esquema no cliente (feedback) e no servidor (autoridade) |
| Ícones | **lucide-react** | Conjunto consistente, tree-shakeable |
| Dados/Auth | **Supabase** (PostgreSQL, Auth, Storage) | Postgres relacional + RLS |
| Hospedagem | **Própria**: container Docker (Next.js `standalone`) atrás de proxy reverso | Controle da infraestrutura; nenhuma dependência de plataforma proprietária |

Nenhuma biblioteca de componentes de terceiros: a UI é própria (`src/components/ui`).

## Estrutura

```
src/
  app/                    Rotas (App Router)
    (site)/               Área pública: layout com header/footer
    layout.tsx            Raiz: fontes, metadados, skip link
    sitemap.ts robots.ts  SEO
  components/
    ui/                   Primitivos do design system (Button, Field, Badge, Notice…)
    layout/               Header, footer, logo, PageHero
    sections/             Seções compostas de página (home, CTA)
  features/               Funcionalidades com UI + comportamento
    catalog/              Cards, busca e filtros do catálogo
    leads/                Formulários: esquema, Server Actions, persistência
    lifecast/             Componentes do podcast
  modules/                Domínio (tipos, regras, acesso a dados) — sem UI
    catalog/              Tipos, categorias, busca, repositório
    lifecast/ services/   Tipos de domínio
    commerce/             Contrato de pagamento (porta, sem implementação)
  content/                Conteúdo editorial versionado (substituível por banco)
  lib/                    Utilitários e clientes de infraestrutura (server-only quando aplicável)
supabase/migrations/      SQL versionado
deploy/                   Exemplos de infraestrutura (proxy reverso)
Dockerfile                Imagem de produção
docs/                     Arquitetura e pendências
```

**Regra de dependência:** `app → features/components → modules → content/lib`. Módulos de domínio não importam UI.

## Decisões relevantes

- **Conteúdo em arquivos tipados, atrás de um repositório.** `modules/catalog/repository.ts` é o único ponto de leitura do catálogo. Ao migrar para o Supabase, só ele muda.
- **Formulários sem simulação.** Server Action valida com Zod, aplica honeypot + tempo mínimo de preenchimento e grava em `leads` via service role. Sem Supabase configurado o resultado é `unavailable` e a interface diz claramente que a mensagem **não** foi enviada.
- **Segredos apenas no servidor.** `lib/env.ts` e `lib/supabase/admin.ts` importam `server-only`; nenhuma variável secreta usa `NEXT_PUBLIC_`.
- **RLS por padrão.** `leads` tem RLS ativo e nenhuma política pública.
- **Modalidade por treinamento.** `Course.modalities` é uma lista explícita; vazio = "a definir". Nada presume EAD.
- **Cache Components.** Páginas públicas são pré-renderizadas. Filtros do catálogo leem a URL no cliente dentro de `<Suspense>` (o fallback é a lista completa, indexável).
- **404 de cursos inexistentes**: com Cache Components o Next envia status 200 + `noindex` (comportamento documentado). Se for necessário 404 real, validar o slug em `proxy.ts`.
- **Hospedagem própria.** `output: "standalone"` gera um servidor Node mínimo; a imagem roda sem root, com `HEALTHCHECK` em `/api/health`. Detalhes em `docs/DEPLOY.md`.
- **Acessibilidade**: skip link, `aria-current`, `aria-invalid`/`aria-describedby`, foco no primeiro erro, `aria-live` nos resultados, `prefers-reduced-motion` respeitado globalmente.

## Evolução prevista (não implementada)

Cada módulo entra como `modules/<nome>` (domínio + acesso a dados) + `features/<nome>` (UI) + migrations próprias.

### Identidade e autorização
- Supabase Auth. Tabela `profiles` (1:1 com `auth.users`) e `user_roles` (`student`, `instructor`, `admin`), **gravada apenas pelo servidor**. Papéis nunca vêm de `user_metadata` (controlável pelo usuário).
- Rotas `/(app)/aluno` e `/(admin)/admin` com verificação de sessão e papel em cada Server Action/Route Handler (não só no layout).

### LMS
`courses` → `course_modules` → `lessons` (vídeo, material), `enrollments` (aluno × curso/turma), `lesson_progress`, `assessments`/`assessment_attempts`. Vídeos em provedor de streaming com URLs assinadas.

### Treinamentos presenciais
`classes` (turmas: curso, datas, local, capacidade), `class_registrations`, `attendance` (presença por sessão), avaliações práticas.

### LifeCert
- `certification_policies` por curso: frequência mínima, nota mínima, avaliação prática, aprovação humana obrigatória.
- `certificates`: código único não sequencial, status (`issued`, `revoked`, `replaced`), `replaced_by`, hash do PDF.
- `certificate_events`: trilha de auditoria imutável (emissão, aprovação, cancelamento, substituição).
- Página pública `/validar/[codigo]` com QR Code. Emissão **nunca** baseada só em visualização de vídeo.

### Comércio
- `orders`, `order_items`, `payments`, `refunds`, `coupons`, `payment_events (event_id unique)`.
- Porta `PaymentGateway` (`modules/commerce/ports.ts`); adaptador por provedor.
- Confirmação **somente** via webhook autenticado (`/api/webhooks/<provedor>`), idempotente por `event_id`; matrícula criada após `paid`. Nenhum dado de cartão trafega ou é armazenado.

### LifeCast
Tabelas próprias `podcast_seasons`, `podcast_episodes`, `podcast_guests`, `episode_guests` — separadas do LMS.

### Operação e LGPD
- Log de auditoria para ações administrativas.
- Política de retenção e rotina de anonimização de `leads`.
- Rate limiting dos formulários: feito no proxy reverso (`deploy/nginx.conf.example`); com várias instâncias e sem proxy único, mover para um armazenamento compartilhado (ex.: Redis).

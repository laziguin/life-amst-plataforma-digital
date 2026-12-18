# Life AMST — Plataforma digital

Site institucional e base da plataforma de educação e serviços em Segurança e Saúde do Trabalho.

## Rodando localmente

```bash
npm install
cp .env.example .env.local   # opcional: sem Supabase, os formulários informam indisponibilidade
npm run dev
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção (inclui checagem de tipos) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript sem emitir arquivos |

## Habilitando os formulários

1. Crie um projeto no Supabase.
2. Aplique `supabase/migrations/*.sql`.
3. Defina `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (somente servidor) no `.env.local` ou nas variáveis de ambiente do servidor.

## Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Pendências de informação](docs/PENDENCIAS.md)
- [Implantação em hospedagem própria](docs/DEPLOY.md)

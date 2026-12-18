# Life AMST — Plataforma digital

Site institucional e base da plataforma de educação e serviços em Segurança e Saúde do Trabalho.

## Ver o site sem instalar nada (GitHub Codespaces)

1. No GitHub, abra este repositório e clique em **Code → Codespaces → Create codespace on main**.
2. Aguarde a preparação (na primeira vez leva alguns minutos: as dependências são instaladas automaticamente).
3. O site sobe sozinho. Quando aparecer o aviso da porta **3000**, clique em **Open in Browser**.
   Se o aviso sumir, abra a aba **Portas (Ports)** e clique no ícone de globo da porta 3000.

Para encerrar, feche a aba. Codespaces parados não consomem a cota de horas; apague os que não usar em github.com/codespaces.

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

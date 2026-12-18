# Implantação em hospedagem própria

A aplicação roda como um **container Docker** com o servidor Next.js `standalone`, atrás de um **proxy reverso** (nginx, Caddy ou o balanceador do provedor) que termina o TLS.

```
Internet ──HTTPS──▶ proxy reverso (TLS, limites, rate limit) ──HTTP──▶ container :3000 ──▶ Supabase
```

Requisitos do servidor: Docker 23+ (BuildKit) e um proxy reverso. Nenhum serviço pago é exigido pela aplicação além do Supabase.

## 1. Build da imagem

```bash
openssl rand -base64 32 > server_actions.key   # gere uma vez e guarde como segredo; não versione
```

```bash
docker build \
  --secret id=server_actions_key,src=server_actions.key \
  --build-arg NEXT_PUBLIC_SITE_URL=https://SEU-DOMINIO \
  --build-arg NEXT_DEPLOYMENT_ID=$(git rev-parse --short HEAD) \
  -t life-amst:$(git rev-parse --short HEAD) .
```

| Parâmetro | Quando | Por quê |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | build | URLs canônicas, sitemap e Open Graph são gerados nas páginas estáticas |
| `NEXT_DEPLOYMENT_ID` | build | Evita *version skew*: navegadores com a versão antiga recarregam em vez de quebrar |
| `server_actions_key` | build (secret) | Mesma chave em todas as instâncias; sem ela, várias réplicas geram erros "Failed to find Server Action". Com uma única instância é opcional |

## 2. Execução

```bash
docker run -d --name life-amst --restart unless-stopped \
  -p 127.0.0.1:3000:3000 \
  --env-file /etc/life-amst/runtime.env \
  life-amst:TAG
```

`/etc/life-amst/runtime.env` (permissão `600`, fora do repositório):

```
SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...
```

Os segredos entram **somente em tempo de execução**: não ficam na imagem. Publicar a porta só em `127.0.0.1` impede acesso direto sem passar pelo proxy.

Saúde: `GET /api/health` → `200 ok`. A imagem já declara `HEALTHCHECK` (`docker inspect -f '{{.State.Health.Status}}' life-amst`).

## 3. Proxy reverso

Exemplo completo em [`deploy/nginx.conf.example`](../deploy/nginx.conf.example). Pontos obrigatórios:

- **`proxy_buffering off`** — sem isso o streaming do App Router (Suspense) fica travado até o fim da resposta.
- Encaminhar `Host`, `X-Forwarded-For` e `X-Forwarded-Proto`.
- **Rate limit de POST** (envio de formulários) e `client_max_body_size` pequeno.
- HTTPS com HSTS.

## 4. Atualização

Construa a nova imagem com um novo `NEXT_DEPLOYMENT_ID`, suba o container novo e troque o antigo. Mantenha a mesma `server_actions_key` entre versões para não invalidar formulários abertos.

## 5. Várias instâncias (quando necessário)

Uma instância com disco persistente funciona sem configuração extra. Para escalar horizontalmente:

1. Use a mesma `server_actions_key` e o mesmo `NEXT_DEPLOYMENT_ID` em todas as réplicas da versão.
2. Configure um cache compartilhado (`cacheHandlers` / `'use cache: remote'`, ex.: Redis) — o cache padrão é por instância.
3. Leve o rate limit para um ponto único (proxy compartilhado ou Redis).

## 6. Banco de dados

Aplique `supabase/migrations/*.sql` no projeto Supabase antes do primeiro deploy (`supabase db push` ou SQL Editor). As migrations não são destrutivas.

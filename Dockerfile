# syntax=docker/dockerfile:1
# Life AMST — imagem de produção para hospedagem própria (Next.js standalone).

ARG NODE_VERSION=22-alpine

# 1) Dependências — camada reaproveitada enquanto o lockfile não muda
FROM node:${NODE_VERSION} AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2) Build
FROM node:${NODE_VERSION} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# Variáveis NEXT_PUBLIC_* e metadados das páginas estáticas são fixados no build.
ARG NEXT_PUBLIC_SITE_URL
# Identificador da versão (ex.: hash do commit): proteção contra version skew em deploys sucessivos.
ARG NEXT_DEPLOYMENT_ID
# Chave das Server Actions (base64, 32 bytes). Obrigatória com mais de uma instância.
# É uma chave de criptografia: passe-a como secret de build, nunca a versione.
RUN --mount=type=secret,id=server_actions_key,required=false \
    NEXT_TELEMETRY_DISABLED=1 \
    NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL}" \
    NEXT_DEPLOYMENT_ID="${NEXT_DEPLOYMENT_ID}" \
    NEXT_SERVER_ACTIONS_ENCRYPTION_KEY="$(cat /run/secrets/server_actions_key 2>/dev/null || true)" \
    npm run build \
 && rm -f .next/standalone/.env .next/standalone/.env.production

# 3) Execução — só o necessário, sem código-fonte nem devDependencies
FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT}/api/health" || exit 1

# Segredos (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) entram em tempo de execução: docker run --env-file ...
CMD ["node", "server.js"]

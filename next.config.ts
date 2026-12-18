import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

/*
 * GitHub Codespaces serve o site em https://<nome>-3000.app.github.dev, outro domínio que o do servidor.
 * Só nesse ambiente liberamos esse domínio para os recursos de desenvolvimento e para as Server Actions.
 * Fora do Codespaces (produção inclusive) a proteção contra CSRF segue a padrão.
 */
const codespacesOrigins = process.env.CODESPACES === "true" ? ["*.app.github.dev"] : [];

const nextConfig: NextConfig = {
  // Hospedagem própria: gera .next/standalone com server.js e só as dependências necessárias.
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  allowedDevOrigins: codespacesOrigins,
  experimental: {
    serverActions: { allowedOrigins: codespacesOrigins },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;

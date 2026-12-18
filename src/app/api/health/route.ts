/**
 * Verificação de saúde para orquestrador, balanceador ou HEALTHCHECK do Docker.
 * Responde só se o processo está de pé; não expõe versão, ambiente nem dependências.
 */
export function GET() {
  return new Response("ok", {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}

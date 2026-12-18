import "server-only";

/**
 * Leitura centralizada de variáveis de ambiente do servidor.
 * Nada aqui pode ser importado por Client Components (garantido por "server-only").
 */
export function getSupabaseServerConfig(): { url: string; serviceRoleKey: string } | null {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceRoleKey) return null;
  return { url, serviceRoleKey };
}

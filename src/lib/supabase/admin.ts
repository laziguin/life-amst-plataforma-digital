import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseServerConfig } from "@/lib/env";

let client: SupabaseClient | null | undefined;

/**
 * Cliente Supabase com privilégios de serviço, exclusivo do servidor.
 * Retorna null quando o projeto ainda não foi configurado, permitindo que
 * as funcionalidades dependentes informem indisponibilidade em vez de simular sucesso.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  if (client !== undefined) return client;
  const config = getSupabaseServerConfig();
  client = config
    ? createClient(config.url, config.serviceRoleKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;
  return client;
}

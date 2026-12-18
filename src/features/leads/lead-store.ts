import "server-only";
import { getSupabaseAdmin } from "@/lib/supabase/admin";

export interface LeadRecord {
  kind: "contact" | "proposal";
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  subject: string | null;
  message: string;
  details: Record<string, string>;
  consentVersion: string;
  sourcePath: string | null;
}

export type SaveLeadResult = "saved" | "unavailable" | "failed";

/**
 * Persiste a solicitação na tabela `leads` (ver supabase/migrations).
 * A tabela tem RLS sem políticas públicas: só o servidor, com a chave de serviço, consegue gravar.
 */
export async function saveLead(lead: LeadRecord): Promise<SaveLeadResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return "unavailable";

  const { error } = await supabase.from("leads").insert({
    kind: lead.kind,
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    company: lead.company,
    subject: lead.subject,
    message: lead.message,
    details: lead.details,
    consent_version: lead.consentVersion,
    consent_at: new Date().toISOString(),
    source_path: lead.sourcePath,
  });

  if (error) {
    // Registra apenas o código/mensagem técnica — nunca os dados pessoais enviados.
    console.error("[leads] falha ao gravar solicitação", { code: error.code, message: error.message });
    return "failed";
  }
  return "saved";
}

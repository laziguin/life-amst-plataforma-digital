import type { FieldErrors } from "./schema";

/**
 * Resultado de um envio. "unavailable" é distinto de "error": significa que o canal online
 * ainda não foi configurado — a interface diz isso claramente em vez de simular sucesso.
 */
export type LeadFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fieldErrors: FieldErrors; values: Record<string, string> }
  | { status: "unavailable"; values: Record<string, string> }
  | { status: "error"; values: Record<string, string> };

export const INITIAL_LEAD_STATE: LeadFormState = { status: "idle" };

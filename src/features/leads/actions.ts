"use server";

import { CONSENT_VERSION } from "@/content/site";
import type { LeadFormState } from "./form-state";
import { saveLead } from "./lead-store";
import { contactSchema, proposalSchema, toFieldErrors } from "./schema";

/** Tempo mínimo plausível de preenchimento humano; envios mais rápidos são tratados como automatizados. */
const MIN_FILL_MS = 2500;

function readValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string" && !key.startsWith("$ACTION")) values[key] = value;
  }
  return values;
}

/** Campos de proteção contra robôs: honeypot invisível e tempo de preenchimento. */
function looksAutomated(values: Record<string, string>): boolean {
  if (values.website) return true;
  // Sem JavaScript o campo de tempo fica vazio: nesse caso não penalizamos o envio.
  if (!values.startedAt) return false;
  const startedAt = Number(values.startedAt);
  return Number.isFinite(startedAt) && Date.now() - startedAt < MIN_FILL_MS;
}

function publicValues(values: Record<string, string>) {
  const { website: _w, startedAt: _s, ...rest } = values;
  void _w;
  void _s;
  return rest;
}

export async function submitContact(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const values = readValues(formData);
  // Para robôs, respondemos como sucesso sem gravar nada (não revela a detecção).
  if (looksAutomated(values)) return { status: "success" };

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "invalid", fieldErrors: toFieldErrors(parsed.error), values: publicValues(values) };
  }

  const data = parsed.data;
  const result = await saveLead({
    kind: "contact",
    name: data.name,
    email: data.email,
    phone: data.phone || null,
    company: data.company || null,
    subject: data.subject,
    message: data.message,
    details: {},
    consentVersion: CONSENT_VERSION,
    sourcePath: "/contato",
  });

  if (result === "saved") return { status: "success" };
  return { status: result === "unavailable" ? "unavailable" : "error", values: publicValues(values) };
}

export async function submitProposal(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const values = readValues(formData);
  if (looksAutomated(values)) return { status: "success" };

  const parsed = proposalSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "invalid", fieldErrors: toFieldErrors(parsed.error), values: publicValues(values) };
  }

  const data = parsed.data;
  const details: Record<string, string> = {};
  if (data.role) details.role = data.role;
  if (data.teamSize) details.teamSize = data.teamSize;
  if (data.modality) details.modality = data.modality;
  if (data.location) details.location = data.location;

  const result = await saveLead({
    kind: "proposal",
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    subject: "proposta-empresas",
    message: data.message,
    details,
    consentVersion: CONSENT_VERSION,
    sourcePath: "/empresas",
  });

  if (result === "saved") return { status: "success" };
  return { status: result === "unavailable" ? "unavailable" : "error", values: publicValues(values) };
}

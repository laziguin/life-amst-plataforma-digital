import { z } from "zod";
import { MODALITIES } from "@/modules/catalog/types";

/*
 * Esquemas compartilhados entre cliente (feedback imediato) e servidor (validação autoritativa).
 * Minimização de dados (LGPD): só coletamos o necessário para responder à solicitação.
 */

const name = z.string().trim().min(3, "Informe seu nome completo.").max(120, "Use no máximo 120 caracteres.");
const email = z
  .string()
  .trim()
  .min(1, "Informe seu e-mail.")
  .max(160, "E-mail muito longo.")
  .pipe(z.email("Informe um e-mail válido."));

/** Aceita formatos brasileiros comuns; valida pelos dígitos (10 ou 11, com ou sem DDI 55). */
const phoneDigits = (value: string) => value.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "");
const phone = z
  .string()
  .trim()
  .max(25, "Telefone muito longo.")
  .refine((v) => /^\d{10,11}$/.test(phoneDigits(v)), "Informe um telefone com DDD.");
const optionalPhone = z
  .string()
  .trim()
  .max(25, "Telefone muito longo.")
  .refine((v) => v === "" || /^\d{10,11}$/.test(phoneDigits(v)), "Informe um telefone com DDD.");

const optionalText = (max: number) => z.string().trim().max(max, `Use no máximo ${max} caracteres.`);

const message = z
  .string()
  .trim()
  .min(10, "Escreva uma mensagem com pelo menos 10 caracteres.")
  .max(3000, "Use no máximo 3000 caracteres.");

const consent = z.literal("on", { error: "É necessário autorizar o uso dos dados para responder sua solicitação." });

export const CONTACT_SUBJECTS = [
  { value: "cursos", label: "Cursos e treinamentos" },
  { value: "empresas", label: "Soluções para empresas" },
  { value: "servicos", label: "Serviços de SST" },
  { value: "lifecast", label: "LifeCast" },
  { value: "outro", label: "Outro assunto" },
] as const;

export const contactSchema = z.object({
  name,
  email,
  phone: optionalPhone,
  company: optionalText(120),
  subject: z.enum(
    CONTACT_SUBJECTS.map((s) => s.value) as [string, ...string[]],
    { error: "Selecione um assunto." },
  ),
  message,
  consent,
});

export const TEAM_SIZES = [
  { value: "1-10", label: "Até 10 pessoas" },
  { value: "11-50", label: "11 a 50 pessoas" },
  { value: "51-200", label: "51 a 200 pessoas" },
  { value: "200+", label: "Mais de 200 pessoas" },
] as const;

export const proposalSchema = z.object({
  name,
  email,
  phone,
  company: z.string().trim().min(2, "Informe o nome da empresa.").max(120, "Use no máximo 120 caracteres."),
  role: optionalText(80),
  teamSize: z.union([z.literal(""), z.enum(TEAM_SIZES.map((s) => s.value) as [string, ...string[]])]),
  modality: z.union([z.literal(""), z.enum(MODALITIES)]),
  location: optionalText(120),
  message,
  consent,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ProposalInput = z.infer<typeof proposalSchema>;

export type FieldErrors = Partial<Record<string, string>>;

/** Primeiro erro de cada campo, no formato consumido pelos componentes de formulário. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const flat = z.flattenError(error).fieldErrors as Record<string, string[] | undefined>;
  return Object.fromEntries(Object.entries(flat).map(([k, v]) => [k, v?.[0]]));
}

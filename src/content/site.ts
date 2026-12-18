/**
 * Informações institucionais da Life AMST.
 *
 * Campos `null` ainda não foram fornecidos pela empresa — a interface omite o dado
 * e, onde necessário, sinaliza a pendência. Não preencha com valores fictícios.
 * Lista completa de pendências: docs/PENDENCIAS.md
 */

export interface SiteInfo {
  name: string;
  legalName: string | null;
  cnpj: string | null;
  description: string;
  contact: {
    email: string | null;
    /** Formato de exibição, ex.: "(11) 4000-0000" */
    phone: string | null;
    /** Somente dígitos com DDI, ex.: "5511900000000" */
    whatsapp: string | null;
    address: string | null;
    businessHours: string | null;
  };
  social: { label: string; url: string }[];
  /** Encarregado pelo tratamento de dados pessoais (LGPD, art. 41). */
  dataProtectionOfficer: { name: string; email: string } | null;
}

export const SITE: SiteInfo = {
  name: "Life AMST",
  legalName: null,
  cnpj: null,
  description:
    "Treinamentos, serviços e conteúdo em Segurança e Saúde do Trabalho para profissionais e empresas.",
  contact: {
    email: null,
    phone: null,
    whatsapp: null,
    address: null,
    businessHours: null,
  },
  social: [],
  dataProtectionOfficer: null,
};

export function hasAnyContactChannel(site: SiteInfo = SITE): boolean {
  const c = site.contact;
  return Boolean(c.email || c.phone || c.whatsapp || c.address);
}

/** Versão do texto de consentimento exibido nos formulários. Altere ao mudar o texto. */
export const CONSENT_VERSION = "2026-12-v1";

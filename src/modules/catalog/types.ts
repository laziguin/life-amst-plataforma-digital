/** Domínio do catálogo de treinamentos. Independente da fonte de dados (arquivo local hoje, banco amanhã). */

export const MODALITIES = ["presencial", "online-ao-vivo", "ead", "semipresencial"] as const;
export type Modality = (typeof MODALITIES)[number];

export const MODALITY_LABEL: Record<Modality, string> = {
  presencial: "Presencial",
  "online-ao-vivo": "Online ao vivo",
  ead: "EAD (gravado)",
  semipresencial: "Semipresencial",
};

export const CATEGORY_IDS = [
  "normas-regulamentadoras",
  "seguranca-do-trabalho",
  "saude-ocupacional",
  "medicina-do-trabalho",
  "capacitacao-profissional",
  "outros",
] as const;
export type CategoryId = (typeof CATEGORY_IDS)[number];

export interface Category {
  id: CategoryId;
  label: string;
}

export interface SyllabusModule {
  title: string;
  topics: string[];
}

export interface Instructor {
  name: string;
  credentials: string;
}

export interface CommercialInfo {
  /** Texto de preço já formatado pela área comercial, ex.: "R$ 390,00". */
  priceLabel: string | null;
  notes: string | null;
}

export interface CertificationInfo {
  /** Regras de certificação validadas para este treinamento (frequência, avaliação, prática etc.). */
  conditions: string[];
}

export interface NormReference {
  code: string;
  officialTitle: string;
}

export interface Course {
  slug: string;
  title: string;
  categoryId: CategoryId;
  /** Norma Regulamentadora relacionada, quando houver. */
  norm: NormReference | null;
  summary: string;
  description: string[];
  /** null = carga horária ainda não definida pela equipe técnica. */
  workloadHours: number | null;
  /**
   * Modalidades autorizadas para o treinamento. Vazio = a definir.
   * Definidas individualmente: nem todo treinamento de SST pode ser integralmente online.
   */
  modalities: Modality[];
  objectives: string[];
  syllabus: SyllabusModule[];
  audience: string[];
  requirements: string[];
  instructor: Instructor | null;
  commercial: CommercialInfo | null;
  certification: CertificationInfo | null;
  featured: boolean;
  /** Indica que as informações aguardam validação técnica/comercial da Life AMST. */
  pendingValidation: boolean;
}

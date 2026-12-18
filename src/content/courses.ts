import type { Course, NormReference } from "@/modules/catalog/types";

/**
 * CATÁLOGO-BASE — PENDENTE DE VALIDAÇÃO PELA LIFE AMST
 *
 * Os títulos e códigos das Normas Regulamentadoras são públicos (Ministério do Trabalho e Emprego).
 * A lista de treinamentos efetivamente oferecidos, carga horária, modalidades, conteúdo programático,
 * público-alvo, requisitos, instrutores, preços e regras de certificação DEVEM ser fornecidos e
 * validados pela equipe técnica da Life AMST. Enquanto isso, ficam vazios e a interface sinaliza a pendência.
 *
 * Para publicar um treinamento validado: preencha os campos e defina `pendingValidation: false`.
 */

interface NrSeed {
  nr: string;
  officialTitle: string;
  title: string;
  summary: string;
  featured?: boolean;
}

function nrCourse(seed: NrSeed): Course {
  const norm: NormReference = { code: seed.nr, officialTitle: seed.officialTitle };
  return {
    slug: seed.nr.toLowerCase(),
    title: seed.title,
    categoryId: "normas-regulamentadoras",
    norm,
    summary: seed.summary,
    description: [],
    workloadHours: null,
    modalities: [],
    objectives: [],
    syllabus: [],
    audience: [],
    requirements: [],
    instructor: null,
    commercial: null,
    certification: null,
    featured: seed.featured ?? false,
    pendingValidation: true,
  };
}

export const COURSES: readonly Course[] = [
  nrCourse({
    nr: "NR-01",
    officialTitle: "Disposições Gerais e Gerenciamento de Riscos Ocupacionais",
    title: "NR-01 — Gerenciamento de Riscos Ocupacionais",
    summary: "Disposições gerais das NRs e o gerenciamento de riscos ocupacionais (GRO/PGR).",
  }),
  nrCourse({
    nr: "NR-05",
    officialTitle: "Comissão Interna de Prevenção de Acidentes e de Assédio — CIPA",
    title: "NR-05 — CIPA",
    summary: "Formação para integrantes da Comissão Interna de Prevenção de Acidentes e de Assédio.",
    featured: true,
  }),
  nrCourse({
    nr: "NR-06",
    officialTitle: "Equipamento de Proteção Individual — EPI",
    title: "NR-06 — Equipamento de Proteção Individual",
    summary: "Seleção, uso, guarda e conservação de Equipamentos de Proteção Individual.",
  }),
  nrCourse({
    nr: "NR-10",
    officialTitle: "Segurança em Instalações e Serviços em Eletricidade",
    title: "NR-10 — Segurança em Eletricidade",
    summary: "Segurança em instalações e serviços em eletricidade.",
    featured: true,
  }),
  nrCourse({
    nr: "NR-11",
    officialTitle: "Transporte, Movimentação, Armazenagem e Manuseio de Materiais",
    title: "NR-11 — Movimentação de Materiais",
    summary: "Transporte, movimentação, armazenagem e manuseio de materiais.",
  }),
  nrCourse({
    nr: "NR-12",
    officialTitle: "Segurança no Trabalho em Máquinas e Equipamentos",
    title: "NR-12 — Máquinas e Equipamentos",
    summary: "Segurança no trabalho em máquinas e equipamentos.",
    featured: true,
  }),
  nrCourse({
    nr: "NR-18",
    officialTitle: "Segurança e Saúde no Trabalho na Indústria da Construção",
    title: "NR-18 — Indústria da Construção",
    summary: "Segurança e saúde no trabalho na indústria da construção.",
  }),
  nrCourse({
    nr: "NR-20",
    officialTitle: "Segurança e Saúde no Trabalho com Inflamáveis e Combustíveis",
    title: "NR-20 — Inflamáveis e Combustíveis",
    summary: "Segurança e saúde no trabalho com inflamáveis e combustíveis.",
  }),
  nrCourse({
    nr: "NR-23",
    officialTitle: "Proteção Contra Incêndios",
    title: "NR-23 — Proteção Contra Incêndios",
    summary: "Medidas de prevenção e proteção contra incêndios nos locais de trabalho.",
    featured: true,
  }),
  nrCourse({
    nr: "NR-33",
    officialTitle: "Segurança e Saúde nos Trabalhos em Espaços Confinados",
    title: "NR-33 — Espaços Confinados",
    summary: "Segurança e saúde nos trabalhos em espaços confinados.",
    featured: true,
  }),
  nrCourse({
    nr: "NR-35",
    officialTitle: "Trabalho em Altura",
    title: "NR-35 — Trabalho em Altura",
    summary: "Requisitos e medidas de proteção para o trabalho em altura.",
    featured: true,
  }),
];

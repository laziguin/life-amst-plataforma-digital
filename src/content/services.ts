import type { Service, ServiceArea } from "@/modules/services/types";

/**
 * Áreas de atuação descritas pela Life AMST no briefing.
 * Os serviços específicos (e eventuais habilitações/credenciamentos) ainda não foram informados:
 * `SERVICES` permanece vazio até a empresa fornecer a lista oficial.
 */
export const SERVICE_AREAS: ServiceArea[] = [
  {
    id: "seguranca-do-trabalho",
    title: "Segurança do Trabalho",
    description: "Prevenção de acidentes e adequação dos ambientes e processos de trabalho às normas.",
  },
  {
    id: "saude-ocupacional",
    title: "Saúde Ocupacional e Medicina do Trabalho",
    description: "Cuidado com a saúde do trabalhador ao longo da relação de trabalho.",
  },
  {
    id: "capacitacao",
    title: "Capacitação e treinamentos",
    description: "Formação de profissionais e equipes em Segurança e Saúde do Trabalho.",
  },
];

export const SERVICES: Service[] = [];

/** Serviços de SST. Estrutura aberta: novos serviços entram apenas como dados. */

export interface ServiceArea {
  id: string;
  title: string;
  description: string;
}

export interface Service {
  slug: string;
  areaId: string;
  title: string;
  summary: string;
  /** O que o cliente recebe ao contratar o serviço. */
  deliverables: string[];
}

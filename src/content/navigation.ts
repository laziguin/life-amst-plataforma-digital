export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const MAIN_NAV: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Cursos e NRs", href: "/cursos", description: "Catálogo de treinamentos e Normas Regulamentadoras" },
  { label: "Para empresas", href: "/empresas", description: "Treinamentos e soluções para equipes" },
  { label: "Serviços de SST", href: "/servicos", description: "Segurança e Saúde do Trabalho" },
  { label: "LifeCast", href: "/lifecast", description: "Podcast e conteúdo da Life AMST" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contato", href: "/contato" },
];

export const PLATFORM_ENTRY: NavItem = { label: "Área do aluno", href: "/plataforma" };

export const LEGAL_NAV: NavItem[] = [{ label: "Privacidade e LGPD", href: "/privacidade" }];

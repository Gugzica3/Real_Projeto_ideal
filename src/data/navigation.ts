/**
 * MODEL — navegação principal e rodapé.
 * Adicione aqui qualquer rota nova, em vez de editar os componentes.
 */

export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export const primaryNav: readonly NavItem[] = [
  { label: "Início", href: "/" },
  { label: "O projeto", href: "/sobre" },
  { label: "Para famílias", href: "/familias" },
  { label: "Contato", href: "/contato" },
  { label: "Transparência", href: "/transparencia" },
] as const;

export const footerSections: readonly {
  title: string;
  items: readonly NavItem[];
}[] = [
  {
    title: "O projeto",
    items: [
      { label: "Sobre o Encantar", href: "/sobre" },
      { label: "Para famílias", href: "/familias" },
      { label: "Contato", href: "/contato" },
    ],
  },
  {
    title: "Institucional",
    items: [
      { label: "Transparência", href: "/transparencia" },
      { label: "Ouvidoria", href: "/ouvidoria" },
      {
        label: "Site do IBASS",
        href: "https://ibass.com.br",
        external: true,
      },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Política de Privacidade", href: "/politicas/privacidade" },
      { label: "Política de Cookies", href: "/politicas/cookies" },
      { label: "Termos de Uso", href: "/politicas/termos" },
      { label: "Política da Ouvidoria", href: "/politicas/ouvidoria" },
      { label: "Acesso à Informação", href: "/politicas/acesso-informacao" },
    ],
  },
] as const;

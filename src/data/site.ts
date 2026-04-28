/**
 * MODEL — identidade institucional.
 * Toda string que aparece em mais de um lugar mora aqui.
 */

export const site = {
  name: "Projeto Encantar",
  tagline: "Centro de neurodivergência",
  description:
    "Centro de atendimento em neurodivergência em São José do Rio Preto. Atendimento gratuito via SUS para crianças e adolescentes com TEA, TDAH e outras neurodivergências.",
  url: "https://projetoencantar.org",
  locale: "pt-BR",
  organization: {
    name: "IBASS — Instituto Brasileiro de Ações Sociais e Saúde",
    site: "https://ibass.com.br",
    email: "contato@ibass.com.br",
    address:
      "Av. Presidente Juscelino Kubitschek de Oliveira, 1921, São José do Rio Preto, SP",
    hours: "Segunda a sexta, das 7h às 19h",
  },
} as const;

export type SiteConfig = typeof site;

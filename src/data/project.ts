/**
 * MODEL — dados clínicos, números e textos institucionais
 * extraídos dos PDFs do projeto. Toda página consome daqui.
 */

export const epidemiology = {
  highlights: [
    {
      tag: "Estimativa",
      number: "6.050",
      caption: "Pessoas com TEA no município de São José do Rio Preto.",
    },
    {
      tag: "Crescimento 2014 → 2024",
      number: "127 → 1.423",
      caption: "Crianças diagnosticadas na rede municipal.",
    },
    {
      tag: "Alcance regional",
      number: "102",
      caption: "Municípios da DRS15 considerados no impacto do projeto.",
    },
  ],
  audience: [
    { label: "TEA", percent: 34, color: "var(--color-primary)" },
    { label: "TDAH", percent: 32, color: "var(--color-accent)" },
    { label: "Outros transtornos", percent: 33, color: "var(--color-success)" },
  ],
} as const;

export const capacity = {
  perDay: 60,
  perWeek: 300,
  perMonth: 1300,
  hours: "Segunda a sexta, das 7h às 19h",
} as const;

export const differentials = [
  {
    title: "Atendimento gratuito via SUS",
    body: "O acesso ao atendimento foi pensado para acontecer pela rede pública de saúde, sem custo para as famílias.",
  },
  {
    title: "Baseado em evidências",
    body: "O modelo assistencial reúne avaliação funcional estruturada, intervenções baseadas em evidências e acompanhamento contínuo por dados.",
  },
  {
    title: "Abordagem centrada na família",
    body: "O cuidado não se restringe ao paciente. O projeto prevê orientação parental, suporte contínuo e integração com a rede de apoio.",
  },
  {
    title: "Governança com fiscalização e continuidade",
    body: "A estrutura institucional foi desenhada para unir execução, articulação pública e fiscalização, fortalecendo a segurança do projeto ao longo do tempo.",
  },
] as const;

export const careFlow = [
  {
    step: "01",
    title: "Encaminhamento",
    body: "Encaminhamento pela rede municipal de saúde (pediatra ou neuropediatra do SUS).",
  },
  {
    step: "02",
    title: "Triagem",
    body: "Triagem obrigatória com avaliação funcional inicial para todos os pacientes.",
  },
  {
    step: "03",
    title: "Avaliação clínica",
    body: "Avaliação clínica conduzida por neuropsicólogo e definição do plano terapêutico.",
  },
  {
    step: "04",
    title: "Atendimento",
    body: "Atendimento individualizado com monitoramento contínuo da equipe multiprofissional.",
  },
  {
    step: "05",
    title: "Acompanhamento",
    body: "Revisões periódicas, orientação às famílias e contrarreferência quando necessário.",
  },
] as const;

export const pillars = [
  { tag: "Pilar 01", body: "Avaliação funcional estruturada." },
  {
    tag: "Pilar 02",
    body: "Intervenção baseada em ABA contemporânea, naturalista e humanizada.",
  },
  { tag: "Pilar 03", body: "Monitoramento contínuo por dados." },
  { tag: "Pilar 04", body: "Integração com família e rede pública." },
] as const;

export const team = [
  {
    role: "Psicopedagoga",
    focus: "Aprendizagem, funções executivas, alfabetização",
  },
  {
    role: "Fonoaudióloga",
    focus: "Comunicação, linguagem pragmática, motricidade orofacial",
  },
  {
    role: "Terapeuta Ocupacional",
    focus: "Integração sensorial, autonomia, atividades de vida diária",
  },
  {
    role: "Psicóloga",
    focus: "Regulação emocional, TCC/ABA, habilidades sociais",
  },
  {
    role: "Supervisora ABA",
    focus: "Validação clínica e fidelidade metodológica",
  },
  {
    role: "Coordenadora ABA",
    focus: "Operação do fluxo e supervisão das ATs",
  },
  {
    role: "Auxiliares Terapêuticas (ATs)",
    focus: "Atendimento direto, coleta de dados, execução dos programas",
  },
  {
    role: "Assistente Social",
    focus: "Acolhimento familiar, articulação de direitos, vulnerabilidade social",
  },
] as const;

export const governance = {
  parts: [
    {
      name: "Prefeitura de São José do Rio Preto",
      role: "Convênio, concessão da área física e repasse de recursos.",
    },
    {
      name: "IBASS",
      role: "Captação de recursos, execução operacional e expertise técnica.",
    },
    {
      name: "Vara da Infância e Ministério Público",
      role: "Fiscalização e regularização via TAC.",
    },
  ],
} as const;

export const values = [
  "Inclusão Universal",
  "Humanização",
  "Inovação",
  "Excelência Clínica",
  "Responsabilidade Social",
] as const;

export const familyFAQ = [
  {
    q: "O atendimento é gratuito?",
    a: "Sim. Todo o atendimento é 100% gratuito, organizado via SUS. A família não paga nada em nenhuma etapa.",
  },
  {
    q: "Como minha família chega até vocês?",
    a: "Pelo encaminhamento de um pediatra ou neuropediatra da rede municipal de saúde. A entrada acontece exclusivamente pela rede pública.",
  },
  {
    q: "Quem faz a primeira avaliação?",
    a: "Um neuropsicólogo conduz a primeira avaliação funcional, em conjunto com a equipe multiprofissional do centro.",
  },
  {
    q: "Toda criança passa por triagem?",
    a: "Sim. A triagem é obrigatória e serve para entender as necessidades reais antes de qualquer plano terapêutico.",
  },
  {
    q: "Como a família participa do processo?",
    a: "A família recebe orientação contínua, estratégias práticas e suporte para aplicar em casa o que é trabalhado no atendimento.",
  },
  {
    q: "O que acontece depois da avaliação inicial?",
    a: "É construído um plano individual com metas de curto, médio e longo prazo, e a criança começa o atendimento integrado com a equipe.",
  },
  {
    q: "Quais perfis vocês atendem?",
    a: "Crianças e adolescentes com suspeita ou diagnóstico de TEA, TDAH e outras neurodivergências.",
  },
  {
    q: "O atendimento é contínuo ou por etapas?",
    a: "Contínuo. O plano é revisado periodicamente conforme a evolução da criança, com possibilidade de contrarreferência quando indicado.",
  },
] as const;

export const credibilityLayers = [
  {
    title: "Credibilidade institucional",
    body: "Base científica, governança tripartite e respaldo do poder público dão lastro técnico ao projeto.",
  },
  {
    title: "Credibilidade humana",
    body: "Há gente real por trás disso — equipe especializada, com história, propósito e rosto.",
  },
  {
    title: "Credibilidade social",
    body: "A comunidade reconhece, a imprensa valida e as famílias confiam no compromisso do Encantar.",
  },
] as const;

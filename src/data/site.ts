import type { IconName } from '../components/Icon.astro';

/* ------------------------------------------------------------------ */
/* Dados institucionais                                                */
/* ------------------------------------------------------------------ */

export const site = {
  name: 'Strategic Manager Consulting',
  brand: 'STRATEGIC MANAGER CONSULTING',
  tagline: 'Auditoria | Assessoria | Consultoria | Treinamento',
  signature: 'Experiência | Conhecimento | Resultados',
  institutional:
    'Parceiro da sua empresa em todas as etapas da gestão. Soluções reais para desafios reais.',
  bottomLine: 'Pessoas capacitadas. Processos mais eficientes. Resultados reais.',
  phoneDisplay: '(41) 99528-3725',
  phoneHref: 'tel:+5541995283725',
  whatsappNumber: '5541995283725',
  email: 'halle@strategicmanager.com.br',
} as const;

export const whatsappLink = (message = 'Olá! Gostaria de falar com a Strategic Manager Consulting.') =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

/* ------------------------------------------------------------------ */
/* Navegação                                                           */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Sobre Nós', href: '/sobre' },
  {
    label: 'Serviços & Normas',
    href: '/servicos',
    children: [
      { label: 'Visão geral', href: '/servicos' },
      { label: 'ISO 9001 – Qualidade', href: '/servicos/iso-9001' },
      { label: 'ISO 10002 – Satisfação do Cliente', href: '/servicos/iso-10002' },
      { label: 'ISO 14001 – Gestão Ambiental', href: '/servicos/iso-14001' },
      { label: 'ISO 37001 – Antissuborno', href: '/servicos/iso-37001' },
      { label: 'ISO 39001 – Segurança Viária', href: '/servicos/iso-39001' },
      { label: 'ISO 41001 – Facilities', href: '/servicos/iso-41001' },
      { label: 'ISO 45001 – Saúde e Segurança', href: '/servicos/iso-45001' },
      { label: 'ISO 22301 e IATF 16949', href: '/servicos/outras-isos' },
      { label: 'Outros Serviços', href: '/servicos/outros-servicos' },
    ],
  },
  { label: 'Conformidade Legal', href: '/servicos/conformidade-legal' },
  { label: 'Treinamentos', href: '/treinamentos' },
  { label: 'Contato', href: '/contato' },
];

export const footerLinks = [
  { label: 'Home', href: '/' },
  { label: 'Sobre Nós', href: '/sobre' },
  { label: 'ISO 9001', href: '/servicos/iso-9001' },
  { label: 'ISO 10002', href: '/servicos/iso-10002' },
  { label: 'ISO 14001', href: '/servicos/iso-14001' },
  { label: 'ISO 37001', href: '/servicos/iso-37001' },
  { label: 'ISO 39001', href: '/servicos/iso-39001' },
  { label: 'ISO 41001', href: '/servicos/iso-41001' },
  { label: 'ISO 45001', href: '/servicos/iso-45001' },
  { label: 'Diagnóstico de Conformidade Legal', href: '/servicos/conformidade-legal' },
  { label: 'Treinamentos', href: '/treinamentos' },
  { label: 'Outros Serviços', href: '/servicos/outros-servicos' },
  { label: 'Contato', href: '/contato' },
];

/* ------------------------------------------------------------------ */
/* Conteúdo compartilhado                                              */
/* ------------------------------------------------------------------ */

export const defaultSteps = [
  'Diagnóstico da situação atual',
  'Planejamento e implantação',
  'Capacitação da equipe',
  'Auditorias internas e preparação para certificação',
  'Suporte contínuo e melhoria contínua',
];

export const pillars: { icon: IconName; title: string; text: string }[] = [
  { icon: 'scale', title: 'Conformidade Legal', text: 'Redução de riscos e maior segurança regulatória.' },
  { icon: 'trending-up', title: 'Mais Produtividade', text: 'Processos mais claros, ágeis e eficientes.' },
  { icon: 'dollar', title: 'Redução de Custos e Riscos', text: 'Menos falhas, retrabalho e perdas operacionais.' },
  { icon: 'users', title: 'Desenvolvimento de Equipes', text: 'Líderes e equipes preparados para executar com qualidade.' },
  { icon: 'sprout', title: 'Sustentabilidade e Continuidade', text: 'Crescimento sólido com visão de longo prazo.' },
];

/** Cartões de normas exibidos na Home e no hub de serviços. */
export const normCards: { code: string; name: string; text: string; href: string; icon: IconName }[] = [
  { code: 'ISO 9001', name: 'Qualidade', text: 'Mais organização, eficiência e confiança para crescer de forma sustentável.', href: '/servicos/iso-9001', icon: 'badge-check' },
  { code: 'ISO 10002', name: 'Satisfação do Cliente', text: 'Ouvir, compreender e transformar reclamações em oportunidades de melhoria.', href: '/servicos/iso-10002', icon: 'messages' },
  { code: 'ISO 14001', name: 'Gestão Ambiental', text: 'Compromisso com o presente e as futuras gerações, com uso consciente de recursos.', href: '/servicos/iso-14001', icon: 'leaf' },
  { code: 'ISO 22301', name: 'Continuidade de Negócios', text: 'Resiliência operacional para manter a atividade mesmo em cenários adversos.', href: '/servicos/outras-isos#iso-22301', icon: 'life-buoy' },
  { code: 'ISO 37001', name: 'Gestão Antissuborno', text: 'Ética, transparência e integridade para prevenir riscos e proteger a reputação.', href: '/servicos/iso-37001', icon: 'scale' },
  { code: 'ISO 39001', name: 'Segurança Viária', text: 'Mais segurança nas estradas, prevenção de acidentes e proteção de vidas.', href: '/servicos/iso-39001', icon: 'route' },
  { code: 'ISO 41001', name: 'Facilities', text: 'Gestão estratégica de ambientes, infraestrutura e serviços que geram valor.', href: '/servicos/iso-41001', icon: 'building' },
  { code: 'ISO 45001', name: 'Saúde e Segurança Ocupacional', text: 'Ambientes de trabalho mais seguros, saudáveis e produtivos.', href: '/servicos/iso-45001', icon: 'hard-hat' },
  { code: 'IATF 16949', name: 'Qualidade Automotiva', text: 'Requisitos específicos de qualidade e melhoria contínua para a cadeia automotiva.', href: '/servicos/outras-isos#iatf-16949', icon: 'factory' },
];

export const otherServices: { icon: IconName; title: string; text: string }[] = [
  { icon: 'clipboard-check', title: 'Auditoria de primeira e segunda parte', text: 'Avaliação interna de processos e sistemas ou auditoria de fornecedores e parceiros com foco em conformidade e desempenho.' },
  { icon: 'file-search', title: 'Auditoria de conformidade legal', text: 'Verificação sistemática do atendimento às exigências legais e regulatórias aplicáveis ao negócio.' },
  { icon: 'sprout', title: 'ESG – Ambiental, Social e Governança', text: 'Apoio à estruturação de práticas ambientais, sociais e de governança alinhadas à sustentabilidade corporativa.' },
  { icon: 'ship', title: 'OEA – Operador Econômico Autorizado', text: 'Suporte na adequação de processos e controles voltados à certificação e às operações de comércio exterior.' },
  { icon: 'compass', title: 'Planejamento Estratégico', text: 'Definição de diretrizes, metas e planos de ação para alinhar operações e crescimento de longo prazo.' },
  { icon: 'list-checks', title: 'Portaria INMETRO 200', text: 'Orientação técnica e adequação aos requisitos normativos aplicáveis conforme a portaria.' },
  { icon: 'flame', title: 'IEC 679 – Atmosfera Explosiva', text: 'Apoio técnico voltado à segurança e conformidade em ambientes com risco de atmosfera explosiva.' },
];

export const trainingTopics = [
  'Planejamento Estratégico',
  'Gestão por Processos',
  'Ferramentas da Qualidade (PDCA, 5S, FMEA, MASP)',
  'Gestão de Riscos',
  'Indicadores de Desempenho (KPIs)',
  'Gestão de Pessoas e Liderança',
  'Gestão de Projetos',
  'Melhoria Contínua',
  'Outros temas conforme a necessidade da sua empresa',
];

export const contactSubjects = [
  'Normas ISO',
  'Diagnóstico de Conformidade Legal',
  'Auditoria',
  'Treinamentos',
  'Outros Serviços',
];

/* ------------------------------------------------------------------ */
/* Páginas das normas ISO                                              */
/* ------------------------------------------------------------------ */

export interface IsoPage {
  slug: string;
  code: string;
  name: string;
  icon: IconName;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description?: string;
  slogans: string[];
  /** Ciclo ou valores exibidos como sequência (ex.: Escutar • Entender…) */
  sequence?: { label: string; items: string[] };
  highlights: string[];
  whatIsTitle: string;
  whatIs: string;
  benefitsTitle: string;
  benefits: string[];
  stepsTitle: string;
  steps: string[];
  extra?: { title: string; items: string[] };
  closing: { title: string; text: string };
}

export const isoPages: IsoPage[] = [
  {
    slug: 'iso-9001',
    code: 'ISO 9001',
    name: 'Sistema de Gestão da Qualidade',
    icon: 'badge-check',
    seoTitle: 'ISO 9001 — Sistema de Gestão da Qualidade',
    seoDescription:
      'Implantação da ISO 9001 com a Strategic Manager: diagnóstico, implantação, capacitação, auditorias internas e preparação para certificação.',
    eyebrow: 'Qualidade é a base para grandes conquistas!',
    title: 'ISO 9001 — Sistema de Gestão da Qualidade',
    subtitle: 'Mais organização, eficiência e confiança para o seu negócio crescer de forma sustentável.',
    slogans: ['Qualidade hoje. Novas oportunidades amanhã.'],
    highlights: ['Padronização de processos', 'Foco no cliente', 'Aumento da produtividade', 'Redução de riscos', 'Crescimento sustentável'],
    whatIsTitle: 'O que é a ISO 9001?',
    whatIs:
      'A ISO 9001 é uma norma internacional que estabelece requisitos para um Sistema de Gestão da Qualidade, ajudando as empresas a organizarem seus processos, melhorarem continuamente e aumentarem a satisfação de seus clientes.',
    benefitsTitle: 'Por que implementar?',
    benefits: [
      'Melhora a eficiência e a produtividade',
      'Aumenta a satisfação e a fidelização de clientes',
      'Reduz custos com retrabalho e falhas',
      'Fortalece a imagem e a credibilidade da empresa',
      'Abre portas para novos mercados e contratos',
      'Estimula a cultura de melhoria contínua',
    ],
    stepsTitle: 'Como a Strategic Manager pode ajudar?',
    steps: defaultSteps,
    closing: { title: 'Seu negócio mais forte com qualidade!', text: 'Estratégia e qualidade para um futuro mais seguro.' },
  },
  {
    slug: 'iso-10002',
    code: 'ISO 10002',
    name: 'Satisfação do Cliente',
    icon: 'messages',
    seoTitle: 'ISO 10002 — Gestão da Qualidade e Satisfação do Cliente',
    seoDescription:
      'Estruture o tratamento de reclamações com a ISO 10002 e transforme a voz do cliente em melhoria contínua, fidelização e reputação.',
    eyebrow: 'Clientes satisfeitos constroem negócios mais fortes!',
    title: 'ISO 10002 — Sistema de Gestão da Qualidade e Satisfação do Cliente',
    subtitle: 'Mais do que atender, é ouvir, compreender e transformar reclamações em oportunidades de melhoria.',
    slogans: ['Clientes valorizados. Resultados duradouros.', 'Satisfação gera confiança. Confiança gera crescimento.'],
    sequence: { label: 'Ciclo de atendimento', items: ['Escutar', 'Entender', 'Solucionar', 'Fidelizar'] },
    highlights: ['Clientes mais satisfeitos', 'Melhoria contínua', 'Fortalecimento da reputação', 'Redução de riscos', 'Relacionamentos duradouros'],
    whatIsTitle: 'O que é a ISO 10002?',
    whatIs:
      'A ISO 10002 – Sistema de Gestão da Qualidade e Satisfação do Cliente estabelece diretrizes para o tratamento de reclamações de clientes, garantindo um processo estruturado, transparente e eficaz, com foco na melhoria contínua e no aumento da satisfação do cliente.',
    benefitsTitle: 'Por que implementar?',
    benefits: [
      'Demonstra compromisso com o cliente',
      'Melhora a comunicação e o relacionamento',
      'Aumenta a satisfação e a fidelização',
      'Identifica causas de insatisfação e evita recorrências',
      'Contribui para a melhoria de produtos e serviços',
      'Fortalece a imagem e a credibilidade da empresa',
      'Gera vantagem competitiva no mercado',
    ],
    stepsTitle: 'Como a Strategic Manager pode ajudar?',
    steps: defaultSteps,
    closing: { title: 'Reclamações bem tratadas são oportunidades de evolução!', text: 'Estratégia | Conhecimento | Resultados.' },
  },
  {
    slug: 'iso-14001',
    code: 'ISO 14001',
    name: 'Gestão Ambiental',
    icon: 'leaf',
    seoTitle: 'ISO 14001 — Sistema de Gestão Ambiental',
    seoDescription:
      'Implante a ISO 14001: controle impactos ambientais, cumpra a legislação, reduza desperdícios e fortaleça a imagem da sua empresa.',
    eyebrow: 'Sustentabilidade hoje, competitividade sempre!',
    title: 'ISO 14001 — Sistema de Gestão Ambiental',
    subtitle: 'Mais que cumprir requisitos, é assumir um compromisso com o presente e as futuras gerações.',
    slogans: ['Ambiente preservado. Processos mais eficientes. Negócios mais sustentáveis.'],
    highlights: ['Conformidade legal', 'Prevenção de riscos', 'Redução de custos', 'Imagem institucional fortalecida', 'Contribuição para um futuro mais sustentável'],
    whatIsTitle: 'O que é a ISO 14001?',
    whatIs:
      'A ISO 14001 é uma norma internacional que estabelece os requisitos para um Sistema de Gestão Ambiental, auxiliando as empresas a identificar, controlar e reduzir seus impactos ambientais, promovendo o uso sustentável de recursos e o atendimento à legislação aplicável.',
    benefitsTitle: 'Por que implementar?',
    benefits: [
      'Demonstra responsabilidade socioambiental',
      'Auxilia no cumprimento da legislação ambiental',
      'Reduz desperdícios e custos operacionais',
      'Minimiza riscos de multas e sanções',
      'Fortalece a imagem da empresa no mercado',
      'Atende às exigências de clientes e parceiros',
      'Contribui para um planeta mais sustentável',
    ],
    stepsTitle: 'Como a Strategic Manager pode ajudar?',
    steps: ['Diagnóstico ambiental da situação atual', ...defaultSteps.slice(1)],
    closing: { title: 'Pequenas atitudes hoje, grandes resultados amanhã.', text: 'Gestão ambiental com estratégia e resultados.' },
  },
  {
    slug: 'iso-37001',
    code: 'ISO 37001',
    name: 'Gestão Antissuborno',
    icon: 'scale',
    seoTitle: 'ISO 37001 — Sistema de Gestão Antissuborno',
    seoDescription:
      'Implante a ISO 37001 e fortaleça a cultura de ética, transparência e conformidade, prevenindo riscos de suborno e corrupção.',
    eyebrow: 'Integridade gera confiança e fortalece negócios!',
    title: 'ISO 37001 — Sistema de Gestão Antissuborno',
    subtitle: 'Mais integridade, menos riscos, mais valor para o seu negócio.',
    description:
      'Implante uma cultura de ética e conformidade, previna a corrupção e fortaleça a reputação da sua empresa no mercado.',
    slogans: [],
    sequence: { label: 'Valores em destaque', items: ['Ética', 'Transparência', 'Conformidade', 'Credibilidade', 'Resultados sustentáveis'] },
    highlights: ['Prevenção de riscos', 'Conformidade legal', 'Maior confiança de stakeholders', 'Vantagem competitiva', 'Negócios mais sustentáveis'],
    whatIsTitle: 'O que é a ISO 37001?',
    whatIs:
      'A ISO 37001 é uma norma internacional que estabelece requisitos para um Sistema de Gestão Antissuborno, ajudando as organizações a prevenir, detectar e responder a riscos de suborno, promovendo uma cultura de integridade, transparência e conformidade.',
    benefitsTitle: 'Principais benefícios',
    benefits: [
      'Redução do risco de corrupção e suborno',
      'Conformidade com legislações nacionais e internacionais',
      'Fortalecimento da imagem e reputação',
      'Maior transparência nos processos',
      'Ambiente de negócios mais ético e seguro',
      'Confiança de clientes, parceiros e investidores',
      'Suporte ao crescimento sustentável da empresa',
    ],
    stepsTitle: 'Como podemos ajudar?',
    steps: defaultSteps,
    closing: { title: 'Integridade abre caminhos para grandes resultados!', text: 'Gestão com ética, estratégia e resultados.' },
  },
  {
    slug: 'iso-39001',
    code: 'ISO 39001',
    name: 'Segurança Viária',
    icon: 'route',
    seoTitle: 'ISO 39001 — Sistema de Gestão de Segurança Viária',
    seoDescription:
      'Implante a ISO 39001 para prevenir acidentes, controlar riscos viários e promover uma cultura de trânsito mais seguro na sua organização.',
    eyebrow: 'Segurança no presente. Novos caminhos para o futuro!',
    title: 'ISO 39001 — Sistema de Gestão de Segurança Viária',
    subtitle: 'Mais segurança nas estradas. Mais vida em movimento. Mais resultados para o seu negócio.',
    description:
      'Ajudamos sua organização a prevenir acidentes, reduzir riscos e promover uma cultura de trânsito mais seguro e sustentável.',
    slogans: ['Pessoas, viagens, mercadorias e negócios chegando mais seguros sempre.', 'Estradas seguras movem um mundo melhor!'],
    highlights: ['Redução de acidentes', 'Proteção de vidas', 'Eficiência operacional', 'Sustentabilidade e responsabilidade social'],
    whatIsTitle: 'O que é a ISO 39001?',
    whatIs:
      'A ISO 39001 é uma norma internacional que estabelece requisitos para um Sistema de Gestão de Segurança Viária (SGSV), auxiliando as organizações a reduzir mortes e ferimentos no trânsito, controlar riscos viários e melhorar continuamente o seu desempenho em segurança viária.',
    benefitsTitle: 'Principais benefícios',
    benefits: [
      'Redução de acidentes e incidentes',
      'Preservação da vida e da integridade das pessoas',
      'Conformidade com requisitos legais e regulatórios',
      'Melhoria da eficiência operacional e redução de custos',
      'Fortalecimento da imagem e da reputação da empresa',
      'Contribuição para a sustentabilidade (ESG)',
      'Atendimento às expectativas de clientes, parceiros e sociedade',
    ],
    stepsTitle: 'Como a Strategic Manager pode ajudar?',
    steps: defaultSteps,
    closing: { title: 'Segurança viária é responsabilidade de todos!', text: 'Gestão que protege vidas e gera resultados.' },
  },
  {
    slug: 'iso-41001',
    code: 'ISO 41001',
    name: 'Facilities',
    icon: 'building',
    seoTitle: 'ISO 41001 — Sistema de Gestão de Facilities',
    seoDescription:
      'Implante a ISO 41001 e integre pessoas, infraestrutura, processos e serviços para ambientes mais eficientes, seguros e sustentáveis.',
    eyebrow: 'Mais do que estrutura, é estratégia.',
    title: 'ISO 41001 — Facilities',
    subtitle: 'Gestão estratégica para ambientes que geram resultados.',
    description: 'Ambientes bem geridos impulsionam pessoas, produtividade e o crescimento do seu negócio.',
    slogans: ['Ambientes eficientes geram negócios mais fortes!'],
    highlights: [
      'Mais eficiência operacional',
      'Redução de custos',
      'Ambientes mais seguros e saudáveis',
      'Sustentabilidade e uso consciente de recursos',
      'Maior satisfação dos usuários',
      'Suporte à estratégia do negócio',
    ],
    whatIsTitle: 'O que é a ISO 41001?',
    whatIs:
      'A ISO 41001 estabelece os requisitos para um Sistema de Gestão de Facilities, integrando pessoas, infraestrutura, processos e serviços, com foco na entrega de valor para a organização e seus usuários.',
    benefitsTitle: 'Facilities é valor em cada detalhe',
    benefits: [
      'Gestão de infraestrutura',
      'Gestão de serviços terceirizados',
      'Gestão de manutenção',
      'Gestão de espaços e ativos',
      'Gestão de saúde, segurança e meio ambiente',
      'Integração com a estratégia organizacional',
    ],
    stepsTitle: 'Com a Strategic Manager, sua empresa conquista mais do que uma certificação',
    steps: [
      'Diagnóstico da situação atual',
      'Implantação do Sistema de Gestão de Facilities',
      'Capacitação da equipe',
      'Auditoria interna e preparação para certificação',
      'Suporte contínuo e melhoria contínua',
    ],
    closing: {
      title: 'Vamos conversar?',
      text: 'Descubra como a ISO 41001 pode transformar a gestão de facilities da sua empresa. Gestão hoje. Resultados sempre.',
    },
  },
  {
    slug: 'iso-45001',
    code: 'ISO 45001',
    name: 'Saúde e Segurança Ocupacional',
    icon: 'hard-hat',
    seoTitle: 'ISO 45001 — Sistema de Gestão de Saúde e Segurança Ocupacional',
    seoDescription:
      'Implante a ISO 45001: identifique perigos, controle riscos, previna acidentes e promova ambientes de trabalho mais seguros e saudáveis.',
    eyebrow: 'Pessoas seguras, negócios mais fortes!',
    title: 'ISO 45001 — Sistema de Gestão de Saúde e Segurança Ocupacional',
    subtitle: 'Mais proteção para as pessoas. Mais continuidade para o seu negócio.',
    description:
      'Apoiamos sua organização na construção de ambientes de trabalho mais seguros, saudáveis e produtivos, reduzindo riscos e fortalecendo a sustentabilidade do seu negócio.',
    slogans: ['Prevenção é atitude. Segurança é cultura. Resultados são consequência.', 'Segurança também é resultado!'],
    highlights: ['Ambientes mais seguros', 'Redução de riscos', 'Saúde e bem-estar', 'Maior produtividade', 'Conformidade legal', 'Reputação e confiança'],
    whatIsTitle: 'O que é a ISO 45001?',
    whatIs:
      'A ISO 45001 é uma norma internacional que estabelece requisitos para um Sistema de Gestão de Saúde e Segurança Ocupacional (SSO), auxiliando as organizações a identificar perigos, avaliar e controlar riscos, prevenir acidentes e doenças ocupacionais, e promover ambientes de trabalho mais seguros e saudáveis.',
    benefitsTitle: 'Principais benefícios',
    benefits: [
      'Redução de acidentes, incidentes e afastamentos',
      'Melhoria das condições de trabalho',
      'Conformidade com requisitos legais e regulatórios',
      'Fortalecimento da cultura de segurança',
      'Engajamento e valorização das pessoas',
      'Melhoria da imagem e reputação da empresa',
      'Contribuição para a continuidade e sustentabilidade do negócio',
    ],
    stepsTitle: 'Como a Strategic Manager pode ajudar?',
    steps: defaultSteps,
    closing: { title: 'Segurança hoje, tranquilidade amanhã!', text: 'Gestão em SSO com estratégia e resultados.' },
  },
];

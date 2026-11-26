export type SpeciesOption =
  | 'Mudas de Açaí'
  | 'Mudas de Cacau'
  | 'Espécies Florestais Nativas'
  | 'Consórcio Agroflorestal'
  | 'Catálogo Completo';

export type BlogCategory = 'todos' | 'agrofloresta' | 'manejo' | 'genetica';

export interface SolutionItem {
  id: string;
  variant: 'elevated' | 'interactive';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon?: string;
  iconColorClass?: string;
  actionLabel?: string;
  quoteOption: SpeciesOption;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: string;
  align: 'left' | 'right' | 'center';
  badge?: string;
}

export interface BlogArticle {
  id: string;
  category: Exclude<BlogCategory, 'todos'>;
  categoryLabel: string;
  categoryBadgeClass: string;
  date: string;
  readTime: string;
  author: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  paragraphs: string[];
  highlights: string[];
  relatedSpecies: SpeciesOption;
}

export const IMAGES = {
  heroNurseryHands:
    'https://lh3.googleusercontent.com/aida/ALJJyrBDdSsqrilh-8S7J_zYmz1CO0ZX43ikJgsVLmAcZaciMPrAqEdzJrksprxJZzhgvJYif6oOJW_HmJiOpWTahY1pbzVxDkPPEgbiJVaMdD8w_6jR_w-dGfFMrZJDGowui2vXoeF9PtBYPYkkXguRPpKvCnuiYEcTEdGpNSv25ZjiJ-x-SGOXGIZNS45KulZIxNCqrdoWfUUsyHH-r4MlhIAZeG8O6qrKNyNLFLlWYKpRi-pBSasbpfKSNkMAASY',
  brandLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrCknfKUKfMcX9C3oanRJFWCXYrgudgWRIIySd6QQ9PRreDpAjax3TctFo6mwSHIxPjtoApjk_MYvv4mDoA1DuukkeWLs0YvdZD4y6Nea4iKX4f_u1tLoBYkdFd2vmS5CDwEddiSZc1PoaOEb5MfzoFs5OXR-_JHxoVoORbU9dJGUMM9v1JWHaI1Da9YdWoBgWQ3C2R7NPVMlxcg5Lhya3EtD3hCMMWXnwXXVHp1MqRfFYjQXdwsvj8RRlip',
  acaiSeedlings:
    'https://lh3.googleusercontent.com/aida/ALJJyrD8nvcjEieDdTTpqf3FPbHfuhPWDCFE_kMqFSX4-qIdagd3iy9bjtw6OBQn-qO6oVgO6XY3pE89FCXXWQuX94shfbkawlmJJ2X0Dc55sozGSXBsNGz0S6wIQHnJQFA2biKC-a8gENM5KWcbK8zCnPKcm3veejvBkRae-nK650Q6FeL5t9K2XTpaCsHfP4aq1LbmBBgC8e0h5beWfgTfUAlZVz82IdEufgbpFrBCRxujX0pZrTM0qxfqT-MxmdbH',
  cacauSeedlings:
    'https://lh3.googleusercontent.com/aida/ALJJyrCC5WSLRilsh1ZMSdsIhxYCWbLYkFmPqvbWEKGgaR-PmcS5CQy6MdCJQLNDSbgjscbSyia9fBmKZmP3X0BQ-vyjAl8dKLBK6kJ9Tckhk3ESSX-n55sIBqb4QdX3k6V2ylx8utNaY9G2N5Hk9HNetyRPJIcCBce08MwEPIWXhn96Ry6J8fRxFGIBJp2p-g2_jxlv2Ic1xbllecX1wi7Dkeu7Y6ktZnHGDlky6_Da_YayazENiJnLmmj1G2tjl1W2cA',
  agroforestry:
    'https://lh3.googleusercontent.com/aida/ALJJyrBzy_krSG07bNRJ9DlS4PMJnB5snN80l1U0KqSM0kVZVrs1Qbms3ziULKtzDS9egU6P-tMSAHkByDanBTSyimoiq40a2U9tKpvvp7m6Qw6y2ID-CZgs4ffHX1CiUyY87z3lcKl0VDPtP6iYBAwr75BIZIdHm7mQGIo1HVqHUfYWRHqqRwc3UOE2cw83B74TeKzFDregffLdwYF8510sTwN6XvLakRfMmzwz6L5ow3iP13H1lVcLAsxOUn8gtQ',
  fieldAssistance:
    'https://lh3.googleusercontent.com/aida/ALJJyrAqB-atB0vVwTcLlIUOl1ZN_XS1JUbapmQKbSLl2TXsMe9moAQW7vRomxrOdIaB4Lxs7ViBJTFd7hQHphUxWK6x6mg0TMJLzaDZKbKzOpsd-br5KGhZYiJ8friqolT6j2TkiHtRDVXx_CRDXfvKeL_1AAJUAMvpbM7uFYQoeCdWIf0o1HA7eJt4QBHMD50B4EMIUk6WrKYz4B9r2RzGs8yrHOPkxd3nqGPtu9f-sVFYyWEc2-Y84w4h6pnScC33yh8',
  blogSoilSpacing:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-3cvVbKZs4PwdFqA6z6qmXJ2O6U7_Q-xeqBNUUUyYuCb3GvNxOzQ6kd5mkjVSnUut2-kKgfxEEPsV0eDzDu84hEb_DzDoSjI7EqSP_vr2jx6SW3vnmo2NzehY2g9lHhPY8DvisuVkkjAyWz7bHWsjA3TeHcFbeu9AXu7TVEuRUgtMvKsnSPE674WbYJMxsdJ8sKynPQP9cEYzrmG_m2xjBk6JyEGU3-xRzGHLThF3nIeEru8UZSHRp2MHRQ',
  blogNurseryCare:
    'https://lh3.googleusercontent.com/aida/ALJJyrBmwrKMQc4gpY85MOK57-69rdMCfVpX16lBPN9vW6XQ5ktMCHNJvXJkKkla9ds9SEKIqzSXpPx0q3DyrtvR4gh1ppG1eIiyagVsvh_8Q5LBHQ474dirN5e1kz1DW61e2ARs09bNwLXJuo0ErATtbm0NZxiWnffK_pgjLpDcaOQkQbCDONNg1VriQKr61Du5wIjlovjzNVmfUGQCYUSVCg7AV0rdlU_oJnNGdfojV-hN0YZ2NVplkPpramvZqw',
  blogHarvestProsperity:
    'https://lh3.googleusercontent.com/aida/ALJJyrBpz-rnhGeqyH2Xem2PN0gbpmYPOQcvmJwK9rQD75HHcfXSZv1G2P88jqHwFhUKMzbIzYJSY2vF6dLbrVmNm9jWj8_7X2wUOIXYzQbKp-kjiyV-xLnH8fTSmMhcC7FbyKp9Tk8RAcrW2-__jnY3HL8VuUCDWxFH6zNk-tTL1MgzRZKvhUxPPX7Ig6qpXRm66EPpdBwNakl5P16foGMfGUPxbLCKwEHABiwMHTwaRKqdUruUex5HgCClGSI9v6ixTh-e1A',
} as const;

export const INSTITUTIONAL_PILLARS = [
  {
    id: 'missao',
    title: 'Missão',
    icon: 'spa',
    badgeClass: 'bg-secondary-container text-on-secondary-container',
    description:
      'Converter sementes em mudas para promover prosperidade e desenvolvimento sustentável no campo.',
  },
  {
    id: 'visao',
    title: 'Visão',
    icon: 'verified',
    badgeClass: 'bg-primary-container text-on-primary-container',
    description:
      'Produzir mudas de alta qualidade, oferecendo uma experiência única aos clientes do plantio à colheita.',
  },
  {
    id: 'valores',
    title: 'Valores',
    icon: 'handshake',
    badgeClass: 'bg-tertiary-container text-on-tertiary-container',
    description:
      'Inovação, responsabilidade, crescimento contínuo e evolução conjunta com produtores e parceiros.',
  },
] as const;

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'acai',
    variant: 'elevated',
    title: 'Mudas de Açaí',
    description: 'Padrão genético elevado para produção precoce e vigor radicular.',
    image: IMAGES.acaiSeedlings,
    imageAlt: 'Mudas de açaí selecionado em viveiro da Perene',
    quoteOption: 'Mudas de Açaí',
  },
  {
    id: 'cacau',
    variant: 'elevated',
    title: 'Mudas de Cacau',
    description: 'Seleção rigorosa para produtividade e sanidade em sistemas sombreados.',
    image: IMAGES.cacauSeedlings,
    imageAlt: 'Mudas de cacau com alta qualidade genética',
    quoteOption: 'Mudas de Cacau',
  },
  {
    id: 'nativas',
    variant: 'interactive',
    title: 'Espécies Florestais Nativas',
    description: 'Reflorestamento e recomposição',
    image: IMAGES.agroforestry,
    imageAlt: 'Espécies florestais nativas da Amazônia',
    icon: 'forest',
    iconColorClass: 'text-verde-lima',
    actionLabel: 'Consultar espécies florestais nativas',
    quoteOption: 'Espécies Florestais Nativas',
  },
  {
    id: 'consorcio',
    variant: 'elevated',
    title: 'Consórcios Agroflorestais',
    description: 'Combinação estratégica de espécies e espaçamentos por hectare.',
    image: IMAGES.agroforestry,
    imageAlt: 'Projeto agroflorestal com consórcio de frutíferas e nativas',
    quoteOption: 'Consórcio Agroflorestal',
  },
  {
    id: 'assistencia',
    variant: 'elevated',
    title: 'Assistência Técnica',
    description: 'Acompanhamento próximo desde o berçário até a implantação no campo.',
    image: IMAGES.fieldAssistance,
    imageAlt: 'Acompanhamento técnico especializado no campo',
    quoteOption: 'Consórcio Agroflorestal',
  },
  {
    id: 'entrega',
    variant: 'interactive',
    title: 'Entrega Agendada',
    description: '+20 municípios no Pará e Amapá',
    image: IMAGES.fieldAssistance,
    imageAlt: 'Entrega agendada para produtores no Pará e Amapá',
    icon: 'local_shipping',
    iconColorClass: 'text-laranja-ambar',
    actionLabel: 'Agendar entrega de mudas',
    quoteOption: 'Catálogo Completo',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: '1. Diagnóstico da Área',
    description:
      'Entendemos o perfil da sua propriedade, clima e metas de produtividade para indicar o lote ideal.',
    icon: 'travel_explore',
    align: 'left',
  },
  {
    number: '02',
    title: '2. Seleção Genética',
    description:
      'Sementes e matrizes selecionadas de açaí, cacau e nativas para garantir vigor e uniformidade.',
    icon: 'genetics',
    align: 'right',
  },
  {
    number: '03',
    title: '3. Cultivo em Berçário',
    description:
      'Manejo rigoroso de substrato, irrigação e fitossanidade para formar raízes fortes antes de ir a campo.',
    icon: 'potted_plant',
    align: 'left',
  },
  {
    number: '04',
    title: '4. Entrega Agendada',
    description:
      'Logística planejada para mais de 20 municípios no Pará e em expansão contínua para o Amapá.',
    icon: 'event_available',
    align: 'right',
  },
  {
    number: '05',
    title: '5. Acompanhamento Técnico Contínuo',
    description:
      'Orientação de espaçamento, consórcios agroflorestais e boas práticas para sua lavoura prosperar.',
    icon: 'support_agent',
    align: 'center',
    badge: '05 · Pós-Plantio',
  },
];

export const BLOG_FILTERS: { id: BlogCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'agrofloresta', label: 'Agrofloresta' },
  { id: 'manejo', label: 'Manejo' },
  { id: 'genetica', label: 'Genética' },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'artigo-consorcio',
    category: 'agrofloresta',
    categoryLabel: 'Agrofloresta',
    categoryBadgeClass: 'bg-verde-lima text-on-verde-lima',
    date: '12 Nov 2026',
    readTime: '5 min leitura',
    author: 'Equipe Técnica Perene',
    title: 'Espaçamento ideal no consórcio Açaí + Cacau',
    excerpt:
      'Como dimensionar linhas de plantio para equilibrar sombreamento natural e maximizar a rentabilidade por hectare no Pará.',
    image: IMAGES.blogSoilSpacing,
    imageAlt: 'Espaçamento em consórcio de açaí e cacau',
    paragraphs: [
      'O consórcio entre açaí e cacau é uma das combinações mais rentáveis para produtores do Pará e Amapá, pois une duas culturas de alta demanda regional e ciclos complementares.',
      'Para o plantio simultâneo, recomenda-se linhas de açaí em espaçamento 5m x 5m intercaladas com cacau em 3m x 3m nas entrelinhas, garantindo sombreamento gradual de 30% a 40% para o cacaueiro jovem.',
      'Na Perene, cada lote de mudas sai com recomendação personalizada de adubação de base e mapa de espaçamento adaptado à topografia da sua propriedade.',
    ],
    highlights: [
      'Açaí em linhas de 5m × 5m com condução de 2 a 3 perfilhos por touceira.',
      'Cacau intercalado em 3m × 3m aproveitando o sombreamento progressivo.',
      'Receita diversificada ao longo do ano com menor pressão de plantas invasoras.',
    ],
    relatedSpecies: 'Consórcio Agroflorestal',
  },
  {
    id: 'artigo-aclimatacao',
    category: 'manejo',
    categoryLabel: 'Manejo',
    categoryBadgeClass: 'bg-tertiary-container text-on-tertiary-container',
    date: '04 Nov 2026',
    readTime: '4 min leitura',
    author: 'Equipe Técnica Perene',
    title: 'Aclimatação e preparo de covas antes da chuva',
    excerpt:
      'Checklist prático para receber suas mudas com segurança e reduzir perdas nos primeiros 30 dias em campo.',
    image: IMAGES.blogNurseryCare,
    imageAlt: 'Cuidados de irrigação e aclimatação de mudas no berçário',
    paragraphs: [
      'Receber mudas vigorosas é o primeiro passo; garantir o pegamento no campo depende de uma aclimatação correta nas 48 horas seguintes à entrega agendada.',
      'Mantenha as mudas em local parcialmente sombreado e realize regas leves pela manhã e ao entardecer. Prepare covas de 40 x 40 x 40 cm com antecedência mínima de 15 dias, incorporando matéria orgânica bem curtida.',
      'Evite plantar em horários de sol pleno. Prefira o início da manhã ou final da tarde, compactando levemente o solo ao redor do torrão sem danificar as raízes.',
    ],
    highlights: [
      'Abertura e adubação das covas (40 × 40 × 40 cm) com 15 dias de antecedência.',
      'Descanso das mudas por 48h em meia-sombra após o transporte.',
      'Plantio nos períodos mais frescos do dia mantendo o colo da planta nivelado.',
    ],
    relatedSpecies: 'Mudas de Cacau',
  },
  {
    id: 'artigo-genetica',
    category: 'genetica',
    categoryLabel: 'Genética',
    categoryBadgeClass: 'bg-primary-container text-on-primary-container',
    date: '25 Out 2026',
    readTime: '6 min leitura',
    author: 'Equipe Técnica Perene',
    title: 'Por que o padrão genético define sua colheita',
    excerpt:
      'Entenda como matrizes selecionadas antecipam o início da produção e elevam a resistência a pragas regionais.',
    image: IMAGES.blogHarvestProsperity,
    imageAlt: 'Colheita de açaí e cacau de alta genética',
    paragraphs: [
      'Mudas sem procedência genética costumam apresentar desuniformidade de crescimento, atraso na entrada em produção e maior suscetibilidade a pragas e estresse hídrico.',
      'Ao trabalhar com matrizes selecionadas em berçário controlado, o produtor reduz o tempo até a primeira safra e padroniza a colheita em todo o talhão.',
      'Esse cuidado reflete diretamente na missão da Perene: converter sementes em mudas que geram prosperidade real e desenvolvimento sustentável.',
    ],
    highlights: [
      'Matrizes selecionadas reduzem variabilidade de porte e época de frutificação.',
      'Sistema radicular bem formado acelera o arranque inicial pós-plantio.',
      'Maior retorno econômico por hectare já nos primeiros ciclos produtivos.',
    ],
    relatedSpecies: 'Mudas de Açaí',
  },
];

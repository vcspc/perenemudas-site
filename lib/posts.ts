export const topicLabels = {
  plantio: "Plantio",
  agrofloresta: "Agrofloresta",
  manejo: "Manejo",
} as const;

export type BlogTopic = keyof typeof topicLabels;

export type PostPreview = {
  slug: string;
  topic: BlogTopic;
  title: string;
  description: string;
  readingTime: number;
  image: string;
  imageAlt: string;
};

type PostLink = { href: string; label: string };

type BlogPost = {
  preview: PostPreview;
  articleImageAlt: string;
  introduction: string;
  sections: readonly { title: string; paragraph: string }[];
  furtherReading: PostLink;
  nextLink: PostLink;
};

export const blogPosts: readonly BlogPost[] = [
  {
    preview: {
      slug: "planejar-plantio-de-acai",
      topic: "plantio",
      title: "O que considerar antes de plantar açaí",
      description: "Da leitura da área ao recebimento das mudas, veja o que organizar para começar.",
      readingTime: 2,
      image: "/assets/plantio.webp",
      imageAlt: "Mudas de açaí organizadas no viveiro"
    },
    articleImageAlt: "Mudas de açaí organizadas em embalagens de cultivo",
    introduction: "Antes de encomendar as mudas, reúna as informações básicas sobre a área. A disponibilidade de água, o tipo de terreno e o arranjo das linhas influenciam tanto a implantação como o manejo do açaizal nos anos seguintes.",
    sections: [
      {
        title: "Conheça a área e a disponibilidade de água",
        paragraph: "Anote o tamanho do talhão, as características do solo e os meses em que costuma chover menos. Em terra firme, a disponibilidade de água na estiagem merece atenção especial. Uma análise de solo e uma conversa sobre irrigação ajudam a preparar a área com antecedência."
      },
      {
        title: "Desenhe as linhas antes de calcular o pedido",
        paragraph: "O espaçamento depende do sistema de cultivo e das espécies que vão dividir a área. Esboce as linhas, indique os caminhos de serviço e considere o acesso para manutenção e colheita. Use a área efetivamente plantável e o arranjo acordado com a assistência técnica para calcular o número de mudas."
      },
      {
        title: "Combine a entrega com o preparo do terreno",
        paragraph: "Alinhe o recebimento com a equipe que vai plantar e com a época adequada para a propriedade. Tenha um local preparado para organizar as mudas caso o trabalho precise ser feito por etapas. Para a primeira conversa com o viveiro, leve o município, a área estimada e a data em que pretende iniciar."
      }
    ],
    furtherReading: {
      href: "https://www.infoteca.cnptia.embrapa.br/infoteca/handle/doc/1181991",
      label: "Embrapa · Preparo de área, espaçamento e plantio"
    },
    nextLink: {
      href: "/#acai",
      label: "Conheça as mudas de açaí"
    }
  },
  {
    preview: {
      slug: "cacau-em-agrofloresta",
      topic: "agrofloresta",
      title: "Como planejar o cacau em agrofloresta",
      description: "Entenda o papel da sombra e os pontos a observar ao combinar espécies.",
      readingTime: 2,
      image: "/assets/agrofloresta.webp",
      imageAlt: "Cacaueiros jovens sob árvores de sombra em um sistema agroflorestal"
    },
    articleImageAlt: "Cacaueiros jovens crescendo entre árvores de sombra",
    introduction: "Em um sistema agroflorestal, o cacaueiro divide a área com outras espécies. As plantas companheiras podem fornecer sombra, diversificar a produção e ocupar diferentes estratos. O arranjo começa pela observação do que já existe na propriedade.",
    sections: [
      {
        title: "Observe a sombra ao longo do dia",
        paragraph: "Percorra o terreno em horários diferentes e marque as áreas mais expostas. Árvores existentes podem participar do arranjo quando sua posição e suas características forem compatíveis. Considere também como o tamanho das copas vai mudar com o crescimento."
      },
      {
        title: "Separe a sombra inicial da sombra permanente",
        paragraph: "O cacaueiro jovem pode precisar de proteção enquanto as árvores do sistema se estabelecem. A bananeira é um exemplo de espécie usada para sombra temporária. Já as árvores destinadas à sombra permanente entram no desenho pensando na copa adulta e no manejo ao longo dos anos."
      },
      {
        title: "Reserve espaço para o manejo",
        paragraph: "Planeje caminhos para inspeção, poda e colheita. Considere como as espécies vão compartilhar luz, água e espaço, e faça um croqui simples com as linhas de cacau e as árvores de sombra. Esse desenho facilita a conversa com a assistência técnica antes de encomendar as mudas."
      }
    ],
    furtherReading: {
      href: "https://repositorio-dspace.agricultura.gov.br/handle/1/188",
      label: "Ministério da Agricultura · Boas práticas na lavoura cacaueira no Pará"
    },
    nextLink: {
      href: "/#assistencia",
      label: "Conheça a assistência da Perene"
    }
  },
  {
    preview: {
      slug: "recebimento-das-mudas",
      topic: "manejo",
      title: "Como receber e cuidar das mudas antes do plantio",
      description: "Prepare o local de chegada e cuide das plantas até o dia de ir a campo.",
      readingTime: 2,
      image: "/assets/manejo.webp",
      imageAlt: "Mãos segurando uma muda em saco de cultivo"
    },
    articleImageAlt: "Mãos apoiando a embalagem que protege o torrão de uma muda",
    introduction: "O intervalo entre a chegada das mudas e a ida a campo faz parte do planejamento. Combine a data de recebimento e prepare um espaço para descarregar, conferir e organizar o lote.",
    sections: [
      {
        title: "Tenha o local e a equipe prontos",
        paragraph: "Organize um ponto de descarga próximo à área de plantio, com acesso desimpedido e água disponível. Combine com o viveiro a condição de luz e a rega para as espécies que vão aguardar. Separe os lotes por espécie e mantenha as etiquetas à vista."
      },
      {
        title: "Confira e movimente as mudas com cuidado",
        paragraph: "Na chegada, confira as quantidades e observe folhas, hastes e embalagens. Ao movimentar cada unidade, apoie o recipiente pela base para preservar o torrão. Registre eventuais danos com fotos e informe a equipe do viveiro."
      },
      {
        title: "Acompanhe o lote até o plantio",
        paragraph: "Se houver espera, observe a umidade do substrato e o estado das folhas. Ajuste os cuidados conforme a orientação recebida para cada espécie. Quando o plantio for feito em etapas, leve ao talhão somente as mudas que serão usadas naquela jornada."
      }
    ],
    furtherReading: {
      href: "https://www.embrapa.br/codigo-florestal/plantio-por-mudas",
      label: "Embrapa · Plantio por mudas"
    },
    nextLink: {
      href: "/#assistencia",
      label: "Veja como a Perene acompanha seu plantio"
    }
  }
];

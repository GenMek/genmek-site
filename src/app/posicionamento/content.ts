/**
 * Conteúdo da página /posicionamento (versão revisada da copy, para comparar com /posicionamento).
 *
 * ─────────────────────────────────────────────────────────────
 *  CAMPOS A CONFIRMAR ANTES DE PUBLICAR
 *  Tudo que está `null` abaixo ainda não foi decidido e fica
 *  ESCONDIDO na página (ou aparece como "a definir", no caso dos
 *  preços). Preencha aqui e a página atualiza sozinha.
 * ─────────────────────────────────────────────────────────────
 */
export const PENDING = {
  /** Valor do plano Essencial. Ex.: "R$ 600". */
  precoEssencial: null as string | null,
  /** Confirmar R$ 1.200 e a forma de pagamento. */
  precoEstrutura: "R$ 1.200" as string | null,
  pagamento: null as string | null,
  /** Valor mensal do plano Acompanhada. Ex.: "R$ 150/mês". */
  precoAcompanhada: null as string | null,
  /** Quem paga domínio e hospedagem. Ex.: "Domínio e hospedagem por 1 ano inclusos." */
  dominioHospedagem: null as string | null,
  /** Só usar se for verdade. Ex.: "Agenda de entrega de dezembro e janeiro com vagas limitadas." */
  urgencia: null as string | null,
  /** Só o que puderem comprovar (Voucher Desenvolvedor, imprensa local, foto da plaquinha). */
  prova: null as string | null,
};

export const CTA_LABEL = "Quero meu diagnóstico grátis";

/** Mensagem do WhatsApp por origem do clique (`?origem=anuncio|visita|placa`). */
export const WHATSAPP_MSGS = {
  anuncio: "Oi! Vim pelo anúncio e quero meu diagnóstico gratuito.",
  visita: "Oi! Conheci vocês pessoalmente e quero meu diagnóstico gratuito.",
  placa: "Oi! Aproximei o celular da plaquinha de vocês e quero meu diagnóstico gratuito.",
} as const;
export const WHATSAPP_MSG = WHATSAPP_MSGS.anuncio;

export const HERO = {
  eyebrow: "Estrutura de Posicionamento GenMek",
  headlineStart: "Quando o cliente pesquisar sua empresa no Google,",
  headlineEnd: "ele precisa escolher você.",
  sub: "A GenMek cuida do seu perfil no Google, do seu site e da plaquinha de avaliação no balcão. Você é encontrado, passa confiança e recebe mais avaliações de quem já comprou.",
  micro: "Resposta rápida pelo WhatsApp. Sem compromisso.",
  /** Resumo de 30 segundos. */
  trust: [
    "Perfil no Google completo: endereço, horário, fotos e botões de ligar e chamar.",
    "Site profissional com botão de WhatsApp.",
    "Plaquinha NFC no balcão: o cliente avalia você no Google em segundos.",
  ],
};

export const PROBLEM = {
  title:
    "Você faz um bom trabalho. Mas o cliente consegue ver isso antes de falar com você?",
  intro:
    "Antes de ligar, mandar mensagem ou visitar sua empresa, o cliente pesquisa.",
  question: "E o que ele encontra?",
  findings: [
    "Apenas uma rede social, com posts antigos.",
    "Um site desatualizado, ou nenhum.",
    "Horário e endereço diferentes em cada lugar.",
    "Um concorrente com aparência mais profissional.",
  ],
  outcome:
    "Ele não conclui que o seu serviço é ruim. Ele só passa para o próximo da lista. E você nunca fica sabendo que perdeu a venda.",
  turn: ["Não é falta de qualidade.", "É falta de posicionamento."],
  test: {
    title: "Faça o teste agora",
    intro: "Pesquise o nome da sua empresa no Google, aqui, com a gente.",
    questions: [
      "Aparece um perfil com seu endereço e horário certos?",
      "Tem fotos recentes?",
      "Tem avaliações recentes?",
      "Tem um site que abre rápido no celular?",
      "Tem um botão para chamar no WhatsApp?",
    ],
    outcome: 'Cada "não" é um cliente que pode estar indo para o concorrente.',
  },
  calc: {
    title: "A conta é sua",
    q1: "Quanto vale um cliente novo para você?",
    q2: "Quantos você acha que deixa de atender por mês porque não te encontram ou não confiam?",
    outcome: "É isso que a falta de posicionamento custa.",
  },
};

export const SOLUTION = {
  title:
    "Uma estrutura completa para sua empresa ser encontrada, passar confiança e ser escolhida.",
  text: "Posicionar não é ter mais um perfil. É fazer cada ponto de contato dizer a mesma coisa: sua empresa é profissional e confiável. A GenMek monta esse caminho inteiro, do momento em que o cliente pesquisa até o momento em que ele fala com você.",
  changeLabel: "O que muda:",
  pillars: [
    {
      title: "Perfil no Google, completo e organizado",
      lead: "Endereço, horários, contato, serviços e fotos corretos, com botões diretos para ligar e chamar.",
      change: "o cliente da região encontra você e confia mais no que vê.",
      points: [] as string[],
    },
    {
      title: "Site profissional, feito sob medida",
      lead: "Seu endereço próprio na internet, com a cara da sua empresa, botão de WhatsApp, mapa e fotos do seu espaço.",
      change: "quem pesquisa entende rápido por que escolher você e fala com você em poucos toques.",
      points: [] as string[],
    },
    {
      title: "Plaquinha NFC com QR Code",
      lead: "No balcão, o cliente aproxima o celular (ou lê o QR Code) e deixa a avaliação no Google em segundos, sem baixar nada. Ela é oferecida a todos os clientes.",
      change: "mais avaliações reais, e mais confiança para o próximo cliente que pesquisar você.",
      points: [] as string[],
    },
  ],
  flowTitle: "Como os três se conectam",
  flow: [
    "O cliente pesquisa sua empresa e encontra um perfil completo.",
    "Ele visita seu site e entende por que escolher você.",
    "Ele fala com você com poucos toques.",
    "Depois do atendimento, a plaquinha ajuda a transformar a experiência em avaliação para o próximo cliente.",
  ],
};

export const PROCESS = {
  title: "Um processo claro, do diagnóstico ao acompanhamento.",
  steps: [
    {
      name: "Diagnóstico",
      text: "Analisamos como sua empresa aparece hoje. Sem compromisso.",
    },
    {
      name: "Planejamento",
      text: "Definimos a mensagem, o site e o que precisa estar no perfil.",
    },
    {
      name: "Construção",
      text: "Montamos o site, ajustamos o perfil e preparamos a plaquinha.",
    },
    {
      name: "Lançamento",
      text: "Colocamos tudo no ar e conferimos cada ponto com você.",
    },
    {
      name: "Acompanhamento (opcional)",
      text: "Seguimos cuidando, se você quiser.",
    },
  ],
  deadline: "No ar em até 7 dias úteis, depois da entrada e do recebimento de todo o material.",
  needs: "O que precisamos de você: logo, fotos, horários e serviços. A gente diz exatamente o que enviar.",
};

export const AUDIENCE = {
  title: "Essa estrutura é para você se...",
  yes: [
    "Sua empresa atende clientes de Campo Grande e região.",
    "Seus clientes pesquisam antes de decidir.",
    "Hoje você depende só de indicação ou de uma rede social.",
    "Seu site é antigo, ou você ainda não tem um.",
    "Você quer parecer tão profissional quanto realmente é.",
  ],
  noTitle: "Pode não ser para você se...",
  no: [
    "Você não consegue enviar fotos e informações da sua empresa. Sem isso, não conseguimos montar.",
    "Você quer garantia de resultado. Não prometemos isso, e desconfie de quem promete.",
  ],
};

export const WHY = {
  title: "Uma estrutura feita para a sua empresa.",
  items: [
    { name: "Feita para a sua empresa.", text: "Pensada para o seu negócio, sem template pronto." },
    {
      name: "Rápido e moderno.",
      text: "Site rápido, pensado para levar o cliente a falar com você.",
    },
    { name: "Empresa local.", text: "Somos de Campo Grande, MS." },
  ],
};

export const OFFER = {
  title: "Escolha como começar.",
  plans: [
    {
      name: "Essencial",
      tag: "Para ser encontrado",
      items: [
        "Diagnóstico do que aparece hoje",
        "Perfil da Empresa no Google",
        "1 plaquinha NFC com QR Code",
      ],
      cta: "Quero Essencial",
      featured: false,
    },
    {
      name: "Estrutura",
      tag: "A estrutura completa",
      items: [
        "Tudo do Essencial",
        "Site profissional com botão de WhatsApp",
        "Revisão do perfil depois de 30 dias",
      ],
      cta: "Quero Estrutura",
      featured: true,
    },
    {
      name: "Acompanhada",
      tag: "Para manter tudo em dia",
      items: [
        "Tudo da Estrutura",
        "Acompanhamento mensal do perfil e do site",
        "Valor mensal combinado com você",
      ],
      cta: "Quero Acompanhada",
      featured: false,
    },
  ],
  allPlans: [
    { icon: "card", title: "Até 10x", text: "sem juros no cartão" },
    { icon: "percent", title: "10% de desconto", text: "para pagamentos à vista" },
    { icon: "clock", title: "Até 7 dias úteis", text: "para entregar" },
    { icon: "refresh", title: "2 rodadas", text: "de ajustes no site" },
    ...(PENDING.dominioHospedagem
      ? [{ icon: "globe", title: "Domínio e hospedagem", text: PENDING.dominioHospedagem }]
      : []),
  ] as { icon: "card" | "percent" | "clock" | "refresh" | "globe"; title: string; text: string }[],
  allPlansLabel: "Pagamento e entrega",
  calc: "Faça a conta: se um cliente novo vale quanto para você, quantos precisam chegar para a Estrutura se pagar?",
  micro: "Resposta rápida pelo WhatsApp.",
};

type Faq = { q: string; a: string | null };

export const FAQ: Faq[] = [
  {
    q: "O que exatamente está incluso?",
    a: "Depende da opção. Na Estrutura completa: perfil no Google ajustado, site profissional sob medida e plaquinha NFC com QR Code.",
  },
  {
    q: "Preciso entender de tecnologia?",
    a: "Não. A gente diz o que precisa, cuida da parte técnica e entrega tudo funcionando.",
  },
  {
    q: "Como funciona a plaquinha?",
    a: "O cliente aproxima o celular (NFC) ou lê o QR Code e cai direto na tela de avaliação da sua empresa no Google. Fica no balcão e é oferecida a todos os clientes, sem brinde e sem escolher quem avalia.",
  },
  {
    q: "O diagnóstico gratuito tem compromisso?",
    a: "Nenhum. Mostramos como sua empresa aparece hoje e o que pode melhorar. Você decide depois.",
  },
  {
    q: "Vocês garantem que vou vender mais?",
    a: "Não. Ninguém pode garantir isso. A gente cuida do que depende de nós: deixar você mais fácil de achar, mais confiável e com o caminho curto até a sua conversa.",
  },
  {
    q: "Vocês garantem que vou aparecer em primeiro no Google?",
    a: "Não. Ninguém controla essa posição. Deixamos seu perfil completo e organizado e facilitamos as avaliações.",
  },
  {
    q: "Em quanto tempo fica pronto?",
    a: "Em até 7 dias úteis depois da entrada e do recebimento de todo o material.",
  },
  {
    q: "Depois de pronto, vocês continuam acompanhando?",
    a: "Só se você quiser. A opção Acompanhada inclui acompanhamento mensal, com valor combinado antes.",
  },
  {
    q: "Quem paga domínio e hospedagem?",
    a: PENDING.dominioHospedagem,
  },
];

export const FINAL = {
  title: "Quando o cliente pesquisar sua empresa, seja a escolha.",
  text: "Peça seu diagnóstico gratuito e descubra o que pode melhorar na sua presença digital. Resposta rápida pelo WhatsApp.",
  secondary: "Fale com a GenMek no WhatsApp",
};

export const FOOTER = {
  location: "Campo Grande, MS",
  email: "contato@genmek.com.br",
};

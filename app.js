const PROJECTS = [
  {
    id: "boletim-inteligente",
    title: "Boletim Inteligente 2026",
    category: "educacao-dados",
    categoryLabel: "Educação & Dados",
    projectType: "Aplicação Web (PWA)",
    isDemo: false,
    natureLabel: "Projeto Real · Em Produção",
    natureShort: "Projeto Real",
    status: "Em Produção",
    whatIs:
      "Aplicativo web real para estudantes acompanharem notas, metas bimestrais e frequência escolar a partir do boletim em PDF.",
    tagline:
      "Dashboard web instalável (PWA) para acompanhamento de notas e frequência escolar, com leitura automática de boletim em PDF e painel analítico.",
    description:
      "Aplicação web real criada para simplificar o acompanhamento escolar no dia a dia. Lê diretamente no navegador o PDF oficial do Boletim Escolar ou planilhas Excel, sem expor dados a servidores externos, e oferece simulador de notas e controle de frequência.",
    highlights: [
      "Leitura automática do PDF oficial do Boletim Escolar direto na memória do navegador",
      "Acompanhamento de metas por disciplina e simulador interativo do 4º bimestre",
      "Monitoramento de frequência escolar (mínimo 75% e critérios do Pé-de-Meia 80%)",
      "Integrado a modelo analítico Power BI com relatórios completos"
    ],
    techStack: ["PWA", "JavaScript", "PDF.js (Local)", "SheetJS / Excel", "Power BI"],
    architecture:
      "Construído como Progressive Web App (PWA) com processamento 100% client-side no navegador. Isso garante resposta imediata e privacidade total, pois os documentos escolares não precisam trafegar para bancos externos.",
    creationSteps: [
      "Extração e normalização automática de tabelas do boletim oficial em PDF e planilhas Excel direto no navegador.",
      "Motor de cálculo de médias, pontuação restante para aprovação e alertas automáticos de frequência mínima.",
      "Empacotamento como PWA instalável no celular ou computador com suporte offline e integração analítica com Power BI."
    ],
    specs: {
      "Classificação": "Educação & Dados (PWA)",
      "Natureza": "Projeto Real em Uso Contínuo",
      "Processamento": "100% Local no Navegador",
      "Entradas Suportadas": "PDF Oficial & Planilhas Excel",
      "Instalação": "Web + PWA Instalável",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Este é um projeto real funcionando em produção: acesse a aplicação, importe um boletim em PDF ou planilha e teste o simulador de notas.",
    previewImage: "./previews/boletim-inteligente.webp",
    previewAlt: "Tela inicial do site Boletim Inteligente 2026",
    liveUrl: "https://boletim-inteligente-2026.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "semente-da-multiplicacao",
    title: "Semente da Multiplicação",
    category: "site-institucional",
    categoryLabel: "Site Institucional",
    projectType: "Site Institucional",
    isDemo: false,
    natureLabel: "Projeto Real · Em Produção",
    natureShort: "Projeto Real",
    status: "Em Produção",
    whatIs:
      "Site institucional oficial da Igreja Evangélica Semente da Multiplicação para divulgar história, agenda de eventos, missões e locais.",
    tagline:
      "Site institucional e portal comunitário completo para conectar membros, visitantes, eventos, projetos missionários e locais de encontro.",
    description:
      "Plataforma institucional oficial desenvolvida para a Igreja Evangélica Semente da Multiplicação, reunindo história da comunidade, agenda de eventos, projetos missionários, galeria de memórias e informações de localização com atualização dinâmica via Firebase.",
    highlights: [
      "Páginas institucionais dedicadas para História, Eventos, Missões, Cantata e Locais",
      "Atualização dinâmica de conteúdos e agenda integrada ao Cloud Firestore",
      "Navegação leve, acessível e responsiva para celulares e computadores",
      "Publicado em produção oficial com carregamento rápido na Vercel"
    ],
    techStack: ["HTML5 & CSS3", "JavaScript", "Firebase", "Cloud Firestore", "Vercel"],
    architecture:
      "Arquitetura institucional multi-páginas com separação clara entre conteúdo fixo (identidade e história) e dados dinâmicos alimentados em tempo real pelo Firebase Cloud Firestore.",
    creationSteps: [
      "Estruturação editorial institucional focada em clareza para visitantes e membros em dispositivos móveis.",
      "Integração com Cloud Firestore para leitura dinâmica de programação de eventos, missões e registros.",
      "Otimização de carregamento, rotas limpas e publicação contínua em produção na Vercel."
    ],
    specs: {
      "Classificação": "Site Institucional",
      "Natureza": "Projeto Real em Uso Contínuo",
      "Camada Front-end": "HTML5, CSS3 & JavaScript",
      "Banco em Nuvem": "Firebase Cloud Firestore",
      "Seções": "História, Eventos, Missões, Cantata e Locais",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Este é um site institucional real no ar: navegue pelas páginas reais de História, Agenda de Eventos, Missões e Locais de Encontro.",
    previewImage: "./previews/semente-da-multiplicacao.webp",
    previewAlt: "Tela inicial do site institucional Semente da Multiplicação",
    liveUrl: "https://semente-site.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "churrascaria-digital",
    title: "Churrascaria Digital — Fogo & Brasa",
    category: "web-negocios",
    categoryLabel: "Sistemas & Negócios",
    projectType: "Sistema Multi-Tenant · PDV & Delivery",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Sistema completo para churrascarias com cardápio digital, delivery, fila da cozinha (KDS), mapa de mesas, caixa e editor de panfletos.",
    tagline:
      "Demonstração multi-tenant para churrascarias: Delivery, Retirada, Salão, Rodízio, KDS da Cozinha, Caixa e Editor de Panfletos.",
    description:
      "Sistema full-stack em Next.js, TypeScript e Supabase construído em arquitetura multi-tenant com isolamento por restaurante, controle de acesso (RBAC) de 7 perfis, cálculo de pedidos no servidor, integração WhatsApp, reservas, frente de caixa, estoque, CRM (LGPD) e exportação de panfletos em PNG.",
    highlights: [
      "Cardápio digital, carrinho persistente, checkout com ViaCEP, zonas de entrega e resumo no WhatsApp",
      "Operação em tempo real com gestão de pedidos, fila da cozinha (KDS) e notificações",
      "Salão com mapa de mesas, comandas, QR Code validado no servidor, rodízio e reservas",
      "Caixa, controle de estoque, CRM com consentimento LGPD, relatórios e editor de panfletos PNG"
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Zod"],
    architecture:
      "Construído em Next.js App Router com TypeScript estrito, validação de dados com Zod no servidor e banco PostgreSQL no Supabase com Row Level Security (RLS) isolando cada restaurante por tenant.",
    creationSteps: [
      "Modelagem multi-tenant e RBAC com 7 perfis operacionais (cliente, garçom, cozinha KDS, caixa, gerente, estoque e admin).",
      "Implementação de regras de pedido e cálculo de taxas no servidor integradas a ViaCEP e WhatsApp.",
      "Validação automatizada de fluxos críticos com TypeScript, Vitest e testes E2E no Playwright."
    ],
    specs: {
      "Classificação": "Sistemas & Negócios (Gastronomia / PDV)",
      "Natureza": "Demo Interativa Navegável",
      "Framework": "Next.js 15 + React 19 + TypeScript",
      "Banco & Auth": "Supabase (PostgreSQL + RLS)",
      "Qualidade & Testes": "Zod, Vitest & Playwright",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Modo Demonstração: monte um pedido no cardápio, consulte entrega por CEP e explore os fluxos operacionais de salão e cozinha.",
    previewImage: "./previews/churrascaria-digital.webp",
    previewAlt: "Tela inicial da demo Churrascaria Digital — Fogo & Brasa",
    liveUrl: "https://churrascaria-digital.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "brasa-e-corte",
    title: "Brasa & Corte — Gastronomia na Brasa",
    category: "web-negocios",
    categoryLabel: "Sistemas & Negócios",
    projectType: "Site Editorial & Cardápio Digital",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Vitrine gastronômica premium com cardápio filtrável, carrinho em tempo real, busca automática de CEP e painel administrativo.",
    tagline:
      "Demonstração de site gastronômico editorial e cardápio digital interativo com busca automática por CEP, carrinho e painel admin.",
    description:
      "MVP web em Next.js, TypeScript, Tailwind CSS e Supabase com design editorial escuro, galeria em mosaico com lightbox, filtro por categorias via URL, autopreenchimento de endereço por CEP (ViaCEP/BrasilAPI) e painel administrativo protegido por RLS.",
    highlights: [
      "Design editorial escuro com tipografia Playfair Display e galeria interativa com lightbox",
      "Cardápio digital com filtros por categoria sincronizados na URL, busca e carrinho persistente",
      "Busca automática de endereço por CEP com redundância entre ViaCEP e BrasilAPI",
      "Painel administrativo completo com Supabase Auth, RLS e fallback demonstrativo"
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "WhatsApp"],
    architecture:
      "Front-end em Next.js e Tailwind CSS com estado de carrinho persistido no navegador, filtros compartilháveis via query string e camada administrativa protegida por Supabase Auth e RLS.",
    creationSteps: [
      "Criação do sistema visual editorial escuro com mosaico fotográfico e modal lightbox.",
      "Integração com APIs públicas de CEP (ViaCEP com fallback BrasilAPI) para agilizar o checkout.",
      "Construção do painel de gestão de itens e pedidos com camada demonstrativa resiliente."
    ],
    specs: {
      "Classificação": "Sistemas & Negócios (Cardápio Digital)",
      "Natureza": "Demo Interativa Navegável",
      "Framework": "Next.js + TypeScript + Tailwind CSS",
      "Integrações": "ViaCEP, BrasilAPI & WhatsApp",
      "Segurança": "Supabase Auth + Row Level Security",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Modo Demonstração: filtre pratos, abra a galeria em tela cheia e digite qualquer CEP no carrinho para ver o autopreenchimento.",
    previewImage: "./previews/brasa-e-corte.webp",
    previewAlt: "Tela inicial da demo Brasa & Corte — Gastronomia na Brasa",
    liveUrl: "https://brasa-e-corte.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "quadra-lab",
    title: "Quadra Lab Enterprise",
    category: "esportes",
    categoryLabel: "Esportes",
    projectType: "Plataforma Tática · Vôlei",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Prancheta tática digital, validador das 6 rotações oficiais (FIVB) e placar eletrônico para treinadores e analistas de vôlei.",
    tagline:
      "Demonstração de plataforma web para análise tática, controle de rodízio e placar eletrônico em tempo real para comissões técnicas.",
    description:
      "Sistema web completo para treinadores e analistas de voleibol, reunindo prancheta tática vetorial, validação automática das 6 rotações oficiais, gestão de elenco e placar eletrônico com registro rápido de estatísticas durante a partida.",
    highlights: [
      "Prancheta tática interativa com trajetórias, zonas da quadra e posições oficiais",
      "Validação automática das 6 rotações (P1–P6) conforme regras de posicionamento FIVB",
      "Placar eletrônico com cronômetro de tempo técnico e registro rápido de scout",
      "Interface ágil em React 19 + Vite publicada na Vercel"
    ],
    techStack: ["React", "TypeScript", "Tailwind CSS", "Firebase", "Supabase"],
    architecture:
      "Aplicação SPA em React 19, TypeScript e Vite com motor geométrico vetorial em SVG para simulação de jogadas e regras determinísticas de verificação das rotações P1–P6.",
    creationSteps: [
      "Implementação da quadra vetorial interativa com movimentação de atletas e traçado de trajetórias.",
      "Codificação das regras oficiais de rotação e sobreposição do vôlei para validação instantânea.",
      "Criação do módulo de placar de jogo e registro de fundamentos com transições suaves."
    ],
    specs: {
      "Classificação": "Esportes (Análise Tática)",
      "Natureza": "Demo Interativa Navegável",
      "Stack Principal": "React 19 + TypeScript + Vite",
      "Estilização & UI": "Tailwind CSS + Motion + Lucide",
      "Back-end / Sync": "Express / Firebase / Supabase",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Modo Demonstração: arraste jogadores na quadra tática, alterne as rotações P1 a P6 e controle o placar ao vivo.",
    previewImage: "./previews/quadra-lab.webp",
    previewAlt: "Tela inicial da demo Quadra Lab Enterprise",
    liveUrl: "https://quadra-lab.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "sua-odontologia",
    title: "Sua Odontologia — Agenda & Site Clínico",
    category: "web-negocios",
    categoryLabel: "Sistemas & Negócios",
    projectType: "Site Clínico & Agenda Online",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Site clínico personalizável ao vivo para dentistas, com vitrine de tratamentos, corpo clínico, agenda sem conflitos e painel.",
    tagline:
      "Demonstração de site odontológico editorial e sistema de agendamento personalizável ao vivo para clínicas e dentistas.",
    description:
      "Site completo e agenda online para clínicas odontológicas. Permite ao dentista colocar o nome da sua clínica, cor e procedimentos em tempo real, enquanto oferece aos pacientes informações sobre tratamentos, corpo clínico (CRO), estrutura, FAQ, agendamento sem conflito e painel da clínica.",
    highlights: [
      "Personalização ao vivo: o dentista testa o site com o nome e cor da própria clínica",
      "Seções clínicas completas: Tratamentos com filtro, Corpo Clínico (CRO), Estrutura e FAQ",
      "Agendamento em tempo real com bloqueio de horários ocupados e comprovante no WhatsApp",
      "Painel da clínica com controle de pacientes agendados e faturamento previsto"
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "WhatsApp"],
    architecture:
      "Desenvolvido em Next.js 16 + React 19, TypeScript e Tailwind CSS 4 com validação Zod e sistema de tematização dinâmica que aplica marca e paleta do visitante em tempo real.",
    creationSteps: [
      "Criação da barra superior de customização ao vivo para que clínicas visualizem sua própria marca no site.",
      "Implementação do fluxo de agendamento validado com bloqueio de choque de horários e envio ao WhatsApp.",
      "Construção das seções clínicas e do painel gerencial com resumo de atendimentos e receita prevista."
    ],
    specs: {
      "Classificação": "Sistemas & Negócios (Saúde / Agenda)",
      "Natureza": "Demo Interativa Navegável",
      "Framework": "Next.js 16 + React 19 + TypeScript",
      "Estilização": "Tailwind CSS 4",
      "Validação & Fluxo": "Zod + Integração WhatsApp",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Modo Demonstração: digite o nome da sua clínica no topo da página, troque a cor principal e simule uma consulta na agenda.",
    previewImage: "./previews/sua-odontologia.webp",
    previewAlt: "Tela inicial da demo Sua Odontologia",
    liveUrl: "https://joeloliveira-odonto.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "sua-barbearia",
    title: "Sua Barbearia — Agenda & Clube Mensal",
    category: "web-negocios",
    categoryLabel: "Sistemas & Negócios",
    projectType: "Agenda Online & Clube Mensal",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Site e sistema de reservas para barbearias com escolha de barbeiro, planos de clube mensal e personalização de marca ao vivo.",
    tagline:
      "Demonstração de site e sistema de agendamento online para barbearias com clube de assinatura e personalização em tempo real.",
    description:
      "MVP voltado para barbearias e visagismo. Permite ao dono testar o site com o nome e cor da sua barbearia, exibindo serviços com contexto, Clube Mensal, escolha de barbeiro, reserva sem conflito de horário e painel da barbearia.",
    highlights: [
      "Personalização ao vivo com o nome, cor e serviços da sua barbearia",
      "Vitrine de Clube Mensal (planos Corte Ilimitado e Corte + Barba) e filtros por serviço",
      "Agenda com escolha de barbeiro, bloqueio de horários e confirmação no WhatsApp",
      "Painel administrativo com controle de clientes e faturamento previsto"
    ],
    techStack: ["HTML5 & CSS3", "JavaScript", "WhatsApp", "Vercel"],
    architecture:
      "Aplicação front-end sem frameworks pesados, baseada em JavaScript modular, variáveis CSS dinâmicas para troca instantânea de identidade visual e persistência em LocalStorage.",
    creationSteps: [
      "Design editorial de alto contraste com galeria dedicada a cortes, barba e ambiente.",
      "Barra interativa de personalização alterando marca, cores e textos via CSS Custom Properties.",
      "Motor de agendamento local com filtro por barbeiro, prevenção de conflito e link formatado para WhatsApp."
    ],
    specs: {
      "Classificação": "Sistemas & Negócios (Barbearia / Agenda)",
      "Natureza": "Demo Interativa Navegável",
      "Stack": "HTML5 + CSS3 + JavaScript Vanilla",
      "Persistência": "LocalStorage (Modo Demonstração)",
      "Integrações": "Confirmação formatada para WhatsApp",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Modo Demonstração: escreva o nome de uma barbearia na barra superior, escolha um barbeiro e agende um horário de teste.",
    previewImage: "./previews/sua-barbearia.webp",
    previewAlt: "Tela inicial da demo Sua Barbearia",
    liveUrl: "https://joeloliveira-barbearia.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "crm-caixa",
    title: "Sua Empresa — CRM, ROI & Fluxo de Caixa",
    category: "web-negocios",
    categoryLabel: "Sistemas & Negócios",
    projectType: "Sistema CRM & Fluxo de Caixa",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Painel executivo para PMEs integrando funil de vendas Kanban, cálculo de ROI, ranking de vendedores e fluxo de caixa.",
    tagline:
      "Demonstração de painel executivo integrado de Funil de Vendas (CRM), ROI, ranking de vendedores, perdas e Fluxo de Caixa.",
    description:
      "Sistema comercial e financeiro completo para PMEs. Mostra em tempo real quem entrou, quem vendeu, quem não fechou (com motivo da perda), ROI sobre marketing, Lucro Líquido ou Prejuízo, Ticket Médio e extrato completo com exportação para Excel (CSV).",
    highlights: [
      "Funil Kanban de 5 etapas com lançamento automático no Fluxo de Caixa ao fechar venda",
      "Ranking de desempenho por vendedor, lista de perdas e cálculo automático de ROI",
      "Indicador automático de Lucro Líquido, Prejuízo e Ticket Médio no período",
      "Personalização ao vivo com nome e cor da empresa + exportação de extrato CSV"
    ],
    techStack: ["HTML5 & CSS3", "JavaScript", "Vercel"],
    architecture:
      "Interface executiva orientada a estado em JavaScript puro, conectando as movimentações do funil Kanban aos cálculos financeiros de entrada, saída, ROI e exportação CSV.",
    creationSteps: [
      "Construção do quadro Kanban comercial com transição entre etapas e registro de motivos de perda.",
      "Integração automática de negócios ganhos com o livro-caixa e métricas de retorno sobre marketing.",
      "Implementação de gráficos dinâmicos, customização da empresa ao vivo e exportação de relatórios CSV."
    ],
    specs: {
      "Classificação": "Sistemas & Negócios (CRM & Financeiro)",
      "Natureza": "Demo Interativa Navegável",
      "Stack": "HTML5 + CSS3 + JavaScript Vanilla",
      "Módulos": "Kanban CRM, ROI, Ranking & Fluxo de Caixa",
      "Exportação": "Planilha CSV compatível com Excel",
      "Hospedagem": "Vercel"
    },
    testHint:
      "Modo Demonstração: personalize o painel com sua empresa, avance um lead no funil e veja o fluxo de caixa atualizar na hora.",
    previewImage: "./previews/crm-caixa.webp",
    previewAlt: "Tela inicial da demo Sua Empresa — CRM, ROI & Fluxo de Caixa",
    liveUrl: "https://joeloliveira-crm.vercel.app",
    urlLabel: "Online"
  },
  {
    id: "auren",
    title: "AUREN — Moradia & Arquitetura",
    category: "site-institucional",
    categoryLabel: "Site Institucional",
    projectType: "Vitrine Imobiliária · Editorial",
    isDemo: true,
    natureLabel: "Demo Interativa",
    natureShort: "Demo",
    status: "Demo Online",
    whatIs:
      "Site institucional para catálogo de apartamentos simples e casas de médio padrão em São Paulo e Grande SP, com galerias fotográficas completas por ambiente e mapa.",
    tagline:
      "Demonstração de portal imobiliário em estética editorial clara com 8 unidades, filtros em tempo real, galerias de 7 fotos por imóvel e mapa interativo.",
    description:
      "Plataforma imobiliária em Next.js 16, TypeScript, Tailwind CSS e Leaflet dedicada a apartamentos compactos e casas de padrão médio em bairros residenciais de São Paulo, Santo André, São Bernardo do Campo e Osasco. Reúne fichas objetivas, galerias sequenciais de 7 fotografias por cômodo com lightbox em tela cheia, filtros sincronizados na URL e mapa interativo.",
    highlights: [
      "Catálogo com 8 imóveis de padrão médio (apartamentos, casas térreas e sobrados) e 56 fotografias autorais em 16:9",
      "Filtros combináveis por busca, tipologia, bairro, faixa de valor e metragem mínima",
      "Galeria interativa por cômodo com miniaturas, teclado e visualização ampliada em tela cheia",
      "Mapa interativo com Leaflet cobrindo 8 bairros da capital e Grande SP e formulário consultivo de visita"
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Leaflet", "Vercel"],
    architecture:
      "Construído em Next.js App Router com geração estática (SSG) para todas as páginas do catálogo e dos 8 imóveis, tipagem estrita em TypeScript, animações leves com Framer Motion e componente de mapa Leaflet carregado dinamicamente apenas no cliente.",
    creationSteps: [
      "Definição da identidade editorial clara em marfim, oliva e dourado metálico (#D4AF37) focada em clareza para imóveis de médio padrão.",
      "Modelagem tipada do catálogo e produção sequencial de ensaios fotográficos em 16:9 coerentes cômodo a cômodo.",
      "Implementação dos filtros, galeria com lightbox, mapa interativo e publicação contínua no domínio auren-imoveis.vercel.app."
    ],
    specs: {
      "Classificação": "Site Institucional (Imobiliário)",
      "Natureza": "Demo Interativa Navegável",
      "Framework": "Next.js 16 + React 19 + TypeScript",
      "Estilização & UX": "Tailwind CSS + Framer Motion",
      "Mapa & Rotas": "Leaflet + 15 Rotas Estáticas (SSG)",
      "Hospedagem": "Vercel (auren-imoveis.vercel.app)"
    },
    testHint:
      "Modo Demonstração: filtre por tipologia, região ou preço, alterne para o modo Mapa ou navegue pelas 7 fotos de cada imóvel.",
    previewImage: "./previews/auren.webp",
    previewAlt: "Tela inicial do site institucional AUREN — Moradia & Arquitetura",
    liveUrl: "https://auren-imoveis.vercel.app",
    urlLabel: "Online"
  }
];

const HERO_ARCH_LAYERS = {
  ui: {
    title: "01 · Interface Responsiva & UX",
    desc: "Layouts construídos em abordagem mobile-first com tipografia fluida (clamp), grids adaptativos, foco visível e feedback imediato em cada clique ou toque.",
    tags: ["HTML5 Semântico", "CSS Grid / Flexbox", "Tailwind CSS", "Mobile-First"]
  },
  logic: {
    title: "02 · Estado, Regras & Validação",
    desc: "Separação clara entre apresentação e regra de negócio: bloqueio de choque de horários, validação de formulários com Zod e cálculos confiáveis de notas, ROI e pedidos.",
    tags: ["TypeScript", "React 19", "JavaScript ES+", "Zod"]
  },
  data: {
    title: "03 · Dados, Nuvem & Integrações",
    desc: "Persistência escolhida sob medida para cada caso: processamento local (PWA/PDF), Cloud Firestore em tempo real, PostgreSQL com RLS no Supabase e APIs como ViaCEP e WhatsApp.",
    tags: ["Supabase RLS", "Cloud Firestore", "PWA Local", "ViaCEP / WhatsApp"]
  },
  deploy: {
    title: "04 · Segurança, Testes & Publicação",
    desc: "Isolamento por perfil (RBAC/RLS), proteção de dados privados direto no cliente quando necessário, testes automatizados e publicação contínua com HTTPS na Vercel.",
    tags: ["RBAC & RLS", "Vitest & Playwright", "Git CI/CD", "Vercel Edge"]
  }
};

const PROCESS_STAGES = {
  discover: {
    badge: "FASE 01 • LEVANTAMENTO",
    title: "Diagnóstico do negócio & classificação",
    desc: "Antes da primeira linha de código, definimos se o objetivo pede um site institucional, uma vitrine de conversão, um sistema de agenda ou um painel operacional completo.",
    cols: [
      { label: "ESCOPO", value: "Site vs Sistema" },
      { label: "USUÁRIO", value: "Fluxo Mobile" },
      { label: "OBJETIVO", value: "Uso Real" }
    ],
    checklist: [
      "Mapeamento das telas essenciais e ações principais do usuário",
      "Definição clara de quem opera o painel vs quem visita o site",
      "Escolha do modelo de dados (local, nuvem ou multi-tenant)"
    ]
  },
  architect: {
    badge: "FASE 02 • ARQUITETURA",
    title: "Escolha da stack & estrutura de dados",
    desc: "Cada projeto usa apenas a complexidade necessária: sites leves usam HTML/CSS/JS ou Firebase; sistemas multiusuário usam Next.js, TypeScript e Supabase com RLS.",
    cols: [
      { label: "FRONT-END", value: "Next / React / JS" },
      { label: "DADOS", value: "SQL / Firestore" },
      { label: "SEGURANÇA", value: "RLS & RBAC" }
    ],
    checklist: [
      "Modelagem de tabelas, permissões por perfil e regras de integridade",
      "Padronização de tokens visuais para responsividade de 320px a 4K",
      "Planejamento de integrações externas (CEP, WhatsApp, PDF local)"
    ]
  },
  build: {
    badge: "FASE 03 • ENGENHARIA",
    title: "Construção modular & interatividade",
    desc: "Implementação da interface, validações de entrada, estados de carregamento, feedback visual instantâneo e persistência confiável.",
    cols: [
      { label: "TIPAGEM", value: "TS / Zod" },
      { label: "ESTADO", value: "Reativo" },
      { label: "REDE", value: "APIs & Fallbacks" }
    ],
    checklist: [
      "Componentes reutilizáveis, acessíveis por teclado e leitores de tela",
      "Fallback inteligente quando APIs externas ou modo demo estão ativos",
      "Validação rigorosa de cálculos de preço, notas, estoque e horários"
    ]
  },
  ship: {
    badge: "FASE 04 • PRODUÇÃO",
    title: "Verificação responsiva & deploy Vercel",
    desc: "Revisão completa em telas móveis e desktop, verificação de performance, proteção contra quebras de layout e publicação contínua online.",
    cols: [
      { label: "TESTES", value: "Unit & E2E" },
      { label: "PERFORMANCE", value: "WebP & Cache" },
      { label: "DEPLOY", value: "Vercel HTTPS" }
    ],
    checklist: [
      "Checagem de layout em celulares estreitos, tablets e monitores largos",
      "Otimização de imagens em WebP e carregamento assíncrono de dados",
      "Separação transparente entre projetos reais em uso e demos interativas"
    ]
  }
};

const TECH_DETAILS = {
  "Next.js": {
    role: "Framework Full-Stack & App Router",
    desc: "Usado nos sistemas mais robustos para unir rotas rápidas, renderização otimizada, Server Actions e organização escalável entre site público e painel admin."
  },
  React: {
    role: "Interfaces Reativas & Componentizadas",
    desc: "Base das aplicações interativas com atualização instantânea de carrinhos, quadras táticas, formulários multi-etapas e painéis gerenciais."
  },
  TypeScript: {
    role: "Segurança de Tipos & Previsibilidade",
    desc: "Garante contratos bem definidos entre telas, regras de cálculo financeiro, permissões de usuário e respostas de banco de dados."
  },
  JavaScript: {
    role: "Velocidade Pura no Navegador",
    desc: "Aplicado em projetos ultraleves sem dependências pesadas, controlando personalização ao vivo, leitura de PDF local e interações instantâneas."
  },
  Supabase: {
    role: "PostgreSQL, Auth & Row Level Security",
    desc: "Gerencia autenticação, armazenamento e isolamento de dados por restaurante/empresa diretamente no banco de dados via políticas RLS."
  },
  Firebase: {
    role: "Cloud Firestore em Tempo Real",
    desc: "Mantém o site institucional Semente da Multiplicação e módulos em nuvem sincronizados com atualização dinâmica de eventos e conteúdos."
  },
  "Tailwind CSS": {
    role: "Design System Utilitário Responsivo",
    desc: "Acelera a criação de interfaces consistentes, escuras ou editoriais, com adaptação precisa para celulares, tablets e desktops."
  },
  PWA: {
    role: "App Instalável & Processamento Local",
    desc: "No Boletim Inteligente 2026, permite instalar o sistema no celular e ler PDFs/planilhas diretamente na memória do navegador, sem enviar dados para fora."
  },
  WhatsApp: {
    role: "Integrações Práticas para Negócios",
    desc: "Conexão direta com ViaCEP/BrasilAPI para endereço automático e geração de resumos de pedido ou agendamento prontos para o WhatsApp."
  },
  Zod: {
    role: "Validação Estrita de Dados",
    desc: "Valida formulários, agendamentos e pedidos antes do processamento, impedindo entradas inválidas ou conflitos de horário."
  }
};

// DOM REFERENCES
const gridEl = document.getElementById("projects-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const natureButtons = document.querySelectorAll(".nature-btn");
const searchInput = document.getElementById("project-search");
const searchClear = document.getElementById("search-clear");
const activeFilterBar = document.getElementById("active-filter-bar");
const activeFilterSummary = document.getElementById("active-filter-summary");
const resetAllFiltersBtn = document.getElementById("reset-all-filters");

const modal = document.getElementById("project-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
const modalClose = document.getElementById("modal-close");
const modalBadges = document.getElementById("modal-badges");
const modalTitle = document.getElementById("modal-title");
const modalTagline = document.getElementById("modal-tagline");
const modalPreviewWrap = document.getElementById("modal-preview-wrap");
const modalPreviewImg = document.getElementById("modal-preview-img");
const modalNatureCallout = document.getElementById("modal-nature-callout");
const modalDescription = document.getElementById("modal-description");
const modalFeatures = document.getElementById("modal-features");
const modalTechList = document.getElementById("modal-tech-list");
const modalArchitecture = document.getElementById("modal-architecture");
const modalCreationSteps = document.getElementById("modal-creation-steps");
const modalSpecsGrid = document.getElementById("modal-specs-grid");
const modalPrevBtn = document.getElementById("modal-prev-btn");
const modalNextBtn = document.getElementById("modal-next-btn");
const modalLiveWrap = document.getElementById("modal-live-wrap");
const modalLiveLink = document.getElementById("modal-live-link");
const modalTabs = document.querySelectorAll(".modal-tab");
const modalPanels = document.querySelectorAll(".modal-tab-panel");

let activeCategory = "all";
let activeNature = "all";
let searchQuery = "";
let currentFilteredProjects = [...PROJECTS];
let currentModalProjectId = null;
let lastFocusedElement = null;
const expandedArchCards = new Set();

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getFilteredProjects() {
  const q = searchQuery.trim().toLowerCase();
  return PROJECTS.filter((project) => {
    const matchesCat = activeCategory === "all" || project.category === activeCategory;
    const matchesNature =
      activeNature === "all" ||
      (activeNature === "real" && !project.isDemo) ||
      (activeNature === "demo" && project.isDemo);

    if (!matchesCat || !matchesNature) return false;
    if (!q) return true;

    const searchable = [
      project.title,
      project.categoryLabel,
      project.projectType,
      project.natureLabel,
      project.whatIs,
      project.tagline,
      project.description,
      project.architecture,
      ...project.techStack,
      ...project.highlights
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(q);
  });
}

function updateCounts() {
  const categoryCounts = {
    all: PROJECTS.length,
    "site-institucional": PROJECTS.filter((p) => p.category === "site-institucional").length,
    "web-negocios": PROJECTS.filter((p) => p.category === "web-negocios").length,
    "educacao-dados": PROJECTS.filter((p) => p.category === "educacao-dados").length,
    esportes: PROJECTS.filter((p) => p.category === "esportes").length
  };

  document.querySelectorAll("[data-count-for]").forEach((el) => {
    const key = el.dataset.countFor;
    if (key in categoryCounts) {
      el.textContent = String(categoryCounts[key]);
    }
  });
}

function syncFilterUI() {
  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === activeCategory;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  natureButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nature === activeNature);
  });

  if (searchClear) {
    searchClear.classList.toggle("hidden", !searchQuery.trim());
  }

  const hasFilters = activeCategory !== "all" || activeNature !== "all" || searchQuery.trim() !== "";
  if (activeFilterBar && activeFilterSummary) {
    if (hasFilters) {
      const parts = [];
      if (activeNature === "real") parts.push("Apenas Projetos Reais");
      if (activeNature === "demo") parts.push("Apenas Demos Interativas");
      if (activeCategory !== "all") {
        const activeBtn = document.querySelector(`.filter-btn[data-filter="${activeCategory}"]`);
        if (activeBtn) {
          parts.push(`Classificação: ${activeBtn.childNodes[0].textContent.trim()}`);
        }
      }
      if (searchQuery.trim()) parts.push(`Busca: "${searchQuery.trim()}"`);

      activeFilterSummary.textContent = `Exibindo ${currentFilteredProjects.length} de ${PROJECTS.length} projetos (${parts.join(" • ")})`;
      activeFilterBar.classList.remove("hidden");
    } else {
      activeFilterBar.classList.add("hidden");
    }
  }
}

function getCardLayout(idx, total) {
  if (total === 1) return "wide";
  if (total >= 3 && idx === 0) return "featured";
  if (total >= 3 && (idx === 1 || idx === 2)) return "compact-split";
  if (total > 3 && (total - 3) % 2 === 1 && idx === total - 1) return "wide";
  return "standard";
}

function buildPreviewHtml(project, layout) {
  const frameClass =
    layout === "compact-split"
      ? "card-mini-visual"
      : layout === "wide"
        ? "card-preview is-wide-shot"
        : layout === "standard"
          ? "card-preview is-thumb"
          : "card-preview";

  return `
    <div class="${frameClass}">
      <span class="preview-type-pill">${escapeHtml(project.projectType)}</span>
      <img
        src="${escapeHtml(project.previewImage)}"
        alt="${escapeHtml(project.previewAlt || `Tela inicial do projeto ${project.title}`)}"
        class="site-preview-img"
        decoding="async"
      />
    </div>
  `;
}

function buildCardInfoHtml(project, numLabel) {
  const natureClass = project.isDemo ? "demo" : "real";
  const isArchOpen = expandedArchCards.has(project.id);

  const techHtml = project.techStack
    .slice(0, 4)
    .map(
      (tech) =>
        `<button type="button" class="card-tech-chip" data-tech-filter="${escapeHtml(tech)}" title="Filtrar projetos com ${escapeHtml(tech)}">${escapeHtml(tech)}</button>`
    )
    .join("");

  const stepsHtml = project.creationSteps
    .map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");

  return `
    <div class="card-top">
      <span class="card-category">${numLabel} / ${escapeHtml(project.categoryLabel)}</span>
      <span class="nature-badge ${natureClass}">
        <span class="nature-dot ${natureClass}" aria-hidden="true"></span>
        ${escapeHtml(project.natureLabel)}
      </span>
    </div>
    <h3 class="card-title">${escapeHtml(project.title)}</h3>
    <p class="card-what-is">${escapeHtml(project.whatIs)}</p>
    <p class="card-tagline">${escapeHtml(project.tagline)}</p>
    <div class="card-tech-row">${techHtml}</div>
    <div class="card-arch-drawer ${isArchOpen ? "" : "hidden"}" id="arch-drawer-${escapeHtml(project.id)}">
      <h4>Como foi criado</h4>
      <p>${escapeHtml(project.architecture)}</p>
      <ul>${stepsHtml}</ul>
    </div>
  `;
}

function buildCardFooterHtml(project, displayHost) {
  const isArchOpen = expandedArchCards.has(project.id);
  return `
    <div class="card-footer">
      <a
        href="${escapeHtml(project.liveUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="card-visit-link"
      >
        ${escapeHtml(displayHost)} <span aria-hidden="true">↗</span>
      </a>
      <div class="card-actions">
        <button
          type="button"
          class="card-arch-btn"
          aria-expanded="${isArchOpen}"
          aria-controls="arch-drawer-${escapeHtml(project.id)}"
        >
          ${isArchOpen ? "Ocultar dados ▴" : "Como foi criado ▾"}
        </button>
        <button type="button" class="card-details-btn">Raio-X Técnico</button>
      </div>
    </div>
  `;
}

function renderProjects() {
  currentFilteredProjects = getFilteredProjects();
  syncFilterUI();
  gridEl.innerHTML = "";

  if (!currentFilteredProjects.length) {
    gridEl.innerHTML = `
      <div class="empty-projects">
        <h3>Nenhum projeto encontrado para este filtro</h3>
        <p>Tente limpar os filtros ativos ou buscar por outra tecnologia (como Next.js, Firebase, Supabase ou PWA).</p>
        <button type="button" class="btn btn-accent" id="empty-reset-btn">Mostrar todos os projetos</button>
      </div>
    `;
    const emptyReset = document.getElementById("empty-reset-btn");
    if (emptyReset) {
      emptyReset.addEventListener("click", resetAllFilters);
    }
    return;
  }

  currentFilteredProjects.forEach((project, idx) => {
    const card = document.createElement("article");
    const layout = getCardLayout(idx, currentFilteredProjects.length);
    const displayHost = project.liveUrl.replace(/^https?:\/\//, "");
    const numLabel = String(idx + 1).padStart(2, "0");

    const previewHtml = buildPreviewHtml(project, layout);
    const infoHtml = buildCardInfoHtml(project, numLabel);
    const footerHtml = buildCardFooterHtml(project, displayHost);

    const classes = ["project-card"];
    if (layout !== "standard") classes.push(`is-${layout}`);
    if (!project.isDemo) classes.push("is-real-card");
    card.className = classes.join(" ");

    if (layout === "compact-split") {
      card.innerHTML = `
        <div class="compact-split-body">
          ${previewHtml}
          <div class="compact-split-info">${infoHtml}</div>
        </div>
        ${footerHtml}
      `;
    } else if (layout === "wide") {
      card.innerHTML = `
        <div class="wide-card-body">
          ${previewHtml}
          <div class="wide-card-content">
            <div>${infoHtml}</div>
            ${footerHtml}
          </div>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div>
          ${previewHtml}
          ${infoHtml}
        </div>
        ${footerHtml}
      `;
    }

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
    });

    card.querySelector(".card-visit-link").addEventListener("click", (event) => {
      event.stopPropagation();
    });

    card.querySelectorAll(".card-tech-chip").forEach((chip) => {
      chip.addEventListener("click", (event) => {
        event.stopPropagation();
        const tech = chip.dataset.techFilter || "";
        const normalized = tech.replace(/\s*\(.*?\)/g, "");
        searchQuery = normalized;
        if (searchInput) searchInput.value = normalized;
        activeCategory = "all";
        activeNature = "all";
        renderProjects();
      });
    });

    const archBtn = card.querySelector(".card-arch-btn");
    const archDrawer = card.querySelector(".card-arch-drawer");
    archBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const willOpen = archDrawer.classList.contains("hidden");
      if (willOpen) {
        expandedArchCards.add(project.id);
        archDrawer.classList.remove("hidden");
        archBtn.setAttribute("aria-expanded", "true");
        archBtn.textContent = "Ocultar dados ▴";
      } else {
        expandedArchCards.delete(project.id);
        archDrawer.classList.add("hidden");
        archBtn.setAttribute("aria-expanded", "false");
        archBtn.textContent = "Como foi criado ▾";
      }
    });

    card.querySelector(".card-details-btn").addEventListener("click", (event) => {
      event.stopPropagation();
      openModal(project);
    });

    card.addEventListener("click", () => openModal(project));
    gridEl.appendChild(card);
  });
}

function resetAllFilters() {
  activeCategory = "all";
  activeNature = "all";
  searchQuery = "";
  if (searchInput) searchInput.value = "";
  renderProjects();
}

function setModalTab(tabKey) {
  modalTabs.forEach((tab) => {
    const active = tab.dataset.modalTab === tabKey;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  modalPanels.forEach((panel) => {
    const active = panel.dataset.modalPanel === tabKey;
    panel.classList.toggle("active", active);
    panel.hidden = !active;
  });
}

function openModal(project, initialTab = "overview") {
  lastFocusedElement = document.activeElement;
  currentModalProjectId = project.id;

  const natureBadgeClass = project.isDemo ? "badge badge-demo" : "badge badge-live";
  modalBadges.innerHTML = `
    <span class="${natureBadgeClass}">${escapeHtml(project.natureLabel)}</span>
    <span class="badge">${escapeHtml(project.categoryLabel)}</span>
    <span class="badge">${escapeHtml(project.projectType)}</span>
  `;

  modalTitle.textContent = project.title;
  modalTagline.textContent = project.whatIs;

  if (project.previewImage && modalPreviewWrap && modalPreviewImg) {
    modalPreviewImg.src = project.previewImage;
    modalPreviewImg.alt = project.previewAlt || `Tela inicial do projeto ${project.title}`;
    modalPreviewWrap.classList.remove("hidden");
  } else if (modalPreviewWrap) {
    modalPreviewWrap.classList.add("hidden");
  }

  if (modalNatureCallout) {
    modalNatureCallout.className = `modal-nature-callout ${project.isDemo ? "is-demo" : "is-real"}`;
    modalNatureCallout.innerHTML = `
      <strong>${project.isDemo ? "Demonstração Interativa:" : "Projeto Real em Produção:"}</strong>
      ${escapeHtml(project.testHint)}
    `;
  }

  modalDescription.textContent = project.description;
  modalFeatures.innerHTML = project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  if (modalTechList) {
    modalTechList.innerHTML = project.techStack
      .map((tech) => `<span class="modal-tech-pill">${escapeHtml(tech)}</span>`)
      .join("");
  }

  if (modalArchitecture) {
    modalArchitecture.textContent = project.architecture;
  }

  if (modalCreationSteps) {
    modalCreationSteps.innerHTML = project.creationSteps
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join("");
  }

  if (modalSpecsGrid) {
    modalSpecsGrid.innerHTML = Object.entries(project.specs)
      .map(
        ([label, val]) => `
        <div class="spec-card">
          <span class="spec-label">${escapeHtml(label)}</span>
          <span class="spec-value">${escapeHtml(val)}</span>
        </div>
      `
      )
      .join("");
  }

  if (project.liveUrl) {
    modalLiveLink.href = project.liveUrl;
    modalLiveLink.textContent = project.isDemo
      ? `Testar Demo (${project.liveUrl.replace(/^https?:\/\//, "")}) ↗`
      : `Abrir Site Real (${project.liveUrl.replace(/^https?:\/\//, "")}) ↗`;
    modalLiveWrap.classList.remove("hidden");
  } else {
    modalLiveWrap.classList.add("hidden");
  }

  setModalTab(initialTab);
  modal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  modalClose.focus();
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function cycleModalProject(direction) {
  const pool = currentFilteredProjects.length ? currentFilteredProjects : PROJECTS;
  const idx = pool.findIndex((p) => p.id === currentModalProjectId);
  if (idx === -1) return;
  const nextIdx = (idx + direction + pool.length) % pool.length;
  openModal(pool[nextIdx]);
}

// FILTER & TOOLBAR EVENTS
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.filter;
    renderProjects();
  });
});

natureButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeNature = btn.dataset.nature;
    renderProjects();
  });
});

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProjects();
  });
}

if (searchClear) {
  searchClear.addEventListener("click", () => {
    searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderProjects();
  });
}

if (resetAllFiltersBtn) {
  resetAllFiltersBtn.addEventListener("click", resetAllFilters);
}

// MODAL EVENTS
modalTabs.forEach((tab) => {
  tab.addEventListener("click", () => setModalTab(tab.dataset.modalTab));
});

if (modalPrevBtn) modalPrevBtn.addEventListener("click", () => cycleModalProject(-1));
if (modalNextBtn) modalNextBtn.addEventListener("click", () => cycleModalProject(1));
modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

// HERO INTERACTIVE EXPLORER
const heroTabBtns = document.querySelectorAll("[data-hero-tab]");
const heroPanels = document.querySelectorAll("[data-hero-panel]");
const archLayerBtns = document.querySelectorAll("[data-arch]");
const archDetailBox = document.getElementById("arch-detail-box");
const heroSpotlightBox = document.getElementById("hero-spotlight-box");
let spotlightIdx = 0;

function renderArchLayer(key) {
  const info = HERO_ARCH_LAYERS[key];
  if (!info || !archDetailBox) return;
  archDetailBox.innerHTML = `
    <h3 class="arch-detail-title">${escapeHtml(info.title)}</h3>
    <p class="arch-detail-desc">${escapeHtml(info.desc)}</p>
    <div class="arch-detail-tags">
      ${info.tags.map((t) => `<span class="mini-chip">${escapeHtml(t)}</span>`).join("")}
    </div>
  `;
}

function renderHeroSpotlight() {
  if (!heroSpotlightBox) return;
  const proj = PROJECTS[spotlightIdx];
  const natureClass = proj.isDemo ? "demo" : "real";
  heroSpotlightBox.innerHTML = `
    <div class="spotlight-top">
      <span class="nature-badge ${natureClass}">
        <span class="nature-dot ${natureClass}" aria-hidden="true"></span>
        ${escapeHtml(proj.natureLabel)}
      </span>
      <div class="spotlight-controls">
        <button type="button" class="spotlight-nav-btn" id="spot-prev" aria-label="Projeto anterior">←</button>
        <button type="button" class="spotlight-nav-btn" id="spot-next" aria-label="Próximo projeto">→</button>
      </div>
    </div>
    <div class="spotlight-thumb">
      <img src="${escapeHtml(proj.previewImage)}" alt="${escapeHtml(proj.previewAlt)}" />
    </div>
    <h3 class="spotlight-title">${escapeHtml(proj.title)}</h3>
    <p class="spotlight-what">${escapeHtml(proj.whatIs)}</p>
    <div class="spotlight-actions">
      <span class="mini-chip">${escapeHtml(proj.categoryLabel)}</span>
      <button type="button" class="btn btn-accent spotlight-open-btn" id="spot-open-modal">
        Ver como foi criado ↗
      </button>
    </div>
  `;

  document.getElementById("spot-prev").addEventListener("click", () => {
    spotlightIdx = (spotlightIdx - 1 + PROJECTS.length) % PROJECTS.length;
    renderHeroSpotlight();
  });
  document.getElementById("spot-next").addEventListener("click", () => {
    spotlightIdx = (spotlightIdx + 1) % PROJECTS.length;
    renderHeroSpotlight();
  });
  document.getElementById("spot-open-modal").addEventListener("click", () => {
    openModal(proj, "creation");
  });
}

heroTabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.heroTab;
    heroTabBtns.forEach((b) => {
      const isSelected = b.dataset.heroTab === target;
      b.classList.toggle("active", isSelected);
      b.setAttribute("aria-selected", String(isSelected));
    });
    heroPanels.forEach((panel) => {
      const active = panel.dataset.heroPanel === target;
      panel.classList.toggle("active", active);
      panel.hidden = !active;
    });
  });
});

archLayerBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    archLayerBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderArchLayer(btn.dataset.arch);
  });
});

// HERO QUICK JUMPS & CAPABILITY FILTER SHORTCUTS
function jumpToPortfolioFilter({ category = "all", nature = "all" }) {
  activeCategory = category;
  activeNature = nature;
  renderProjects();
  const portfolioEl = document.getElementById("portfolio");
  if (portfolioEl) {
    portfolioEl.scrollIntoView({ behavior: "smooth" });
  }
}

const heroFilterRealBtn = document.getElementById("hero-filter-real-btn");
if (heroFilterRealBtn) {
  heroFilterRealBtn.addEventListener("click", () => jumpToPortfolioFilter({ nature: "real" }));
}

document.querySelectorAll("[data-jump-nature]").forEach((btn) => {
  btn.addEventListener("click", () => jumpToPortfolioFilter({ nature: btn.dataset.jumpNature }));
});

document.querySelectorAll("[data-cap-filter]").forEach((card) => {
  card.addEventListener("click", () => jumpToPortfolioFilter({ category: card.dataset.capFilter }));
});

// INTERACTIVE PROCESS PIPELINE
const processPreviewCard = document.getElementById("process-preview-card");
const stepButtons = document.querySelectorAll(".step-item[data-step]");

function renderProcessStage(stepKey) {
  const stage = PROCESS_STAGES[stepKey];
  if (!stage || !processPreviewCard) return;

  processPreviewCard.innerHTML = `
    <div class="preview-header">
      <span>• Workspace do projeto</span>
      <span class="preview-live">• ${escapeHtml(stage.badge)}</span>
    </div>
    <h3 class="preview-stage-title">${escapeHtml(stage.title)}</h3>
    <p class="preview-stage-desc">${escapeHtml(stage.desc)}</p>
    <div class="preview-cols">
      ${stage.cols
        .map(
          (col) => `
        <div class="preview-mini">
          <span>${escapeHtml(col.label)}</span>
          <strong>${escapeHtml(col.value)}</strong>
        </div>
      `
        )
        .join("")}
    </div>
    <ul class="preview-checklist">
      ${stage.checklist
        .map((item) => `<li><span class="preview-check" aria-hidden="true">✓</span><span>${escapeHtml(item)}</span></li>`)
        .join("")}
    </ul>
  `;
}

stepButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.step;
    stepButtons.forEach((b) => {
      const active = b.dataset.step === key;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    renderProcessStage(key);
  });
});

// INTERACTIVE TECH STACK SPOTLIGHT
const techPills = document.querySelectorAll(".tech-pill[data-tech]");
const techSpotlight = document.getElementById("tech-spotlight");

function renderTechSpotlight(techName) {
  if (!techSpotlight) return;
  const meta = TECH_DETAILS[techName] || {
    role: "Tecnologia Aplicada",
    desc: "Empregada em produção e demonstrações interativas do portfólio."
  };

  const matchingProjects = PROJECTS.filter((p) =>
    p.techStack.some((t) => t.toLowerCase().includes(techName.toLowerCase()))
  );

  const projectButtonsHtml = matchingProjects
    .map(
      (p) => `
      <button type="button" class="tech-proj-chip" data-open-id="${escapeHtml(p.id)}">
        <span class="nature-dot ${p.isDemo ? "demo" : "real"}" aria-hidden="true"></span>
        ${escapeHtml(p.title)}
      </button>
    `
    )
    .join("");

  techSpotlight.innerHTML = `
    <div class="tech-spotlight-head">
      <strong>${escapeHtml(techName)}</strong>
      <span class="tech-spotlight-role">${escapeHtml(meta.role)}</span>
    </div>
    <p class="tech-spotlight-desc">${escapeHtml(meta.desc)}</p>
    <div class="tech-project-links">
      ${projectButtonsHtml || '<span class="mini-chip">Integrado em módulos auxiliares</span>'}
    </div>
  `;

  techSpotlight.querySelectorAll("[data-open-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const proj = PROJECTS.find((p) => p.id === btn.dataset.openId);
      if (proj) openModal(proj, "creation");
    });
  });
}

techPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const tech = pill.dataset.tech;
    techPills.forEach((p) => {
      const active = p.dataset.tech === tech;
      p.classList.toggle("active", active);
      p.setAttribute("aria-selected", String(active));
    });
    renderTechSpotlight(tech);
  });
});

// INTERACTIVE CONTACT BUILDER & COPY EMAIL
const topicChips = document.querySelectorAll(".topic-chip[data-topic]");
const ctaEmailLink = document.getElementById("cta-email-link");
const ctaPrimaryBtn = document.getElementById("cta-primary-btn");
const copyEmailBtn = document.getElementById("copy-email-btn");
const EMAIL_ADDR = "joel.jfo.oliveira@gmail.com";

topicChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const topic = chip.dataset.topic;
    topicChips.forEach((c) => c.classList.toggle("active", c === chip));
    const subject = encodeURIComponent(`Orçamento - ${topic}`);
    const body = encodeURIComponent(
      `Olá Joel! Vi seu portfólio e gostaria de conversar sobre um projeto de ${topic}.`
    );
    const mailtoHref = `mailto:${EMAIL_ADDR}?subject=${subject}&body=${body}`;
    if (ctaEmailLink) ctaEmailLink.href = mailtoHref;
    if (ctaPrimaryBtn) {
      ctaPrimaryBtn.href = mailtoHref;
      ctaPrimaryBtn.innerHTML = `Orçar ${escapeHtml(topic)} <span aria-hidden="true">↗</span>`;
    }
  });
});

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDR);
      copyEmailBtn.textContent = "Copiado ✓";
      copyEmailBtn.classList.add("copied");
      setTimeout(() => {
        copyEmailBtn.textContent = "Copiar e-mail";
        copyEmailBtn.classList.remove("copied");
      }, 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDR}`;
    }
  });
}

// MOBILE NAVIGATION & KEYBOARD SHORTCUTS
const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");

function toggleMobileMenu(forceClose = false) {
  if (!menuToggle || !mobileNav) return;
  const isOpen = forceClose ? false : !document.body.classList.contains("menu-open");

  if (isOpen) {
    document.body.classList.add("menu-open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu de navegação");
    mobileNav.setAttribute("aria-hidden", "false");
  } else {
    document.body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    mobileNav.setAttribute("aria-hidden", "true");
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => toggleMobileMenu());
}

document.querySelectorAll(".mobile-nav-link, .mobile-nav-cta").forEach((link) => {
  link.addEventListener("click", () => toggleMobileMenu(true));
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 960 && document.body.classList.contains("menu-open")) {
    toggleMobileMenu(true);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!modal.classList.contains("hidden")) {
      closeModal();
    } else if (document.body.classList.contains("menu-open")) {
      toggleMobileMenu(true);
    }
  } else if (!modal.classList.contains("hidden")) {
    if (event.key === "ArrowLeft") cycleModalProject(-1);
    if (event.key === "ArrowRight") cycleModalProject(1);
  }
});

// SCROLL PROGRESS & SECTION SCROLL-SPY
const scrollProgressEl = document.getElementById("scroll-progress");
const spySections = ["inicio", "portfolio", "processo", "stack", "contato"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgressEl && maxScroll > 0) {
    const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
    scrollProgressEl.style.transform = `scaleX(${ratio})`;
  }

  let currentId = "inicio";
  const offset = 150;
  for (const sec of spySections) {
    if (sec.offsetTop - offset <= scrollTop) {
      currentId = sec.id;
    }
  }

  document.querySelectorAll("[data-section]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.section === currentId);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });

// SUBTLE REVEAL ANIMATION
function initScrollReveal() {
  if (!("IntersectionObserver" in window)) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const targets = document.querySelectorAll(".section .container");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  targets.forEach((el) => {
    el.classList.add("reveal-target");
    observer.observe(el);
  });
}

// GITHUB LANGUAGE METRICS
const GITHUB_USER = "joeloliveira123";
const GITHUB_CACHE_KEY = "jo_github_lang_metrics_v1";
const GITHUB_CACHE_TTL_MS = 60 * 60 * 1000;

const LANG_COLORS = {
  TypeScript: "#3B82F6",
  HTML: "#60A5FA",
  JavaScript: "#38BDF8",
  CSS: "#2563EB",
  Python: "#22D3EE",
  Outros: "#475569"
};

const GITHUB_LANG_FALLBACK = {
  repoCount: 11,
  languages: [
    { name: "TypeScript", percent: 43.4 },
    { name: "HTML", percent: 26.9 },
    { name: "JavaScript", percent: 13.1 },
    { name: "CSS", percent: 11.4 },
    { name: "Python", percent: 4.8 }
  ]
};

function renderGitHubMetrics(metrics) {
  const container = document.getElementById("github-metrics");
  if (!container) return;

  const barHtml = metrics.languages
    .map((lang) => {
      const color = LANG_COLORS[lang.name] || LANG_COLORS.Outros;
      return `<span class="lang-segment" style="width: ${lang.percent}%; background: ${color};" title="${escapeHtml(lang.name)}: ${lang.percent}%"></span>`;
    })
    .join("");

  const legendHtml = metrics.languages
    .map((lang) => {
      const color = LANG_COLORS[lang.name] || LANG_COLORS.Outros;
      return `
        <span class="lang-item">
          <span class="lang-swatch" style="background: ${color};"></span>
          <strong>${escapeHtml(lang.name)}</strong> ${lang.percent.toFixed(1).replace(".", ",")}%
        </span>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="gh-metrics-head">
      <span>GITHUB • ${metrics.repoCount} REPOSITÓRIOS</span>
      <a href="https://github.com/${GITHUB_USER}" target="_blank" rel="noopener noreferrer">@${GITHUB_USER} ↗</a>
    </div>
    <div class="lang-bar" role="img" aria-label="Distribuição de linguagens no GitHub">${barHtml}</div>
    <div class="lang-legend">${legendHtml}</div>
  `;
}

async function loadGitHubMetrics() {
  renderGitHubMetrics(GITHUB_LANG_FALLBACK);

  try {
    const cachedRaw = localStorage.getItem(GITHUB_CACHE_KEY);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (Date.now() - cached.timestamp < GITHUB_CACHE_TTL_MS && cached.data?.languages?.length) {
        renderGitHubMetrics(cached.data);
        return;
      }
    }

    const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100`);
    if (!reposRes.ok) return;
    const repos = (await reposRes.json()).filter((r) => !r.fork);
    if (!repos.length) return;

    const langResponses = await Promise.all(
      repos.map((r) => fetch(r.languages_url).then((res) => (res.ok ? res.json() : {})))
    );

    const totals = {};
    langResponses.forEach((langs) => {
      Object.entries(langs).forEach(([name, bytes]) => {
        totals[name] = (totals[name] || 0) + bytes;
      });
    });

    const sum = Object.values(totals).reduce((acc, v) => acc + v, 0);
    if (!sum) return;

    const languages = Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, bytes]) => ({
        name,
        percent: Number(((bytes / sum) * 100).toFixed(1))
      }));

    const data = { repoCount: repos.length, languages };
    localStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
    renderGitHubMetrics(data);
  } catch {
    // Mantém os dados embutidos caso a API do GitHub esteja indisponível ou com rate limit.
  }
}

// INITIALIZE
updateCounts();
renderProjects();
renderArchLayer("ui");
renderHeroSpotlight();
renderProcessStage("discover");
renderTechSpotlight("Next.js");
updateScrollUI();
initScrollReveal();
loadGitHubMetrics();

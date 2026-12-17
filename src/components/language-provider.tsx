import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Language = "pt" | "en";

const STORAGE_KEY = "portfolio:language";

const translations: Record<string, string> = {
  "Planejamento financeiro com simulação de renda, despesas e metas, apoiado por IA.":
    "Financial planning with income, expense and goal simulations, supported by AI.",
  "Simulações financeiras no navegador, histórico local e integração com IA por uma API de servidor.":
    "Browser-based financial simulations, local history and AI integration through a server API.",
  "Entender quanto guardar por mês e se uma meta cabe no orçamento disponível.":
    "Understand how much to save monthly and whether a goal fits the available budget.",
  "Simulação de renda, despesas e dívidas": "Income, expense and debt simulation",
  "Cálculo mensal necessário para a meta": "Monthly savings required for a goal",
  "Histórico local de simulações financeiras": "Local history of financial simulations",
  "Comparação de cenários financeiros": "Financial scenario comparison",
  "Exportação de simulações": "Simulation export",
  "Loja de artesanato personalizado com catálogo, pacotes e envio de pedidos.":
    "Personalized crafts store with a catalog, bundles and order submission.",
  "E-commerce com busca, favoritos, carrinho e personalização, conectado a uma API de catálogo e pedidos.":
    "E-commerce with search, favorites, cart and customization, connected to a catalog and orders API.",
  "React Router e Context API no front-end, persistência local da sacola e integração com API de catálogo e pedidos.":
    "React Router and Context API on the front end, locally persisted cart and catalog and order API integration.",
  "Ampliar testes do fluxo de pedidos": "Expand order-flow tests",
  "Checkout com envio do pedido à API": "Checkout with order submission to the API",
  "Projeto de estudo de planejamento financeiro com IA: renda, despesas, dívidas e prazo ajudam a calcular o valor mensal da meta. As recomendações complementam os cálculos e não substituem orientação financeira profissional.":
    "A financial-planning study project using AI: income, expenses, debt and deadlines determine the monthly savings goal. Recommendations complement the calculations and do not replace professional financial advice.",
  "Criado para um ateliê de produtos personalizados, reunindo catálogo, favoritos, personalização e carrinho, com integração para registrar pedidos. Pagamento e frete seguem as condições comerciais do ateliê.":
    "Built for a personalized crafts studio, combining catalog, favorites, customization and cart with order registration. Payment and shipping follow the studio’s commercial terms.",
  Início: "Home",
  Sobre: "About",
  Projetos: "Projects",
  Habilidades: "Skills",
  Contato: "Contact",
  "Desenvolvedor Front-End Júnior": "Junior Front-End Developer",
  "Desenvolvedor Front-End com foco na criação de interfaces modernas, responsivas e de alta performance, utilizando React, Next.js, TypeScript e Tailwind CSS.":
    "Front-End Developer focused on creating modern, responsive, high-performance interfaces using React, Next.js, TypeScript, and Tailwind CSS.",
  "Dados da Fórmula 1 com classificação, calendário e comparação livre entre pilotos.":
    "Formula 1 data with standings, a race calendar, and freely selected driver comparisons.",
  "Aplicação Full Stack em Angular e Node.js/Express com catálogo próprio de equipes e circuitos, dados da Jolpica e fotos da OpenF1.":
    "A Full Stack Angular and Node.js/Express application with a custom teams and circuits catalog, Jolpica data, and OpenF1 photos.",
  "Frontend Angular com serviços HTTP e Signals, API Express com clientes separados por fonte, catálogo por temporada e publicação na mesma origem.":
    "Angular frontend with HTTP services and Signals, an Express API with separate source clients, a season-based catalog, and same-origin deployment.",
  "Reunir informações da Fórmula 1 em uma experiência acessível, preservando dados úteis quando uma fonte externa falha.":
    "Bring Formula 1 information together in an accessible experience while preserving useful data when an external source fails.",
  "Contratos tipados, validação de respostas externas, cache, deduplicação de requisições, testes automatizados e gráficos responsivos.":
    "Typed contracts, external response validation, caching, request deduplication, automated tests, and responsive charts.",
  "Testes de ponta a ponta": "End-to-end tests",
  "Revisão dos cadastros por temporada": "Season-by-season catalog review",
  "Cache compartilhado entre instâncias": "Shared cache across instances",
  "API própria de equipes e circuitos": "Custom teams and circuits API",
  "Comparação livre de pilotos e gráficos históricos":
    "Freely selected driver comparisons and historical charts",
  "Fase recente e disputa pela liderança": "Recent form and championship lead analysis",
  "Validação de dados e tratamento de falhas parciais":
    "Data validation and partial failure handling",
  "Projeto independente para praticar Angular e integração Full Stack com dados esportivos. A evolução reuniu API própria, fontes externas, análises de resultados, testes e publicação na Vercel.":
    "An independent project to practice Angular and Full Stack integration with sports data. Its development brought together a custom API, external sources, result analysis, tests, and Vercel deployment.",
  "Disponível para oportunidades": "Available for opportunities",
  Tecnologias: "Technologies",
  Outras: "Other",
  Arquitetura: "Architecture",
  "Ver demonstração": "View demo",
  "Ver código": "View code",
  Online: "Online",
  "Em desenvolvimento": "In development",
  "Beta público": "Public beta",
  "API de LLM": "LLM API",
  "Autenticação e gestão de usuários com acesso demo, sessões JWT e painel CRUD integrado ao MongoDB.":
    "User authentication and management with demo access, JWT sessions, and a CRUD dashboard integrated with MongoDB.",
  "Aplicação Full Stack para autenticação e gerenciamento de usuários fictícios, com login, criação de conta, rotas protegidas e integração completa entre front-end, API e banco de dados.":
    "Full Stack application for authentication and management of fictional users, featuring login, account creation, protected routes, and complete integration across the front end, API, and database.",
  "Monorepo com front-end React/Vite e API Node/Express separados, contratos validados com Zod, persistência via Prisma e MongoDB e autenticação por JWT.":
    "Monorepo with separate React/Vite front end and Node/Express API, Zod-validated contracts, Prisma and MongoDB persistence, and JWT authentication.",
  "Centralizar autenticação e gerenciamento seguro de usuários fictícios em uma experiência demonstrativa completa.":
    "Centralize authentication and secure management of fictional users in a complete demonstration experience.",
  "Integração Full Stack, hash de senhas com bcrypt, sessões JWT, proteção de rotas, CORS, validação de dados e deploy independente de front-end e API.":
    "Full Stack integration, bcrypt password hashing, JWT sessions, route protection, CORS, data validation, and independent front-end and API deployments.",
  "Testes automatizados": "Automated tests",
  "Recuperação de senha": "Password recovery",
  "Controle de permissões": "Role-based permissions",
  "Login, criação de conta e acesso demonstrativo": "Login, account creation, and demo access",
  "Senhas protegidas com bcrypt e sessões JWT": "Passwords protected with bcrypt and JWT sessions",
  "CRUD completo de usuários": "Complete user CRUD",
  "Pesquisa por nome, e-mail ou idade": "Search by name, email, or age",
  "Edição e exclusão com confirmação": "Edit and delete with confirmation",
  "Mensagens de sucesso, erro e sessão expirada": "Success, error, and expired-session messages",
  "Layout responsivo, animações e cena Spline 3D":
    "Responsive layout, animations, and a Spline 3D scene",
  "Front-end, API e MongoDB publicados na Vercel": "Front end, API, and MongoDB deployed on Vercel",
  "Integração com LLMs, tratamento de estados assíncronos e importância de proteger credenciais fora do navegador.":
    "LLM integration, asynchronous state handling, and the importance of keeping credentials outside the browser.",
  "Refino de UX do chat": "Chat UX refinement",
  "Integração com serviços de Inteligência Artificial":
    "Integration with Artificial Intelligence services",
  "Formação Node.js Fundamentals": "Node.js Fundamentals Program",
  "Sites institucionais": "Company websites",
  "Interfaces React": "React interfaces",
  "Solicitar orçamento": "Request a quote",
  Currículo: "Résumé",
  "Baixar PDF": "Download PDF",
  "SISTEMA INICIALIZADO": "SYSTEM INITIALIZED",
  "Carregando projetos e habilidades...": "Loading projects and skills...",
  "Conexão estabelecida.": "Connection established.",
  "Bem-vindo ao portfólio de Cauã Rodolpho.": "Welcome to Cauã Rodolpho's portfolio.",
  "Pular introdução": "Skip intro",
  "Gestão de projetos e tarefas com Kanban, revisão e perfis demonstrativos.":
    "Project and task management with Kanban, reviews, and demo profiles.",
  "Aplicação Front-End que simula o dia a dia de uma equipe de desenvolvimento, com acompanhamento de projetos, produtividade e entregas.":
    "A Front-End application simulating a development team's workflow, with project, productivity, and delivery tracking.",
  "Regras de permissões e revisão centralizadas no Front-End, com dados demonstrativos persistidos no navegador.":
    "Permission and review rules centralized in the Front-End, with demo data stored in the browser.",
  "Organizar tarefas de uma equipe e diferenciar o trabalho individual, a revisão do Tech Lead e o acesso administrativo.":
    "Organize team tasks and distinguish individual work, Tech Lead reviews, and administrative access.",
  "Fluxos por perfil, validação de backups com Zod, transições de status e adaptação de telas densas para dispositivos móveis.":
    "Role-based flows, backup validation with Zod, status transitions, and adapting dense screens for mobile devices.",
  "Criar API e autenticação": "Build an API and authentication",
  "Persistir dados em banco": "Persist data in a database",
  "Adicionar testes automatizados": "Add automated tests",
  "Quadro Kanban e acompanhamento de projetos": "Kanban board and project tracking",
  "Revisão de entregas conforme o perfil": "Delivery reviews based on user role",
  "Relatórios de produtividade e saúde do projeto": "Productivity and project health reports",
  "Importação e exportação de backup em JSON": "JSON backup import and export",
  "Apresentar um fluxo de compra personalizado para produtos artesanais em telas de computador e celular.":
    "Present a personalized shopping flow for handmade products on desktop and mobile.",
  "Estado compartilhado, carrinho que diferencia personalizações, filtros na URL, imagens responsivas e acessibilidade.":
    "Shared state, a cart that distinguishes customizations, URL filters, responsive images, and accessibility.",
  "Implementar autenticação": "Implement authentication",
  "Integrar pagamento e frete": "Integrate payments and shipping",
  "Catálogo, busca e filtros por categoria": "Catalog, search, and category filters",
  "Personalização de produtos e favoritos": "Product customization and favorites",
  "Carrinho que separa itens com opções diferentes":
    "Cart that keeps differently customized items separate",
};

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (text: string) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "pt" || saved === "en") setLanguage(saved);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    document.title =
      language === "pt"
        ? "Cauã Rodolpho — Desenvolvedor Front-End Júnior"
        : "Cauã Rodolpho — Junior Front-End Developer";
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) {
      description.content =
        language === "pt"
          ? "Portfólio de Cauã Rodolpho, Desenvolvedor Front-End Júnior em evolução para Full Stack."
          : "Portfolio of Cauã Rodolpho, a Junior Front-End Developer growing toward Full Stack development.";
    }
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((current) => (current === "pt" ? "en" : "pt")),
      t: (text) => (language === "en" ? (translations[text] ?? text) : text),
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

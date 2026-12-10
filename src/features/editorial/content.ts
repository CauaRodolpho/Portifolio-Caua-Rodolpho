import { PROJECTS } from "@/data/portfolio";

export const SLUGS: Record<string, string> = {
  SnorksLife: "snorkslife",
  AuthFlow: "authflow",
  ApexMetrics: "apexmetrics",
  Chronos: "chronos",
  FlowTask: "flowtask",
  "Ateliê AnaCraft": "atelie-anacraft",
};
export const FEATURED_TITLES = ["SnorksLife", "AuthFlow", "ApexMetrics"];
export const featuredProjects = FEATURED_TITLES.map((title) =>
  PROJECTS.find((p) => p.title === title),
).filter((p) => p !== undefined);
export const otherProjects = PROJECTS.filter((p) => !FEATURED_TITLES.includes(p.title));
export const projectPath = (title: string) =>
  `/projetos/${SLUGS[title] ?? encodeURIComponent(title.toLowerCase())}`;
export const projectBySlug = (slug: string) =>
  PROJECTS.find((p) => (SLUGS[p.title] ?? p.title.toLowerCase()) === slug);

export const summaries: Record<string, { pt: string; en: string; label: string; labelEn: string }> =
  {
    SnorksLife: {
      pt: "Uma rotina, menos dispersão. Tarefas, hábitos e finanças em um produto próprio, publicado em beta.",
      en: "Less scattered, more intentional. Tasks, habits and finances in a personal product, now in public beta.",
      label: "Produto próprio · Full Stack",
      labelEn: "Personal product · Full Stack",
    },
    AuthFlow: {
      pt: "Da criação de conta ao painel de usuários. Uma experiência de autenticação conectada à API e ao banco de dados.",
      en: "From signing up to managing users. An authentication experience connected to an API and database.",
      label: "Autenticação · React",
      labelEn: "Authentication · React",
    },
    ApexMetrics: {
      pt: "A temporada da Fórmula 1 em perspectiva: pilotos, equipes e comparações em uma interface orientada a dados.",
      en: "Formula 1 in perspective: drivers, teams and comparisons in a data-focused interface.",
      label: "Visualização de dados · Angular",
      labelEn: "Data visualization · Angular",
    },
  };

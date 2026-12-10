import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PROJECTS, CONTACT_EMAIL } from "@/data/portfolio";
import { useLanguage } from "@/components/language-provider";
import { useTheme } from "@/components/theme-provider";
import { featuredProjects, otherProjects, projectPath, summaries } from "./content";

export function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="external-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export function ProjectImage({
  src,
  alt,
  eager = false,
}: {
  src?: string;
  alt: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return src && !failed ? (
    <img
      src={src}
      alt={alt}
      width={1440}
      height={900}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  ) : (
    <div className="image-unavailable">
      <span>{alt}</span>
    </div>
  );
}

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const { theme, toggle } = useTheme();
  const pt = language === "pt";
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        {pt ? "Pular para o conteúdo" : "Skip to content"}
      </a>
      <header className="site-header">
        <div className="page-width header-inner">
          <Link
            to="/"
            className="wordmark"
            aria-label={pt ? "Cauã Rodolpho, início" : "Cauã Rodolpho, home"}
          >
            cauã<span className="brand-dot">.</span>
          </Link>
          <nav
            aria-label={pt ? "Navegação principal" : "Main navigation"}
            className={menuOpen ? "main-nav is-open" : "main-nav"}
            id="main-navigation"
          >
            <a href="/#projects" onClick={() => setMenuOpen(false)}>
              {pt ? "Projetos" : "Work"}
            </a>
            <a href="/#about" onClick={() => setMenuOpen(false)}>
              {pt ? "Sobre" : "About"}
            </a>
            <a href="/#contact" onClick={() => setMenuOpen(false)}>
              {pt ? "Contato" : "Contact"}
            </a>
          </nav>
          <div className="header-controls">
            <button
              type="button"
              onClick={() => setLanguage(pt ? "en" : "pt")}
              aria-label={pt ? "Read in English" : "Ler em português"}
              className="language-button"
            >
              {pt ? "EN" : "PT"}
            </button>
            <button
              type="button"
              onClick={toggle}
              className="theme-button"
              aria-label={
                pt
                  ? `Ativar tema ${theme === "dark" ? "claro" : "escuro"}`
                  : `Switch to ${theme === "dark" ? "light" : "dark"} theme`
              }
            >
              {theme === "dark" ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="menu-button"
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (pt ? "Fechar" : "Close") : "Menu"}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  const { language } = useLanguage();
  const pt = language === "pt";
  return (
    <footer className="site-footer page-width">
      <a className="wordmark" href="/">
        cauã<span className="brand-dot">.</span>
      </a>
      <p>
        {pt
          ? "Feito com cuidado, em constante evolução."
          : "Made with care. Always a work in progress."}
      </p>
      <a href="#main">{pt ? "Voltar ao topo" : "Back to top"} ↑</a>
    </footer>
  );
}

function ProjectCard({
  project,
  lead = false,
}: {
  project: (typeof PROJECTS)[number];
  lead?: boolean;
}) {
  const { language } = useLanguage();
  const pt = language === "pt";
  const summary = summaries[project.title];
  return (
    <article className={`project-card ${lead ? "project-lead" : ""}`}>
      <a
        className={`project-visual visual-${project.title.toLowerCase()}`}
        href={projectPath(project.title)}
        aria-label={pt ? `Conhecer ${project.title}` : `Explore ${project.title}`}
      >
        <ProjectImage
          src={project.image}
          alt={pt ? `Interface do ${project.title}` : `${project.title} interface`}
          eager={lead}
        />
        <span className="visual-open" aria-hidden="true">
          ↗
        </span>
      </a>
      {project.title === "SnorksLife" && (
        <p className="image-note">
          {pt
            ? "Prévia ilustrativa do produto · dados fictícios"
            : "Illustrative product preview · sample data"}
        </p>
      )}
      <div className="project-caption">
        <div>
          <p className="project-category">{pt ? summary.label : summary.labelEn}</p>
          <h3>
            <a href={projectPath(project.title)}>{project.title}</a>
          </h3>
        </div>
        <p className="project-summary">{pt ? summary.pt : summary.en}</p>
      </div>
      <div className="project-links">
        <a href={projectPath(project.title)}>{pt ? "Conhecer o projeto" : "Explore the project"}</a>
        {project.demo && (
          <ExternalLink href={project.demo}>{pt ? "Abrir demo" : "Live demo"}</ExternalLink>
        )}
        <ExternalLink href={project.github}>{pt ? "Código" : "Code"}</ExternalLink>
      </div>
    </article>
  );
}

export function Portfolio() {
  const { language } = useLanguage();
  const pt = language === "pt";
  useEffect(() => {
    document.title = pt
      ? "Cauã Rodolpho — Desenvolvedor Front-End Júnior"
      : "Cauã Rodolpho — Junior Front-End Developer";
  }, [pt]);
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section className="hero page-width" aria-labelledby="hero-title">
          <div className="hero-intro">
            <p>{pt ? "Desenvolvedor Front-End Júnior" : "Junior Front-End Developer"}</p>
            <p>{pt ? "Barueri, São Paulo" : "Barueri, Brazil"}</p>
          </div>
          <h1 id="hero-title">
            Cauã
            <br />
            <span>Rodolpho</span>
            <span className="hero-period">.</span>
          </h1>
          <div className="hero-bottom">
            <p>
              {pt
                ? "Construo interfaces e aprendo colocando ideias no mundo."
                : "I build interfaces and learn by putting ideas out into the world."}
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#projects">
                {pt ? "Explorar projetos" : "Explore my work"}
                <span aria-hidden="true">↓</span>
              </a>
              <a
                className="text-link"
                href={pt ? "/curriculo-caua-rodolpho.pdf" : "/caua-rodolpho-resume-en.pdf"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {pt ? "Meu currículo" : "My résumé"}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="hero-footnote">
            <span>
              {pt ? "React, TypeScript e interfaces web" : "React, TypeScript and web interfaces"}
            </span>
            <span>
              {pt ? "Buscando minha primeira oportunidade" : "Looking for my first opportunity"}
            </span>
          </div>
        </section>
        <section className="work-section page-width" id="projects" aria-labelledby="work-title">
          <div className="section-heading">
            <h2 id="work-title">
              {pt ? "Ideias que viraram projetos" : "Ideas turned into projects"}
            </h2>
            <p>
              {pt
                ? "Uma seleção do que venho construindo. Cada projeto, um problema diferente para resolver."
                : "A selection of what I’ve been building. A different problem to solve in each project."}
            </p>
          </div>
          {featuredProjects.slice(0, 1).map((project) => (
            <ProjectCard key={project.title} project={project} lead />
          ))}
          <div className="project-pair">
            {featuredProjects.slice(1).map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
          <div className="other-work">
            <h3>{pt ? "Outras explorações" : "More explorations"}</h3>
            <div>
              {otherProjects.map((project) => (
                <a className="work-row" href={projectPath(project.title)} key={project.title}>
                  <span>{project.title}</span>
                  <span className="work-row-description">
                    {pt
                      ? project.tagline
                      : project.title === "Chronos"
                        ? "Productivity and AI integrations"
                        : project.title === "FlowTask"
                          ? "Task management and team workflows"
                          : "A demonstration craft store"}
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="page-width about-layout">
            <div className="about-portrait">
              <img
                src="/profile-caua-rodolpho.webp"
                alt={pt ? "Cauã Rodolpho" : "Cauã Rodolpho"}
                width={600}
                height={600}
                loading="lazy"
              />
              <span>{pt ? "Sempre em construção." : "Always learning."}</span>
            </div>
            <div className="about-copy">
              <h2 id="about-title">
                {pt
                  ? "Curioso por natureza.\nDesenvolvedor na prática."
                  : "Curious by nature.\nA developer through practice."}
              </h2>
              <p>
                {pt
                  ? "Sou o Cauã. Curso Análise e Desenvolvimento de Sistemas na UNINTER e estou construindo meu caminho no desenvolvimento Front-End."
                  : "I’m Cauã. I study Systems Analysis and Development at UNINTER and I’m building my path in front-end development."}
              </p>
              <p>
                {pt
                  ? "Gosto de transformar uma ideia em algo que dá para usar: organizar uma rotina, acompanhar dados ou simplificar um cadastro. React e TypeScript são o centro da minha prática; APIs e bancos de dados fazem parte do próximo passo."
                  : "I enjoy turning ideas into something people can use: organizing a routine, exploring data or simplifying sign-up. React and TypeScript are at the center of my practice; APIs and databases are part of the next step."}
              </p>
              <p>
                {pt
                  ? "Busco minha primeira oportunidade para aprender com um time e contribuir com produtos reais."
                  : "I’m looking for my first opportunity to learn with a team and contribute to real products."}
              </p>
              <ExternalLink className="text-link" href="https://github.com/CauaRodolpho">
                {pt ? "Acompanhar no GitHub" : "Follow my work on GitHub"}
              </ExternalLink>
            </div>
          </div>
        </section>
        <section className="skills-section page-width" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">{pt ? "O que uso para construir" : "What I build with"}</h2>
            <p>
              {pt
                ? "Tecnologias em contexto, com espaço para continuar aprendendo."
                : "Technologies in context, with room to keep learning."}
            </p>
          </div>
          <div className="skills-rows">
            <div>
              <h3>Front-End</h3>
              <p>React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Next.js</p>
              <span>
                {pt
                  ? "Interfaces, componentes e integração com APIs. Angular no ApexMetrics."
                  : "Interfaces, components and API integration. Angular in ApexMetrics."}
              </span>
            </div>
            <div>
              <h3>{pt ? "Além da interface" : "Beyond the interface"}</h3>
              <p>Node.js, Express, Prisma, MongoDB, PostgreSQL</p>
              <span>
                {pt
                  ? "Prática Full Stack nos projetos e estudo de SQL em andamento."
                  : "Full Stack practice through projects. Currently studying SQL."}
              </span>
            </div>
            <div>
              <h3>{pt ? "Processo de trabalho" : "How I work"}</h3>
              <p>Git, GitHub, Figma, Vitest, Vercel</p>
              <span>
                {pt
                  ? "Uso IA para apoiar estudo e desenvolvimento. Nos cases, explico o que fiz, a colaboração e os limites."
                  : "I use AI to support learning and development. Each case explains my contribution, collaboration and limitations."}
              </span>
            </div>
          </div>
        </section>
        <section
          className="contact-section page-width"
          id="contact"
          aria-labelledby="contact-title"
        >
          <p>
            {pt
              ? "Uma oportunidade, uma ideia ou uma boa conversa."
              : "An opportunity, an idea, or a good conversation."}
          </p>
          <h2 id="contact-title">
            {pt ? "Vamos conversar" : "Let’s talk"}
            <span className="brand-dot">.</span>
          </h2>
          <a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
            <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-links">
            <ExternalLink href="https://www.linkedin.com/in/cau%C3%A3-rodolpho/">
              LinkedIn
            </ExternalLink>
            <ExternalLink href="https://github.com/CauaRodolpho">GitHub</ExternalLink>
            <a
              href={pt ? "/curriculo-caua-rodolpho.pdf" : "/caua-rodolpho-resume-en.pdf"}
              target="_blank"
              rel="noopener noreferrer"
            >
              {pt ? "Currículo" : "Résumé"} ↗
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

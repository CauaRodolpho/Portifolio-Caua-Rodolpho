import { useEffect } from "react";
import { useLanguage } from "@/components/language-provider";
import { projectBySlug, otherProjects, featuredProjects, projectPath } from "./content";
import { ExternalLink, ProjectImage, SiteFooter, SiteHeader } from "./Portfolio";

export function ProjectDetail({ slug }: { slug: string }) {
  const project = projectBySlug(slug);
  const { language, t } = useLanguage();
  const pt = language === "pt";
  useEffect(() => {
    document.title = project
      ? `${project.title} — Cauã Rodolpho`
      : pt
        ? "Projeto não encontrado — Cauã Rodolpho"
        : "Project not found — Cauã Rodolpho";
  }, [project, pt]);
  if (!project)
    return (
      <>
        <SiteHeader />
        <main id="main" className="page-width detail-page">
          <h1>{pt ? "Projeto não encontrado" : "Project not found"}</h1>
          <a href="/#projects">{pt ? "Ver projetos" : "View projects"}</a>
        </main>
        <SiteFooter />
      </>
    );
  const all = [...featuredProjects, ...otherProjects];
  const next = all[(all.findIndex((p) => p.title === project.title) + 1) % all.length];
  return (
    <>
      <SiteHeader />
      <main id="main" className="page-width detail-page">
        <a className="back-link" href="/#projects">
          ← {pt ? "Todos os projetos" : "All projects"}
        </a>
        <header className="detail-heading">
          <p>{pt ? "Projeto selecionado" : "Selected work"}</p>
          <h1>{project.title}</h1>
          <p className="detail-tagline">{t(project.tagline)}</p>
          <div className="project-links">
            {project.demo && project.demoAvailable !== false && (
              <ExternalLink href={project.demo}>
                {pt ? "Experimentar demo" : "Try the demo"}
              </ExternalLink>
            )}
            <ExternalLink href={project.github}>{pt ? "Ver código" : "View code"}</ExternalLink>
            {project.caseStudy && (
              <ExternalLink href={project.caseStudy}>
                {pt ? "Evidências e documentação" : "Evidence and documentation"}
              </ExternalLink>
            )}
          </div>
        </header>
        <div className="detail-hero">
          <ProjectImage
            src={project.image}
            alt={pt ? `Visão geral do ${project.title}` : `${project.title} overview`}
            eager
          />
        </div>
        {project.title === "SnorksLife" && (
          <p className="image-note">
            {pt
              ? "Prévia ilustrativa, com dados fictícios. A demonstração está disponível no link acima."
              : "Illustrative preview with sample data. Use the link above to try the demo."}
          </p>
        )}
        <div className="case-layout">
          <aside className="case-facts">
            <div>
              <h2>{pt ? "Tecnologias" : "Technologies"}</h2>
              <p>{project.tech.join(", ")}</p>
            </div>
            <div>
              <h2>{pt ? "Situação" : "Status"}</h2>
              <p>{t(project.status)}</p>
            </div>
          </aside>
          <div className="case-story">
            <section>
              <h2>{pt ? "O problema" : "The problem"}</h2>
              <p>{t(project.problem)}</p>
              {project.description && <p>{t(project.description)}</p>}
            </section>
            {project.origin && (
              <section>
                <h2>{pt ? "Origem e minha participação" : "Origin and my contribution"}</h2>
                <p>{t(project.origin)}</p>
                {project.originLinks && (
                  <div className="origin-links">
                    {project.originLinks.map((link) => (
                      <ExternalLink key={link.url} href={link.url}>
                        {t(link.label)}
                      </ExternalLink>
                    ))}
                  </div>
                )}
              </section>
            )}
            <section>
              <h2>{pt ? "Como funciona" : "How it works"}</h2>
              <p>{t(project.architecture)}</p>
              {project.highlights && (
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              )}
            </section>
            <section>
              <h2>{pt ? "O que aprendi" : "What I learned"}</h2>
              <p>{t(project.learnings)}</p>
            </section>
            <section>
              <h2>{pt ? "Limites e próximos passos" : "Limitations and next steps"}</h2>
              <ul>
                {project.roadmap.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
        {project.gallery && project.gallery.length > 1 && (
          <section className="case-gallery" aria-label={pt ? "Mais telas" : "More screens"}>
            {project.gallery.slice(1).map((image) => (
              <figure key={image.src}>
                <div>
                  <ProjectImage src={image.src} alt={t(image.label)} />
                </div>
                <figcaption>{t(image.label)}</figcaption>
              </figure>
            ))}
          </section>
        )}
        <a className="next-project" href={projectPath(next.title)}>
          <span>{pt ? "Próximo projeto" : "Next project"}</span>
          <strong>{next.title}</strong>
          <span aria-hidden="true">↗</span>
        </a>
      </main>
      <SiteFooter />
    </>
  );
}

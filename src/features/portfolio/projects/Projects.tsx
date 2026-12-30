import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Github,
  Layers,
  Route,
  Server,
  Star,
  X,
} from "lucide-react";
import { Section, SectionHeader, Panel } from "@/components/ui/portfolio";
import { ActionLink, IconButton } from "@/components/ui/button";
import { TechBadge } from "@/components/ui/badge";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { PROJECTS } from "@/data/portfolio";
import { useLanguage } from "@/components/language-provider";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { responsiveProjectImage } from "@/lib/images";

type Project = (typeof PROJECTS)[number];

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const slideDirection = useRef(1);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const closing = useRef(false);
  const overlay = useRef<HTMLDivElement>(null);
  const closeTimeline = useRef<gsap.core.Timeline | null>(null);
  const [slide, setSlide] = useState(0);
  const { language, t } = useLanguage();
  useFocusTrap(dialog);
  const demoUrl = "demo" in project ? project.demo : undefined;
  const slides = useMemo(
    () =>
      project.gallery ??
      (project.image
        ? [
            {
              src: project.image,
              label: `Interface · ${project.title}`,
              fit: project.imageFit,
            },
          ]
        : []),
    [project.gallery, project.image, project.imageFit, project.title],
  );
  const activeSlide = slides[slide];
  const isWideMockup = ["SnorksLife", "Ateliê AnaCraft", "ApexMetrics", "AuthFlow"].includes(
    project.title,
  );
  const hasMultipleSlides = slides.length > 1;
  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    gsap.killTweensOf(dialog.current);
    closeTimeline.current = gsap
      .timeline({ onComplete: onClose })
      .to(dialog.current, { y: 16, opacity: 0, duration: 0.2, ease: "power2.in" }, 0)
      .to(overlay.current, { opacity: 0, duration: 0.2 }, 0);
  }, [onClose]);

  const goToSlide = useCallback(
    (next: number, direction?: number) => {
      if (!hasMultipleSlides) return;
      slideDirection.current = direction ?? (next > slide ? 1 : -1);
      setSlide((next + slides.length) % slides.length);
    },
    [hasMultipleSlides, slide, slides.length],
  );

  const moveSlide = useCallback(
    (direction: number) => {
      if (!hasMultipleSlides) return;
      slideDirection.current = direction;
      setSlide((value) => (value + direction + slides.length) % slides.length);
    },
    [hasMultipleSlides, slides.length],
  );

  useEffect(() => {
    const overlayElement = overlay.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") moveSlide(1);
      if (event.key === "ArrowLeft") moveSlide(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    const context = gsap.context(() => {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.fromTo(
          dialog.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35, ease: "power3.out" },
        );
      }
    }, dialog);
    return () => {
      context.revert();
      closeTimeline.current?.kill();
      gsap.killTweensOf(overlayElement);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [moveSlide, close]);

  useEffect(() => {
    if (!visual.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      visual.current,
      { x: 24 * slideDirection.current, opacity: 0.5 },
      { x: 0, opacity: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" },
    );
    return () => {
      tween.revert();
    };
  }, [slide]);

  return createPortal(
    <div
      ref={overlay}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onMouseDown={(event) => event.currentTarget === event.target && close()}
    >
      <div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        className="project-dialog relative max-h-[94dvh] w-full max-w-6xl overflow-x-hidden overflow-y-auto bg-background outline-none"
      >
        <IconButton
          onClick={close}
          aria-label={language === "pt" ? "Fechar especificações" : "Close specifications"}
          className="project-close sticky top-3 z-30 ml-auto mr-4 mt-3"
        >
          <X className="size-5" />
        </IconButton>

        <div className="grid gap-8 px-5 pb-8 pt-1 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-10">
          <div className="min-w-0">
            <div className="project-gallery relative">
              <div
                className={`relative overflow-hidden ${isWideMockup ? "aspect-video" : "aspect-[16/10]"}`}
                style={{ background: project.gradient, touchAction: "pan-y pinch-zoom" }}
                onTouchStart={(event) => {
                  const touch = event.touches[0];
                  touchStart.current =
                    event.touches.length === 1 && touch
                      ? { x: touch.clientX, y: touch.clientY }
                      : null;
                }}
                onTouchCancel={() => {
                  touchStart.current = null;
                }}
                onTouchEnd={(event) => {
                  const start = touchStart.current;
                  touchStart.current = null;
                  const touch = event.changedTouches[0];
                  if (!start || !touch) return;
                  const distance = touch.clientX - start.x;
                  const vertical = touch.clientY - start.y;
                  if (Math.abs(distance) > 40 && Math.abs(distance) > Math.abs(vertical) * 1.25) {
                    moveSlide(distance < 0 ? 1 : -1);
                  }
                }}
              >
                {activeSlide && (
                  <div ref={visual} className="absolute inset-0">
                    <img
                      {...responsiveProjectImage(activeSlide.src)}
                      sizes="(min-width: 1024px) 70vw, 100vw"
                      draggable={false}
                      alt={t(activeSlide.label)}
                      className={`absolute inset-0 size-full ${(activeSlide.fit ?? project.imageFit) === "contain" ? "object-contain" : "object-cover"}`}
                    />
                    {project.imageFit !== "contain" && (
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
                    )}
                  </div>
                )}
                {hasMultipleSlides && (
                  <div className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/45 px-3 py-1 font-mono text-[10px] tracking-[0.16em] text-white backdrop-blur-md">
                    {String(slide + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                  </div>
                )}
              </div>
              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={() => moveSlide(-1)}
                    aria-label={language === "pt" ? "Imagem anterior" : "Previous image"}
                    className="project-gallery-arrow project-gallery-previous"
                  >
                    <ChevronLeft className="size-5 transition-transform duration-300 group-hover:-translate-x-0.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSlide(1)}
                    aria-label={language === "pt" ? "Próxima imagem" : "Next image"}
                    className="project-gallery-arrow project-gallery-next"
                  >
                    <ChevronRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </button>
                </>
              )}
            </div>
            {hasMultipleSlides && (
              <div
                className="project-gallery-dots mt-3 flex justify-center gap-2"
                role="group"
                aria-label={language === "pt" ? "Imagens do projeto" : "Project images"}
              >
                {slides.map((item, index) => (
                  <button
                    key={`${item.src}-${item.label}`}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={t(item.label)}
                    aria-current={slide === index ? "true" : undefined}
                    className={`h-1.5 rounded-full transition-all duration-300 ${slide === index ? "w-8 bg-primary shadow-[0_0_12px_var(--primary)]" : "w-3 bg-border hover:bg-muted-foreground"}`}
                  />
                ))}
              </div>
            )}

            <div className="mt-4">
              <div className="project-detail-section">
                <div className="hud-label flex items-center gap-2 text-primary">
                  <CheckCircle2 className="size-3.5" />{" "}
                  {language === "pt" ? "Funcionalidades" : "Features"}
                </div>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {(project.highlights ?? [project.problem, project.learnings])
                    .slice(0, 6)
                    .map((item) => (
                      <div
                        key={item}
                        className="project-feature text-sm leading-relaxed text-muted-foreground"
                      >
                        {t(item)}
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-sm font-medium text-primary">
                {project.title === "Chronos" || project.title === "FlowTask"
                  ? language === "pt"
                    ? "Estudo e experimento"
                    : "Study and experiment"
                  : language === "pt"
                    ? "Projeto principal"
                    : "Main project"}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-3 font-display text-3xl font-bold sm:text-4xl"
            >
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {t(project.description ?? project.tagline)}
            </p>
            {project.origin && (
              <div className="project-detail-section mt-6">
                <div className="hud-label flex items-center gap-2">
                  <BookOpen className="size-3.5 text-primary" />{" "}
                  {language === "pt" ? "Como foi criado" : "How it was built"}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t(project.origin)}
                </p>
              </div>
            )}
            <div className="mt-5">
              <div className="hud-label mb-2 flex items-center gap-2">
                <Layers className="size-3.5 text-primary" /> Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((tech) => (
                  <TechBadge key={tech}>{tech}</TechBadge>
                ))}
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="project-detail-section">
                <div className="hud-label flex items-center gap-2">
                  <Layers className="size-3.5 text-primary" />{" "}
                  {language === "pt" ? "Arquitetura" : "Architecture"}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {t(project.architecture)}
                </p>
              </div>
              <div className="project-detail-section">
                <div className="hud-label flex items-center gap-2">
                  <Route className="size-3.5 text-primary" /> Roadmap
                </div>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {project.roadmap.map((item) => t(item)).join(" · ")}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-6 lg:justify-center">
              {project.caseStudy && (
                <ActionLink
                  href={project.caseStudy}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <BookOpen className="size-4" />{" "}
                  {language === "pt" ? "Estudo de caso e uso de IA" : "Case study and AI workflow"}
                </ActionLink>
              )}
              {demoUrl && (
                <ActionLink href={demoUrl} target="_blank" rel="noopener noreferrer">
                  <ArrowUpRight className="size-4" />{" "}
                  {language === "pt" ? "Ver demonstração" : "View demo"}
                </ActionLink>
              )}
              {!project.privateCode && (
                <ActionLink
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <Github className="size-4" /> {language === "pt" ? "Ver código" : "View code"}
                </ActionLink>
              )}
              {project.api && (
                <ActionLink
                  href={project.api}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="ghost"
                >
                  <Server className="size-4" /> API
                </ActionLink>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

const PROJECT_CONTEXT: Record<
  string,
  { category: string; categoryEn: string; role: string; roleEn: string }
> = {
  "Ateliê AnaCraft": {
    category: "Freelance · Loja de encomendas",
    categoryEn: "Freelance · Custom order store",
    role: "Front-end: catálogo, personalização e integração com API de pedidos.",
    roleEn: "Front-end: catalog, customization and order API integration.",
  },
  AuthFlow: {
    category: "Projeto técnico",
    categoryEn: "Technical project",
    role: "Partiu de aulas do DevClub. Refiz a interface e acrescentei TypeScript, acesso demo, validações, rotas protegidas e testes.",
    roleEn:
      "Started from DevClub lessons. I rebuilt the interface and added TypeScript, demo access, validation, protected routes and tests.",
  },
  ApexMetrics: {
    category: "Projeto técnico",
    categoryEn: "Technical project",
    role: "Projeto independente: interface em Angular, API própria em Express, gráficos e 53 testes automatizados.",
    roleEn:
      "Independent project: Angular interface, custom Express API, charts and 53 automated tests.",
  },
  SnorksLife: {
    category: "Produto próprio · Beta",
    categoryEn: "Personal product · Beta",
    role: "Idealização, prioridades e validação de UX, com desenvolvimento assistido por IA.",
    roleEn: "Product concept, priorities and UX validation, with AI-assisted development.",
  },
};

type ProjectGroupVariant = "technical" | "featured" | "study";

const PROJECT_GROUPS: {
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  variant: ProjectGroupVariant;
  titles: string[];
}[] = [
  {
    title: "Experiência freelance",
    titleEn: "Freelance work",
    description: "Loja publicada para um cliente real, com catálogo e envio de pedidos.",
    descriptionEn: "A store shipped for a real client, with a catalog and order submission.",
    variant: "featured",
    titles: ["Ateliê AnaCraft"],
  },
  {
    title: "Projetos Full Stack com código aberto",
    titleEn: "Open-source Full Stack projects",
    description:
      "Autenticação, integração de APIs e visualização de dados, com código público para revisão.",
    descriptionEn:
      "Authentication, API integration and data visualization, with public code ready for review.",
    variant: "technical",
    titles: ["AuthFlow", "ApexMetrics"],
  },
  {
    title: "Estudos e experimentos",
    titleEn: "Studies and experiments",
    description:
      "Explorações de interface e novas ferramentas, sem o mesmo peso das entregas principais.",
    descriptionEn: "Interface explorations and new tools, separate from the main projects.",
    variant: "study",
    titles: ["Chronos", "FlowTask"],
  },
];

const FLAGSHIP_TITLE = "SnorksLife";

function FlagshipProject({ onOpen }: { onOpen: (project: Project) => void }) {
  const { language } = useLanguage();
  const pt = language === "pt";
  const project = PROJECTS.find((item) => item.title === FLAGSHIP_TITLE);
  if (!project?.image) return null;
  // O mockup do notebook preenche bem a coluna alta sem cortar aparelhos.
  const cover =
    project.gallery?.find((item) => item.src.includes("notebook"))?.src ?? project.image;
  const points = pt
    ? [
        "Seis módulos em um só app: tarefas, hábitos, metas, finanças, treinos e alimentação.",
        "API Express com Prisma e PostgreSQL, login por cookie e dados isolados por conta.",
        "PWA instalável, com demonstração pública usando dados fictícios.",
        "48 testes com Vitest e integração contínua no GitHub Actions.",
      ]
    : [
        "Six modules in one app: tasks, habits, goals, finances, workouts and nutrition.",
        "Express API with Prisma and PostgreSQL, cookie-based login and per-account data isolation.",
        "Installable PWA, with a public demo using fictional data.",
        "48 Vitest tests and continuous integration on GitHub Actions.",
      ];
  const stack = ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL", "PWA"];

  return (
    <Panel className="flagship-project mb-14 overflow-hidden">
      <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <button
          data-motion="image"
          type="button"
          onClick={() => onOpen(project)}
          aria-label={pt ? `Conhecer ${project.title}` : `Explore ${project.title}`}
          className="group relative block aspect-video w-full overflow-hidden border-b border-border focus-visible:outline-2 focus-visible:outline-primary lg:aspect-auto lg:border-b-0 lg:border-r"
        >
          <img
            {...responsiveProjectImage(cover)}
            sizes="(min-width: 1024px) 60vw, 100vw"
            alt={`Interface · ${project.title}`}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </button>
        <div data-motion="project-copy" className="flex flex-col p-6 sm:p-8">
          <span className="flagship-badge">
            <Star className="size-3.5" aria-hidden="true" />
            {pt ? "Projeto principal" : "Flagship project"}
          </span>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="font-display text-3xl font-bold">{project.title}</h4>
            <span className="text-xs text-muted-foreground">
              {pt ? "Beta público" : "Public beta"}
            </span>
          </div>
          <p className="mt-2 text-base leading-relaxed text-foreground">
            {pt
              ? "Meu projeto mais completo: um organizador pessoal Full Stack que levei da ideia à publicação."
              : "My most complete project: a Full Stack personal organizer I took from idea to launch."}
          </p>
          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
            {points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={pt ? "Tecnologias principais" : "Main technologies"}
          >
            {stack.map((tech) => (
              <li key={tech} className="hero-chip">
                {tech}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            {pt
              ? "Idealizei o produto, defini prioridades e validei a usabilidade; o código foi desenvolvido com apoio de IA, como explico no estudo de caso."
              : "I conceived the product, set priorities and validated usability; the code was built with AI assistance, as explained in the case study."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border pt-5">
            {project.demo && (
              <ActionLink href={project.demo} target="_blank" rel="noopener noreferrer">
                {pt ? "Explorar demonstração" : "Explore demo"} <ArrowUpRight className="size-4" />
              </ActionLink>
            )}
            {project.caseStudy && (
              <ActionLink
                href={project.caseStudy}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
              >
                <BookOpen className="size-4" /> {pt ? "Estudo de caso" : "Case study"}
              </ActionLink>
            )}
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
            >
              {pt ? "Sobre o projeto" : "About the project"}
            </button>
            <span className="text-xs text-muted-foreground">
              {pt ? "Código privado" : "Private source"}
            </span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const closeProject = useCallback(() => setSelected(null), []);
  useEffect(() => {
    const openProject = (event: Event) => {
      const title = (event as CustomEvent<string>).detail;
      const project = PROJECTS.find((item) => item.title === title);
      if (project) setSelected(project);
    };
    window.addEventListener("portfolio:open-project", openProject);
    return () => window.removeEventListener("portfolio:open-project", openProject);
  }, []);
  const { language, t } = useLanguage();
  const pt = language === "pt";

  return (
    <>
      <Section id="projects">
        <SectionHeader
          code={pt ? "Trabalho aplicado" : "Applied work"}
          title={pt ? "Projetos e experiências" : "Projects and experience"}
          subtitle={
            pt
              ? "O problema, minha contribuição e as tecnologias por trás de cada entrega. Conheça os projetos e suas limitações nos estudos de caso."
              : "The problem, my contribution and the technologies behind each project. Explore the case studies for context and limitations."
          }
        />
        <FlagshipProject onOpen={setSelected} />
        <div className="space-y-14">
          {PROJECT_GROUPS.map((group) => (
            <div key={group.title}>
              <div className="mb-6 border-b border-border pb-4">
                <AnimatedHeading
                  as="h3"
                  className="font-display text-xl font-semibold"
                  text={pt ? group.title : group.titleEn}
                />
                <p
                  data-motion
                  className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground"
                >
                  {pt ? group.description : group.descriptionEn}
                </p>
              </div>
              <div
                className={`grid gap-6${group.titles.length > 1 ? " md:grid-cols-2" : " project-group-single"}`}
              >
                {group.titles.map((title) => {
                  const item = PROJECTS.find((project) => project.title === title);
                  if (!item) return null;
                  const context = PROJECT_CONTEXT[item.title];
                  return (
                    <Panel
                      key={item.title}
                      corners={false}
                      spotlight={group.variant !== "study"}
                      className={`project-entry flex h-full flex-col overflow-hidden${group.variant === "study" ? " study-project" : ""}`}
                    >
                      {group.variant !== "study" && item.image && (
                        <button
                          data-motion="image"
                          type="button"
                          onClick={() => setSelected(item)}
                          aria-label={pt ? `Conhecer ${item.title}` : `Explore ${item.title}`}
                          className="group relative block aspect-video w-full overflow-hidden border-b border-border focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <img
                            {...responsiveProjectImage(item.image)}
                            sizes="(min-width: 768px) 50vw, 100vw"
                            alt={`Interface · ${item.title}`}
                            loading="lazy"
                            decoding="async"
                            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
                          />
                        </button>
                      )}
                      <div data-motion="project-copy" className="flex flex-1 flex-col p-5 sm:p-6">
                        <p className="text-xs font-medium text-primary">
                          {context
                            ? pt
                              ? context.category
                              : context.categoryEn
                            : pt
                              ? group.variant === "technical"
                                ? "Projeto técnico"
                                : "Estudo pessoal"
                              : group.variant === "technical"
                                ? "Technical project"
                                : "Personal study"}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display text-xl font-bold">{item.title}</h4>
                          <span className="text-xs text-muted-foreground">{t(item.status)}</span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {t(item.problem)}
                        </p>
                        <p className="mt-4 text-sm leading-relaxed">
                          {context ? (pt ? context.role : context.roleEn) : t(item.tagline)}
                        </p>
                        <div
                          data-motion="badges"
                          className="my-5 flex flex-wrap gap-2"
                          aria-label={pt ? "Tecnologias principais" : "Main technologies"}
                        >
                          {item.tech.slice(0, 4).map((tech) => (
                            <TechBadge key={tech}>{tech}</TechBadge>
                          ))}
                        </div>
                        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border pt-4">
                          <button
                            type="button"
                            onClick={() => setSelected(item)}
                            className="motion-arrow inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline focus-visible:outline-2 focus-visible:outline-primary"
                          >
                            {pt ? "Sobre o projeto" : "About the project"}{" "}
                            <ArrowUpRight className="size-4" />
                          </button>
                          {item.demo && (
                            <a
                              href={item.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-sm hover:underline"
                            >
                              {item.title === "SnorksLife"
                                ? pt
                                  ? "Explorar demonstração"
                                  : "Explore demo"
                                : pt
                                  ? "Ver site"
                                  : "Visit site"}
                            </a>
                          )}
                          {!item.privateCode && (
                            <a
                              href={item.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
                            >
                              <Github className="size-4" />
                              {pt ? "Código" : "Code"}
                            </a>
                          )}
                          {item.privateCode && (
                            <span className="text-xs text-muted-foreground">
                              {pt ? "Código privado" : "Private source"}
                            </span>
                          )}
                        </div>
                      </div>
                    </Panel>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Section>
      {selected && <ProjectModal project={selected} onClose={closeProject} />}
    </>
  );
}

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowDown, FileText, Github, Linkedin, Pause, Play } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { Section, SectionHeader } from "@/components/ui/portfolio";
import { ActionLink } from "@/components/ui/button";
import { PROJECTS } from "@/data/portfolio";
import { HeroFibers } from "./HeroFibers";
import { HeroKana } from "./HeroKana";
import "./story-scene.css";

const STACK = ["React", "TypeScript", "Node.js", "Tailwind CSS"];

export function StoryScene({ start = true }: { start?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const [backgroundPlaying, setBackgroundPlaying] = useState(true);
  const { language } = useLanguage();
  const pt = language === "pt";
  const aboutStats = [
    { value: String(PROJECTS.length), label: pt ? "projetos no portfólio" : "portfolio projects" },
    { value: "7", label: pt ? "formações concluídas na DIO" : "DIO programs completed" },
    { value: "1", label: pt ? "loja real no ar" : "live client store" },
  ];

  useEffect(() => {
    if (!start || played.current) return;
    const scene = root.current;
    if (!scene) return;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        played.current = true;
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-letter", {
            yPercent: 80,
            opacity: 0,
            duration: 0.8,
            stagger: 0.035,
            clearProps: "transform,opacity",
          })
          .from(
            "[data-hero-fade]",
            { y: 18, opacity: 0, duration: 0.6, stagger: 0.08, clearProps: "transform,opacity" },
            0.25,
          )
          .from(
            ".hero-portrait-parallax",
            { y: 48, opacity: 0, duration: 1.1, clearProps: "transform,opacity" },
            0.35,
          )
          // Corte de espada: a luz cruza a tela, abre o nome em japonês e some.
          .set(".hero-slash", { opacity: 1 }, 0.1)
          .fromTo(".hero-slash", { scaleX: 0 }, { scaleX: 1, duration: 0.32, ease: "expo.in" }, 0.1)
          .to(".hero-slash", { scaleY: 0, opacity: 0, duration: 0.55, ease: "power2.out" }, 0.46)
          .from(
            ".hero-kana",
            { clipPath: "inset(0 0 100% 0)", duration: 0.8, clearProps: "clipPath" },
            0.44,
          );
      },
      scene,
    );
    return () => media.revert();
  }, [start]);

  // A ilustração acompanha o ponteiro com um giro leve em 3D; os fios reagem dentro do HeroFibers.
  useEffect(() => {
    const scene = root.current;
    if (!scene) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (pointer: fine)", () => {
      const hero = scene.querySelector<HTMLElement>(".hero");
      const portrait = scene.querySelector<HTMLElement>(".hero-portrait-parallax");
      if (!hero || !portrait) return;
      gsap.set(portrait, { transformPerspective: 900 });
      const turnX = gsap.quickTo(portrait, "rotationX", { duration: 0.9, ease: "power3.out" });
      const turnY = gsap.quickTo(portrait, "rotationY", { duration: 0.9, ease: "power3.out" });
      const depth = 26;
      const x = gsap.quickTo(portrait, "x", { duration: 0.8, ease: "power3.out" });
      const y = gsap.quickTo(portrait, "y", { duration: 0.8, ease: "power3.out" });
      const onMove = (event: PointerEvent) => {
        const rect = hero.getBoundingClientRect();
        const dx = (event.clientX - rect.left) / rect.width - 0.5;
        const dy = (event.clientY - rect.top) / rect.height - 0.5;
        x(dx * depth);
        y(dy * depth);
        turnX(dy * -3);
        turnY(dx * 7);
      };
      const onLeave = () => {
        x(0);
        y(0);
        turnX(0);
        turnY(0);
      };
      hero.addEventListener("pointermove", onMove);
      hero.addEventListener("pointerleave", onLeave);
      return () => {
        hero.removeEventListener("pointermove", onMove);
        hero.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => media.revert();
  }, []);

  return (
    <div ref={root} className="story-scene">
      <section
        id="profile"
        className="hero relative overflow-hidden px-6"
        aria-label={pt ? "Apresentação" : "Introduction"}
      >
        <HeroFibers playing={backgroundPlaying} start={start} />
        <button
          type="button"
          className="hero-fibers-toggle"
          onClick={() => setBackgroundPlaying((value) => !value)}
          aria-label={
            backgroundPlaying
              ? pt
                ? "Pausar animação do fundo"
                : "Pause background animation"
              : pt
                ? "Retomar animação do fundo"
                : "Resume background animation"
          }
        >
          {backgroundPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>

        <div className="hero-inner relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <div data-hero-fade className="flex items-center gap-3">
              <span className="hero-pulse" aria-hidden="true" />
              <span className="hud-label">
                {pt ? "Disponível para oportunidades" : "Open to opportunities"}
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
            </div>

            <h1
              className="hero-name mt-6 font-display font-semibold tracking-tight"
              aria-label="Cauã Rodolpho"
            >
              {["Cauã", "Rodolpho"].map((word) => (
                <span key={word} className="hero-word" aria-hidden="true">
                  {Array.from(word).map((letter, index) => (
                    <span key={index} className="hero-letter">
                      {letter}
                    </span>
                  ))}
                </span>
              ))}
            </h1>

            <p data-hero-fade className="mt-5 font-display text-xl text-foreground sm:text-2xl">
              {pt ? "Desenvolvedor Front-End Júnior" : "Junior Front-End Developer"}
            </p>

            <p
              data-hero-fade
              className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground"
            >
              {pt
                ? "Construo interfaces responsivas e acessíveis com React e TypeScript, integradas a APIs próprias em Node.js. Todos os projetos abaixo estão publicados e prontos para testar."
                : "I build responsive, accessible interfaces with React and TypeScript, connected to my own Node.js APIs. Every project below is deployed and ready to try."}
            </p>

            <ul
              data-hero-fade
              className="mt-6 flex flex-wrap gap-2"
              aria-label={pt ? "Stack principal" : "Main stack"}
            >
              {STACK.map((tech) => (
                <li key={tech} className="hero-chip">
                  {tech}
                </li>
              ))}
            </ul>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
              <ActionLink href="#projects">
                {pt ? "Ver projetos" : "See projects"} <ArrowDown className="size-4" />
              </ActionLink>
              <ActionLink
                href={pt ? "/curriculo-caua-rodolpho.pdf" : "/caua-rodolpho-resume-en.pdf"}
                variant="secondary"
                download
              >
                <FileText className="size-4" /> {pt ? "Baixar currículo" : "Download resume"}
              </ActionLink>
              <ActionLink
                href="https://github.com/CauaRodolpho"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                aria-label="GitHub"
              >
                <Github className="size-5" />
              </ActionLink>
              <ActionLink
                href="https://www.linkedin.com/in/cau%C3%A3-rodolpho/"
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </ActionLink>
            </div>
          </div>

          <figure className="hero-portrait">
            <HeroKana />
            <div className="hero-portrait-parallax">
              <img
                src="/scene/character-1024.webp"
                srcSet="/scene/character-512.webp 512w, /scene/character-1024.webp 1024w"
                sizes="(min-width: 1024px) 560px, 80vw"
                alt={pt ? "Ilustração de Cauã Rodolpho" : "Illustration of Cauã Rodolpho"}
                width={1024}
                height={1536}
                fetchPriority="high"
              />
            </div>
            <span className="hero-slash" aria-hidden="true" />
          </figure>
        </div>
      </section>

      <Section id="about" className="about-section">
        <SectionHeader
          code={pt ? "Sobre mim" : "About me"}
          title={
            pt
              ? "Curioso por natureza. Desenvolvedor na prática."
              : "Curious by nature. A developer through practice."
          }
        />
        <div className="about-copy grid gap-6 text-base leading-relaxed text-muted-foreground md:grid-cols-3">
          <p data-motion>
            {pt ? (
              <>
                Sou o Cauã, <strong>desenvolvedor front-end</strong>. Gosto de pegar uma ideia e
                transformá-la em uma interface rápida, acessível e agradável de usar.
              </>
            ) : (
              <>
                I’m Cauã, a <strong>front-end developer</strong>. I like taking an idea and turning
                it into an interface that is fast, accessible and pleasant to use.
              </>
            )}
          </p>
          <p data-motion>
            {pt ? (
              <>
                No dia a dia uso <strong>React, TypeScript e Tailwind CSS</strong>. Já coloquei no
                ar o <strong>Ateliê AnaCraft</strong>, uma loja feita para um ateliê de verdade, e
                uso meus projetos para praticar o que um time espera: componentes reutilizáveis,
                integração com APIs, responsividade e deploy.
              </>
            ) : (
              <>
                Day to day I work with <strong>React, TypeScript and Tailwind CSS</strong>. I
                shipped <strong>Ateliê AnaCraft</strong>, a store built for a real craft studio, and
                I use my projects to practice what a team expects: reusable components, API
                integration, responsive layouts and deployment.
              </>
            )}
          </p>
          <p data-motion>
            {pt ? (
              <>
                Curso ADS na UNINTER e estudo Node.js e SQL rumo ao Full Stack. Busco minha{" "}
                <strong>primeira vaga como dev front-end júnior</strong>, para aprender rápido e
                contribuir desde a primeira semana.
              </>
            ) : (
              <>
                I study Systems Analysis and Development at UNINTER and I’m learning Node.js and SQL
                on the way to Full Stack. I’m looking for my{" "}
                <strong>first junior front-end role</strong>, to learn fast and contribute from week
                one.
              </>
            )}
          </p>
        </div>
        <dl data-motion className="about-stats">
          {aboutStats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}

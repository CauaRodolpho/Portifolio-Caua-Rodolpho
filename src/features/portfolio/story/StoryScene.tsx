import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/components/language-provider";
import "./story-scene.css";

export function StoryScene({ start = true }: { start?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const introPlayed = useRef(false);
  const { language } = useLanguage();
  const pt = language === "pt";
  const aboutTitle = pt
    ? "Curioso por natureza. Desenvolvedor na prática."
    : "Curious by nature. A developer through practice.";

  useEffect(() => {
    if (!start) return;
    gsap.registerPlugin(ScrollTrigger);
    const scene = root.current;
    if (!scene) return;
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        if (introPlayed.current) return;
        gsap.from(".story-letter-ink", {
          yPercent: 70,
          opacity: 0,
          duration: 0.85,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity",
          onStart: () => {
            introPlayed.current = true;
          },
        });
      },
      root,
    );
    media.add(
      "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
      () => {
        const about = scene.querySelector<HTMLElement>(".story-about")!;
        const intro = scene.querySelector<HTMLElement>(".story-intro")!;
        const character = scene.querySelector<HTMLElement>(".story-character")!;
        scene.classList.add("is-animated");
        // Keep centering separate from the scroll displacement at every viewport size.
        gsap.set(character, { xPercent: -50, x: 0 });
        gsap.set(about, { autoAlpha: 0, y: 36 });
        gsap.set(".story-about-letter", { yPercent: 65, opacity: 0 });
        gsap.set(".story-about p", { y: 16, opacity: 0 });
        about.inert = true;
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: scene,
            start: "top top",
            end: () => `+=${window.innerHeight * 1.65}`,
            pin: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const showingAbout = self.progress > 0.35;
              about.inert = !showingAbout;
              intro.inert = showingAbout;
            },
          },
        });
        timeline
          .to(
            ".story-letter",
            {
              yPercent: -55,
              opacity: 0,
              duration: 0.24,
              stagger: { amount: 0.14 },
              ease: "power2.in",
            },
            0,
          )
          .to(".story-intro", { autoAlpha: 0, y: -18, duration: 0.3 }, 0.12)
          .to(
            ".story-character",
            {
              x: () => -Math.min(scene.clientWidth * 0.22, 340),
              scale: 0.94,
              duration: 0.45,
              ease: "power1.inOut",
            },
            0,
          )
          .to(".story-shade", { opacity: 0.82, duration: 0.65 }, 0)
          .to(about, { autoAlpha: 1, y: 0, duration: 0.38 }, 0.46)
          .to(
            ".story-about-letter",
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.25,
              stagger: { amount: 0.18 },
              ease: "power2.out",
            },
            0.48,
          )
          .to(
            ".story-about p",
            {
              y: 0,
              opacity: 1,
              duration: 0.24,
              stagger: 0.045,
            },
            0.64,
          )
          .to({}, { duration: 0.4 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: document.getElementById("projects"),
              start: "top bottom",
              end: "top 35%",
              scrub: 0.5,
            },
          })
          .to(".story-exit", { opacity: 1, duration: 1, ease: "none" }, 0)
          .to(".story-character", { autoAlpha: 0, y: -28, duration: 0.65 }, 0)
          .to(
            ".story-about-letter",
            {
              yPercent: -45,
              opacity: 0,
              duration: 0.32,
              stagger: { amount: 0.16 },
              ease: "power1.in",
            },
            0.12,
          )
          .to(about, { autoAlpha: 0, y: -24, duration: 0.65 }, 0.35);

        // An anchor into a pinned scene needs its timeline position, not its DOM top.
        const navigateAbout = () => {
          if (window.location.hash !== "#about") return;
          const trigger = timeline.scrollTrigger;
          if (trigger)
            window.scrollTo({
              top: trigger.start + (trigger.end - trigger.start) * 0.78,
              behavior: "instant",
            });
        };
        const onAnchor = (event: MouseEvent) => {
          const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
          if (!link) return;
          const url = new URL(link.href, window.location.href);
          if (url.pathname === window.location.pathname && url.hash === "#about") {
            event.preventDefault();
            event.stopPropagation();
            link.blur();
            window.history.pushState(null, "", "#about");
            requestAnimationFrame(navigateAbout);
          }
        };
        document.addEventListener("click", onAnchor, true);
        window.addEventListener("hashchange", navigateAbout);
        const frame = requestAnimationFrame(() => {
          ScrollTrigger.refresh();
          navigateAbout();
        });
        const refresh = () => ScrollTrigger.refresh();
        const images = Array.from(scene.querySelectorAll("img"));
        images.forEach((image) => image.addEventListener("load", refresh));
        return () => {
          cancelAnimationFrame(frame);
          document.removeEventListener("click", onAnchor, true);
          window.removeEventListener("hashchange", navigateAbout);
          images.forEach((image) => image.removeEventListener("load", refresh));
          scene.classList.remove("is-animated");
          about.inert = false;
          intro.inert = false;
          requestAnimationFrame(() => {
            if (
              scene.isConnected &&
              !scene.classList.contains("is-animated") &&
              window.location.hash === "#about"
            ) {
              about.scrollIntoView({ block: "start", behavior: "instant" });
            }
          });
        };
      },
      root,
    );
    media.add(
      "((max-width: 899px) or (max-height: 699px)) and (prefers-reduced-motion: no-preference)",
      () => {
        gsap.to(".story-letter", {
          yPercent: -35,
          opacity: 0,
          stagger: { amount: 0.15 },
          ease: "none",
          scrollTrigger: {
            trigger: scene.querySelector(".story-intro"),
            start: "top top",
            end: "bottom 40%",
            scrub: 0.4,
          },
        });
        gsap.from(".story-about-letter", {
          yPercent: 45,
          opacity: 0,
          duration: 0.45,
          stagger: { amount: 0.22 },
          ease: "power2.out",
          scrollTrigger: {
            trigger: scene.querySelector(".story-about"),
            start: "top 85%",
            end: "bottom top",
            toggleActions: "play reverse play reverse",
          },
        });
      },
      root,
    );
    return () => media.revert();
  }, [start, language]);

  return (
    <section
      id="profile"
      className="story-scene"
      ref={root}
      aria-label={pt ? "Apresentação e sobre mim" : "Introduction and about me"}
    >
      <img
        className="story-landscape"
        src="/scene/aincrad-enhanced-1672.webp"
        srcSet="/scene/aincrad-enhanced-960.webp 960w, /scene/aincrad-enhanced-1672.webp 1672w"
        sizes="100vw"
        alt=""
        width={1672}
        height={941}
        fetchPriority="high"
      />
      <div className="story-shade" aria-hidden="true" />
      <div className="story-vignette" aria-hidden="true" />
      <div className="story-exit" aria-hidden="true" />
      <div className="story-character" aria-hidden="true">
        <img
          src="/scene/character-1024.webp"
          srcSet="/scene/character-512.webp 512w, /scene/character-1024.webp 1024w"
          sizes="(min-width: 768px) 38vw, 90vw"
          alt=""
          width={1024}
          height={1536}
          fetchPriority="high"
        />
      </div>
      <div className="story-intro">
        <div className="story-meta">
          <span>{pt ? "Disponível para oportunidades" : "Available for opportunities"}</span>
        </div>
        <h1 className="story-name" aria-label="Cauã Rodolpho">
          <span aria-hidden="true">
            {Array.from("Cauã").map((letter, index) => (
              <span className="story-letter" key={index}>
                <span className="story-letter-ink">{letter}</span>
              </span>
            ))}
          </span>
          <span aria-hidden="true">
            {Array.from("Rodolpho").map((letter, index) => (
              <span className="story-letter" key={index}>
                <span className="story-letter-ink">{letter}</span>
              </span>
            ))}
          </span>
        </h1>
        <div className="story-role">
          <span>{pt ? "Desenvolvedor front-end." : "Front-end developer."}</span>
          <small>
            {pt ? "Transformando ideias em interfaces." : "Turning ideas into interfaces."}
          </small>
          <ul className="story-stack" aria-label={pt ? "Stack principal" : "Main stack"}>
            {["React", "TypeScript", "Node.js", "Tailwind CSS"].map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
        <a className="story-scroll" href="#about">
          ↓ <span>{pt ? "Role para me conhecer" : "Scroll to get to know me"}</span>
        </a>
      </div>
      <section className="story-about" id="about" aria-labelledby="story-about-title">
        <span className="story-eyebrow">◆ {pt ? "Sobre mim" : "About me"}</span>
        <h2 id="story-about-title" aria-label={aboutTitle}>
          <span aria-hidden="true">
            {aboutTitle.split(" ").map((word, index) => (
              <span key={index}>
                <span className="story-word">
                  {Array.from(word).map((letter, letterIndex) => (
                    <span className="story-about-letter" key={letterIndex}>
                      {letter}
                    </span>
                  ))}
                </span>{" "}
              </span>
            ))}
          </span>
        </h2>
        <p>
          {pt
            ? "Sou o Cauã, desenvolvedor front-end e estudante de Análise e Desenvolvimento de Sistemas na UNINTER."
            : "I’m Cauã, a front-end developer studying Systems Analysis and Development at UNINTER."}
        </p>
        <p>
          {pt
            ? "Comecei com HTML, CSS e JavaScript e avancei para React, TypeScript e Tailwind CSS. Nos projetos, pratico componentização, integração com APIs e interfaces responsivas."
            : "I started with HTML, CSS and JavaScript, then moved into React, TypeScript and Tailwind CSS. My projects give me practice with components, API integration and responsive interfaces."}
        </p>
        <p>
          {pt
            ? "Concluí a Formação Node.js Fundamentals pela DIO e sigo estudando SQL e inglês. Busco minha primeira oportunidade para contribuir com um time e evoluir em direção ao desenvolvimento Full Stack."
            : "I completed DIO’s Node.js Fundamentals program and continue studying SQL and English. I’m looking for my first opportunity to contribute to a team and grow into Full Stack development."}
        </p>
      </section>
    </section>
  );
}

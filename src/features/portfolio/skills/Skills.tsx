import { useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import { ClipboardList, Code2, Compass, FileText, ScanSearch, ShieldCheck } from "lucide-react";
import {
  SiAngular,
  SiCss,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVitest,
} from "react-icons/si";
import { useLanguage } from "@/components/language-provider";
import "./skills-refresh.css";

type Technology = { name: string; icon: IconType; primary?: boolean };
const frontend: Technology[] = [
  { name: "React", icon: SiReact, primary: true },
  { name: "TypeScript", icon: SiTypescript, primary: true },
  { name: "JavaScript", icon: SiJavascript },
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "Angular", icon: SiAngular },
];
const backend: Technology[] = [
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "Prisma", icon: SiPrisma },
  { name: "MongoDB", icon: SiMongodb },
];
const tools: Technology[] = [
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Figma", icon: SiFigma },
  { name: "Vitest", icon: SiVitest },
  { name: "Vercel", icon: SiVercel },
];

const aiPractices = [
  {
    icon: ClipboardList,
    title: "Planejar",
    titleEn: "Plan",
    description: "Organizo requisitos e divido o trabalho em etapas.",
    descriptionEn: "I organize requirements and break the work into steps.",
  },
  {
    icon: Compass,
    title: "Explorar",
    titleEn: "Explore",
    description: "Comparo alternativas para resolver um problema.",
    descriptionEn: "I compare alternatives for solving a problem.",
  },
  {
    icon: Code2,
    title: "Desenvolver",
    titleEn: "Develop",
    description: "Uso sugestões como apoio e adapto o código ao projeto.",
    descriptionEn: "I use suggestions as support and adapt the code to the project.",
  },
  {
    icon: ScanSearch,
    title: "Revisar",
    titleEn: "Review",
    description: "Analiso o código para encontrar problemas e simplificar soluções.",
    descriptionEn: "I review the code to find issues and simplify solutions.",
  },
  {
    icon: ShieldCheck,
    title: "Validar",
    titleEn: "Validate",
    description: "Verifico o comportamento e os resultados dos testes.",
    descriptionEn: "I check behavior and test results.",
  },
  {
    icon: FileText,
    title: "Documentar",
    titleEn: "Document",
    description: "Estruturo explicações sobre decisões, uso e limitações.",
    descriptionEn: "I structure explanations of decisions, usage and limitations.",
  },
];

function TechnologyList({ items }: { items: Technology[] }) {
  return (
    <ul className="technology-list">
      {items.map(({ name, icon: Icon, primary }) => (
        <li
          key={name}
          data-technology={name}
          className={primary ? "technology technology-primary" : "technology"}
        >
          <Icon aria-hidden="true" focusable="false" />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Skills() {
  const { language } = useLanguage();
  const pt = language === "pt";
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!element || motion.matches || !("IntersectionObserver" in window)) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.add("skills-entering");
        timer = setTimeout(() => element.classList.remove("skills-entering"), 1200);
        observer.disconnect();
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      element.classList.remove("skills-entering");
    };
  }, []);

  return (
    <section
      ref={section}
      className="skills-section page-width"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="section-heading skills-heading">
        <div>
          <p className="skills-eyebrow">{pt ? "Habilidades em prática" : "Skills in practice"}</p>
          <h2 id="skills-title">{pt ? "O que uso para construir" : "What I build with"}</h2>
        </div>
        <p>
          {pt
            ? "React e TypeScript no centro. Cada ferramenta conectada ao que construo e continuo aprendendo."
            : "React and TypeScript at the core. Tools connected to what I build and keep learning."}
        </p>
      </div>
      <div className="skill-group skill-group-main">
        <div className="skill-group-intro">
          <h3>Front-End</h3>
          <p>{pt ? "Meu foco de desenvolvimento" : "My development focus"}</p>
        </div>
        <div className="skill-group-content">
          <TechnologyList items={frontend} />
          <p className="skill-context">
            {pt
              ? "Componentes reutilizáveis, interfaces responsivas e integração com APIs."
              : "Reusable components, responsive interfaces and API integration."}
          </p>
          <div
            className="skill-evidence"
            aria-label={pt ? "Projetos com estas tecnologias" : "Projects using these technologies"}
          >
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("portfolio:open-project", { detail: "AuthFlow" }),
                );
              }}
            >
              React + TypeScript <span>· AuthFlow</span>
            </a>
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("portfolio:open-project", { detail: "ApexMetrics" }),
                );
              }}
            >
              Angular <span>· ApexMetrics</span>
            </a>
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("portfolio:open-project", { detail: "Ateliê AnaCraft" }),
                );
              }}
            >
              React <span>· AnaCraft</span>
            </a>
          </div>
        </div>
      </div>
      <div className="skill-group">
        <div className="skill-group-intro">
          <h3>Back-End</h3>
          <p>{pt ? "Prática nos projetos Full Stack" : "Practice in Full Stack projects"}</p>
        </div>
        <div className="skill-group-content">
          <TechnologyList items={backend} />
          <p className="skill-context">
            {pt
              ? "APIs, validação de dados e persistência. No AuthFlow, conecto a interface à API e ao MongoDB."
              : "APIs, data validation and persistence. In AuthFlow, I connect the interface to the API and MongoDB."}
          </p>
          <div className="skill-evidence">
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("portfolio:open-project", { detail: "AuthFlow" }),
                );
              }}
            >
              {pt ? "Ver a integração no AuthFlow" : "Explore the integration in AuthFlow"}
            </a>
          </div>
          <p className="skill-learning">
            <SiPostgresql aria-hidden="true" focusable="false" />
            <span>
              <strong>{pt ? "Em aprofundamento" : "Learning further"}</strong> SQL · PostgreSQL ·{" "}
              {pt ? "modelagem relacional" : "relational modeling"}
            </span>
          </p>
        </div>
      </div>
      <div className="skill-group">
        <div className="skill-group-intro">
          <h3>{pt ? "Ferramentas" : "Tools"}</h3>
          <p>{pt ? "Do planejamento à publicação" : "From planning to deployment"}</p>
        </div>
        <div className="skill-group-content">
          <TechnologyList items={tools} />
          <p className="skill-context">
            {pt
              ? "Versionamento, leitura de layouts, testes e deploy. Vitest aplicado no ApexMetrics."
              : "Version control, design interpretation, testing and deployment. Vitest applied in ApexMetrics."}
          </p>
          <div className="skill-evidence">
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("portfolio:open-project", { detail: "ApexMetrics" }),
                );
              }}
            >
              {pt ? "Conhecer o ApexMetrics" : "Explore ApexMetrics"}
            </a>
          </div>
        </div>
      </div>
      <div className="skill-group" id="ai-workflow">
        <div className="skill-group-intro">
          <h3 id="ai-workflow-title">
            {pt ? "Inteligência Artificial" : "Artificial Intelligence"}
          </h3>
          <p>{pt ? "Apoio ao desenvolvimento" : "Supporting development"}</p>
        </div>
        <div className="skill-group-content">
          <ul className="ai-practices" aria-label={pt ? "Como uso IA" : "How I use AI"}>
            {aiPractices.map(({ icon: Icon, title, titleEn, description, descriptionEn }) => (
              <li key={title}>
                <div className="ai-practice-title">
                  <Icon aria-hidden="true" />
                  <h4>{pt ? title : titleEn}</h4>
                </div>
                <p>{pt ? description : descriptionEn}</p>
              </li>
            ))}
          </ul>
          <div className="skill-evidence">
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                window.dispatchEvent(
                  new CustomEvent("portfolio:open-project", { detail: "SnorksLife" }),
                );
              }}
            >
              {pt ? "Aplicado no SnorksLife" : "Applied in SnorksLife"}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import type { CSSProperties, PointerEvent } from "react";
import {
  SiAngular,
  SiAnthropic,
  SiClaude,
  SiCss,
  SiDocker,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGooglegemini,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiPnpm,
  SiPostman,
  SiReact,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import { LuBot, LuHeart } from "react-icons/lu";
import { VscVscode } from "react-icons/vsc";
import { Code2, Sparkles, Wrench } from "lucide-react";
import type { IconType } from "react-icons";
import { Section, SectionHeader } from "@/components/ui/portfolio";
import { SKILLS } from "@/data/portfolio";
import { useLanguage } from "@/components/language-provider";

const ICONS: Record<string, IconType> = {
  HTML5: SiHtml5,
  CSS3: SiCss,
  "JavaScript (ES6+)": SiJavascript,
  TypeScript: SiTypescript,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  Angular: SiAngular,
  "Tailwind CSS": SiTailwindcss,
  GSAP: SiGreensock,
  "Node.js": SiNodedotjs,
  Vite: SiVite,
  Git: SiGit,
  GitHub: SiGithub,
  "VS Code": VscVscode,
  Figma: SiFigma,
  Vercel: SiVercel,
  npm: SiNpm,
  pnpm: SiPnpm,
  Postman: SiPostman,
  Docker: SiDocker,
  "Styled Components": SiStyledcomponents,
  "GitHub Copilot": SiGithubcopilot,
  "ChatGPT / Codex": LuBot,
  Claude: SiClaude,
  Anthropic: SiAnthropic,
  Lovable: LuHeart,
  Gemini: SiGooglegemini,
};

const AI_SKILL_NAMES = new Set(["GitHub Copilot", "ChatGPT / Codex", "Claude", "Gemini"]);
const WORKFLOW_SKILL_NAMES = new Set([
  "Vite",
  "Git",
  "GitHub",
  "VS Code",
  "Figma",
  "Vercel",
  "npm",
  "pnpm",
  "Postman",
  "Docker",
]);
const DEVELOPMENT_SKILLS = SKILLS.filter(
  (skill) => !AI_SKILL_NAMES.has(skill.name) && !WORKFLOW_SKILL_NAMES.has(skill.name),
);
const WORKFLOW_SKILLS = SKILLS.filter((skill) => WORKFLOW_SKILL_NAMES.has(skill.name));
const AI_SKILLS = [
  ...SKILLS.filter((skill) => AI_SKILL_NAMES.has(skill.name)),
  { name: "Anthropic", desc: "Anthropic" },
  { name: "Lovable", desc: "Lovable" },
];

function moveSkillCard(event: PointerEvent<HTMLLIElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  card.style.setProperty("--skill-x", `${x * 6}px`);
  card.style.setProperty("--skill-y", `${y * 4}px`);
  card.style.setProperty("--skill-angle", `${x * 1.5}deg`);
}

function resetSkillCard(event: PointerEvent<HTMLLIElement>) {
  for (const property of ["--skill-x", "--skill-y", "--skill-angle"]) {
    event.currentTarget.style.removeProperty(property);
  }
}

export function Skills() {
  const { language, t } = useLanguage();
  const pt = language === "pt";
  const rows = [
    {
      title: pt ? "Desenvolvimento" : "Development",
      items: DEVELOPMENT_SKILLS,
      icon: Code2,
      right: true,
    },
    {
      title: pt ? "Ferramentas e fluxo de trabalho" : "Tools and workflow",
      items: WORKFLOW_SKILLS,
      icon: Wrench,
      right: false,
    },
    { title: pt ? "Ferramentas de IA" : "AI tools", items: AI_SKILLS, icon: Sparkles, right: true },
  ];

  return (
    <Section id="skills">
      <SectionHeader
        code={t("P04 · Árvore de habilidades")}
        title={t("Painel de habilidades")}
        subtitle={
          pt
            ? "Tecnologias e ferramentas que uso para transformar ideias em interfaces."
            : "Technologies and tools I use to turn ideas into interfaces."
        }
      />
      <style>{`
        @keyframes stack-loop {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .stack-track { animation: stack-loop var(--stack-duration) linear infinite; }
        .stack-track[data-right="true"] { animation-direction: reverse; }
        .stack-window {
          /* 85vw window, with a fully visible 70vw center: (85 - 70) / 2 / 85. */
          width: 85vw;
          mask-image: linear-gradient(to right, transparent, black 8.823529%, black 91.176471%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 8.823529%, black 91.176471%, transparent);
        }
        .stack-card {
          transform: translate(var(--skill-x, 0px), var(--skill-y, 0px)) rotate(var(--skill-angle, 0deg));
          transition: transform 240ms ease-out, background-color 200ms, border-color 200ms, box-shadow 200ms;
        }
        .stack-card::before,
        .stack-card::after {
          content: "";
          position: absolute;
          width: 12px;
          height: 12px;
          border: 1px solid color-mix(in srgb, var(--primary) 60%, transparent);
          pointer-events: none;
        }
        .stack-card::before {
          top: -1px;
          left: -1px;
          border-right: 0;
          border-bottom: 0;
        }
        .stack-card::after {
          bottom: -1px;
          right: -1px;
          border-left: 0;
          border-top: 0;
        }
        .stack-card:hover {
          border-color: color-mix(in srgb, var(--primary) 50%, transparent);
          box-shadow: 0 8px 24px -12px color-mix(in srgb, var(--primary) 35%, transparent);
        }
        .stack-window:hover .stack-track,
        .stack-window:focus-within .stack-track,
        .stack-window:active .stack-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .stack-window { mask-image: none; }
          .stack-card, .stack-icon { transition: none; transform: none; }
          .stack-track { animation: none; width: 100%; }
          .stack-window .stack-copy { display: none; }
          .stack-window .stack-list { flex-wrap: wrap; }
        }
      `}</style>
      <div className="space-y-7">
        {rows.map(({ title, items, icon: RowIcon, right }) => (
          <div key={title}>
            <h3 className="mb-3 flex items-center gap-3 border-t border-border/60 pt-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-primary sm:text-xs">
              <RowIcon className="size-4 text-primary" aria-hidden="true" />
              {title}
            </h3>
            <div className="stack-window relative left-1/2 -translate-x-1/2 overflow-hidden">
              <div
                className="stack-track flex w-max"
                data-right={right}
                style={{ "--stack-duration": `${Math.max(items.length, 8) * 5}s` } as CSSProperties}
              >
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    aria-hidden={copy === 1 || undefined}
                    className={
                      copy === 1
                        ? "stack-copy flex shrink-0 gap-6 py-4 pr-6 sm:gap-8 sm:pr-8"
                        : "stack-list flex shrink-0 gap-6 py-4 pr-6 sm:gap-8 sm:pr-8"
                    }
                  >
                    {[...items, ...items, ...items, ...items].map((item, index) => {
                      const Icon = ICONS[item.name];
                      const duplicate = index >= items.length;
                      return (
                        <li
                          key={`${item.name}-${index}`}
                          aria-hidden={duplicate || undefined}
                          title={t(item.desc)}
                          onPointerMove={moveSkillCard}
                          onPointerLeave={resetSkillCard}
                          onPointerCancel={resetSkillCard}
                          className={`${duplicate ? "stack-copy " : ""}stack-card group relative flex h-36 w-40 shrink-0 flex-col items-center justify-center gap-4 rounded-none border border-border/40 bg-surface/20 px-4 py-5 text-center text-sm font-normal leading-snug transition-colors duration-200 hover:bg-primary/5 hover:text-primary sm:h-40 sm:w-48 sm:gap-5 sm:px-5`}
                        >
                          <span className="stack-icon grid size-12 shrink-0 place-items-center text-primary/80 transition-colors duration-200 group-hover:text-primary sm:size-14">
                            {Icon && <Icon className="size-9 sm:size-10" aria-hidden="true" />}
                          </span>
                          <span>{item.name}</span>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

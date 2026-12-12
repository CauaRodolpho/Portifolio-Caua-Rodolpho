import { useLanguage } from "@/components/language-provider";
import "./skills-refresh.css";
export function Skills() {
  const { language } = useLanguage();
  const pt = language === "pt";
  return (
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
              ? "Formação Node.js Fundamentals pela DIO concluída. Prática Full Stack nos projetos e estudo de SQL em andamento."
              : "Completed DIO’s Node.js Fundamentals program. Full Stack practice through projects; currently studying SQL."}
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
  );
}

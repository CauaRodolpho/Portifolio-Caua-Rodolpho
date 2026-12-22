import { Github, Linkedin, Mail, MessageCircle, FileText, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/portfolio";
import { AnimatedHeading } from "@/components/ui/animated-heading";
import { CONTACT_EMAIL, getGmailComposeUrl, PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/components/language-provider";
import "./contact-editorial.css";

const CHANNELS = [
  {
    label: "LinkedIn",
    value: "in/cauã-rodolpho",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/cauã-rodolpho/",
  },
  {
    label: "GitHub",
    value: "@CauaRodolpho",
    icon: Github,
    href: "https://github.com/CauaRodolpho",
  },
  {
    label: "Gmail",
    value: CONTACT_EMAIL,
    icon: Mail,
    href: "",
  },
  {
    label: "WhatsApp",
    value: "Solicitar orçamento",
    icon: MessageCircle,
    href: "https://wa.me/5516996247033?text=Olá%20Cauã!%20Gostaria%20de%20conversar%20sobre%20um%20projeto.",
  },
  {
    label: "Currículo",
    value: "Baixar PDF",
    icon: FileText,
    href: "/curriculo-caua-rodolpho.pdf",
    download: "curriculo-caua-rodolpho.pdf",
  },
];

export function Contact() {
  const { language, t } = useLanguage();
  const pt = language === "pt";
  const resumeHref = pt ? "/curriculo-caua-rodolpho.pdf" : "/caua-rodolpho-resume-en.pdf";
  return (
    <div>
      <Section id="contact" className="contact-editorial">
        <div className="contact-intro" data-reveal>
          <p className="contact-kicker">{pt ? "Contato" : "Contact"}</p>
          <AnimatedHeading variant="fade" text={pt ? "Vamos conversar." : "Let’s talk."} />
          <p data-motion className="contact-description">
            {pt
              ? "Busco minha primeira oportunidade em Front-End. Também estou disponível para projetos freelance e boas colaborações."
              : "I’m looking for my first Front-End opportunity. I’m also available for freelance projects and thoughtful collaborations."}
          </p>
          <a
            data-motion="link"
            data-magnetic="0.18"
            className="contact-main-email"
            href={getGmailComposeUrl(language)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {CONTACT_EMAIL}
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p data-motion className="contact-services">
            {pt
              ? "Landing pages · Sites institucionais · Interfaces React"
              : "Landing pages · Business websites · React interfaces"}
          </p>
        </div>
        <ul
          data-motion="directory"
          className="contact-directory"
          aria-label={pt ? "Outras formas de contato" : "Other ways to connect"}
        >
          {CHANNELS.filter((channel) => channel.label !== "Gmail").map((channel) => {
            const isResume = channel.label === "Currículo";
            const href = isResume ? resumeHref : channel.href;
            return (
              <li key={channel.label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  download={isResume ? resumeHref.slice(1) : undefined}
                >
                  <span className="contact-channel">
                    <channel.icon aria-hidden="true" />
                    {t(channel.label)}
                  </span>
                  <span className="contact-channel-value">{t(channel.value)}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        <footer className="contact-editorial-footer">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <a href="#profile">{pt ? "Voltar ao início" : "Back to top"} ↑</a>
        </footer>
      </Section>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import "./hud-nav.css";
import { Languages, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/components/language-provider";
import { NAV_ITEMS } from "@/data/portfolio";

export function HudNav() {
  const ref = useRef<HTMLElement>(null);
  const { theme, toggle } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const [active, setActive] = useState<string>("profile");
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scene = document.querySelector<HTMLElement>(".story-scene");
      const about = document.getElementById("about");
      if (!scene || !about) return;
      const origin = scene.parentElement?.classList.contains("pin-spacer")
        ? scene.parentElement
        : scene;
      const start = origin.getBoundingClientRect().top + window.scrollY;
      setHidden(
        scene.classList.contains("is-animated")
          ? window.scrollY > start + window.innerHeight * 0.25
          : about.getBoundingClientRect().top < window.innerHeight * 0.65,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!ref.current) return;
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      Boolean,
    ) as HTMLElement[];
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <nav
      ref={ref}
      aria-label={language === "pt" ? "Navegação principal" : "Main navigation"}
      className={`story-hud-nav fixed top-4 left-1/2 z-50 -translate-x-1/2 w-[min(94%,940px)]${hidden ? " is-hidden" : ""}${menuOpen ? " is-menu-open" : ""}`}
      inert={hidden}
    >
      <div className="hud-panel hud-corner flex items-center justify-between gap-2 px-3 py-2">
        <a
          href="#profile"
          className="group flex items-center gap-2 rounded-lg px-2 py-1.5"
          aria-label={t("Início")}
        >
          <span className="relative flex size-6 items-center justify-center rounded-md border border-primary/40 font-display text-[10px] font-bold text-primary">
            CR
            <span className="absolute inset-0 rounded-md bg-primary/10 opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            sys.caua
          </span>
        </a>

        <button
          type="button"
          className="story-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (language === "pt" ? "Fechar" : "Close") : "Menu"}
        </button>
        <ul
          id="portfolio-navigation-links"
          className="flex items-center gap-0.5 overflow-x-auto no-scrollbar"
          onClick={() => setMenuOpen(false)}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative block whitespace-nowrap rounded-lg px-3 py-1.5 text-xs sm:text-[13px] transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span className="relative z-10">{t(item.label)}</span>
                  <span
                    className={`absolute inset-0 rounded-lg bg-primary/10 transition-opacity ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    className={`absolute -bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-primary transition-all duration-300 ${
                      isActive ? "w-8 shadow-[0_0_10px_currentColor]" : "w-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "pt"
                ? "Switch portfolio to English"
                : "Traduzir portfólio para português"
            }
            title={language === "pt" ? "Switch to English" : "Mudar para português"}
            className="flex h-8 items-center gap-1 rounded-lg border border-border/60 px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <Languages className="size-3.5" />
            <span>{language === "pt" ? "EN" : "PT"}</span>
          </button>
          <button
            type="button"
            onClick={toggle}
            aria-label={language === "pt" ? "Alternar tema" : "Toggle theme"}
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            {theme === "dark" ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}

import { useEffect, useRef, useState } from "react";
import "./hud-nav.css";
import { Languages, Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useLanguage } from "@/components/language-provider";
import { NAV_ITEMS } from "@/data/portfolio";

export function HudNav() {
  const ref = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const { theme, toggle } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const pt = language === "pt";
  const [active, setActive] = useState<string>("profile");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Menu do celular: Esc, toque fora ou a tela larga o fecham.
  useEffect(() => {
    if (!menuOpen) return;
    const wide = window.matchMedia("(min-width: 768px)");
    const close = () => setMenuOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      ref.current?.querySelector<HTMLElement>(".site-nav-toggle")?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [menuOpen]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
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

  // O traço de luz desliza até o link da seção atual.
  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const place = () => {
      const link = element.querySelector<HTMLElement>('[aria-current="true"]');
      if (!link) return;
      element.style.setProperty("--mark-x", `${link.offsetLeft}px`);
      element.style.setProperty("--mark-width", `${link.offsetWidth}px`);
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(element);
    return () => observer.disconnect();
  }, [active, language]);

  return (
    <nav
      ref={ref}
      aria-label={pt ? "Navegação principal" : "Main navigation"}
      className={`site-nav${scrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (menuOpen && next && !event.currentTarget.contains(next)) setMenuOpen(false);
      }}
    >
      <div className="site-nav-bar">
        <a
          href="#profile"
          className="site-nav-brand"
          aria-label={`Cauã Rodolpho, ${t("Início")}`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="site-nav-mark" aria-hidden="true">
            <span>CR</span>
          </span>
          <span className="site-nav-name">Cauã Rodolpho</span>
        </a>

        <button
          type="button"
          className="site-nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          aria-label={
            menuOpen ? (pt ? "Fechar menu" : "Close menu") : pt ? "Abrir menu" : "Open menu"
          }
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>

        <div id="portfolio-navigation" className="site-nav-panel">
          <ul ref={list} className="site-nav-links" onClick={() => setMenuOpen(false)}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} aria-current={active === item.id ? "true" : undefined}>
                  {t(item.label)}
                </a>
              </li>
            ))}
          </ul>
          <div className="site-nav-actions">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={pt ? "Switch portfolio to English" : "Traduzir portfólio para português"}
              title={pt ? "Switch to English" : "Mudar para português"}
            >
              <Languages aria-hidden="true" />
              <span>{pt ? "EN" : "PT"}</span>
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={pt ? "Alternar tema" : "Toggle theme"}
              title={pt ? "Alternar tema" : "Toggle theme"}
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

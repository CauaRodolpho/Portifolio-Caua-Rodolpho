// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider, useLanguage } from "@/components/language-provider";
import { Projects } from "@/features/portfolio/projects/Projects";
import { mockMatchMedia } from "./setup-dom";

function LanguageToggle() {
  const { toggleLanguage } = useLanguage();
  return (
    <button type="button" onClick={toggleLanguage}>
      trocar idioma
    </button>
  );
}

function renderProjects() {
  return render(
    <LanguageProvider>
      <LanguageToggle />
      <Projects />
    </LanguageProvider>,
  );
}

describe("Projects", () => {
  beforeEach(() => mockMatchMedia());

  it("highlights SnorksLife as the flagship, then client work, then open-source projects", () => {
    renderProjects();
    const titles = screen.getAllByRole("heading", { level: 4 }).map((h) => h.textContent);
    expect(titles[0]).toBe("SnorksLife");
    expect(screen.getByText("Projeto principal")).toBeTruthy();
    expect(titles.indexOf("Ateliê AnaCraft")).toBeLessThan(titles.indexOf("AuthFlow"));
    expect(titles.indexOf("Ateliê AnaCraft")).toBeLessThan(titles.indexOf("ApexMetrics"));
  });

  it("opens the project dialog and closes it with Escape, returning focus", async () => {
    const user = userEvent.setup();
    renderProjects();
    const card = screen
      .getByRole("heading", { level: 4, name: "AuthFlow" })
      .closest("div")!.parentElement!;
    const opener = within(card).getByRole("button", { name: "Sobre o projeto" });

    await user.click(opener);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByRole("heading", { name: "AuthFlow" })).toBeTruthy();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(opener);
  });

  it("keeps keyboard focus inside the open dialog", async () => {
    const user = userEvent.setup();
    renderProjects();
    await user.click(screen.getByRole("button", { name: "Conhecer AuthFlow" }));
    const dialog = screen.getByRole("dialog");

    for (let i = 0; i < 20; i += 1) {
      await user.tab();
      expect(dialog.contains(document.activeElement)).toBe(true);
    }
  });

  it("translates the section when the language changes", async () => {
    const user = userEvent.setup();
    renderProjects();
    expect(screen.getByRole("heading", { name: "Projetos e experiências" })).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "trocar idioma" }));
    expect(screen.getByRole("heading", { name: "Projects and experience" })).toBeTruthy();
    expect(window.localStorage.getItem("portfolio:language")).toBe("en");
  });
});

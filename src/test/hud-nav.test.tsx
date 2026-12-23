// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "@/components/language-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { HudNav } from "@/features/portfolio/navigation/HudNav";
import { mockMatchMedia } from "./setup-dom";

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

describe("Site header", () => {
  beforeEach(() => {
    mockMatchMedia();
    vi.stubGlobal("IntersectionObserver", ObserverStub);
    vi.stubGlobal("ResizeObserver", ObserverStub);
    render(
      <ThemeProvider>
        <LanguageProvider>
          <HudNav />
        </LanguageProvider>
      </ThemeProvider>,
    );
  });

  it("closes the mobile menu with Escape and returns focus to its button", async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    await user.keyboard("{Escape}");
    const button = screen.getByRole("button", { name: "Abrir menu" });
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("closes the mobile menu when the page outside is pressed", async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    await user.click(document.body);
    expect(screen.getByRole("button", { name: "Abrir menu" }).getAttribute("aria-expanded")).toBe(
      "false",
    );
  });

  it("closes the mobile menu after choosing a section", async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Abrir menu" }));
    await user.click(screen.getByRole("link", { name: "Projetos" }));
    expect(screen.getByRole("button", { name: "Abrir menu" }).getAttribute("aria-expanded")).toBe(
      "false",
    );
  });
});

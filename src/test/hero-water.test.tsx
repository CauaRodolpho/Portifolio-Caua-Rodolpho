// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LanguageProvider } from "@/components/language-provider";
import { StoryScene } from "@/features/portfolio/story/StoryScene";
import { mockMatchMedia } from "./setup-dom";

describe("Hero background", () => {
  beforeEach(() => {
    mockMatchMedia();
    // Navegador sem WebGL: o fundo cai no gradiente de CSS.
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  });

  it("keeps the hero content when WebGL is unavailable", () => {
    render(
      <LanguageProvider>
        <StoryScene />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { level: 1, name: "Cauã Rodolpho" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /Ver projetos/ })).toBeTruthy();
  });

  it("lets the visitor pause and resume the animation", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <StoryScene />
      </LanguageProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Pausar animação do fundo" }));
    await user.click(screen.getByRole("button", { name: "Retomar animação do fundo" }));
    expect(screen.getByRole("button", { name: "Pausar animação do fundo" })).toBeTruthy();
  });
});

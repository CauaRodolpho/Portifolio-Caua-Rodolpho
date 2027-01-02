// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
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
});

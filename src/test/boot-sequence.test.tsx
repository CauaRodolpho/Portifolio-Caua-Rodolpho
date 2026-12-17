// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { LanguageProvider } from "@/components/language-provider";
import { BootSequence } from "@/features/portfolio/boot/BootSequence";
import { mockMatchMedia } from "./setup-dom";

describe("BootSequence", () => {
  beforeEach(() => mockMatchMedia(false));

  it("skips the intro when it was already shown in this session", () => {
    window.sessionStorage.setItem("portfolio:boot-seen", "1");
    const onDone = vi.fn();
    render(
      <LanguageProvider>
        <BootSequence onDone={onDone} />
      </LanguageProvider>,
    );
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it("plays the intro on the first visit", () => {
    const onDone = vi.fn();
    render(
      <LanguageProvider>
        <BootSequence onDone={onDone} />
      </LanguageProvider>,
    );
    expect(onDone).not.toHaveBeenCalled();
  });
});

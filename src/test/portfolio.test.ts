import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { translations } from "@/components/language-provider";
import { PROJECTS } from "@/data/portfolio";

describe("portfolio project data", () => {
  it("has a generated responsive variant for every 4K mockup", () => {
    PROJECTS.flatMap((project) => [project.image, ...(project.gallery ?? []).map((g) => g.src)])
      .filter((src): src is string => Boolean(src?.startsWith("/projects/4k/")))
      .forEach((src) => {
        const name = src.replace("/projects/4k/", "").replace(".webp", "");
        for (const width of [800, 1280, 1920]) {
          expect(existsSync(`public/projects/sizes/${name}-${width}.webp`)).toBe(true);
        }
      });
  });

  it("points every local image to a file that exists", () => {
    PROJECTS.flatMap((project) => [project.image, ...(project.gallery ?? []).map((g) => g.src)])
      .filter((src): src is string => Boolean(src?.startsWith("/")))
      .forEach((src) => expect(existsSync(`public${src}`)).toBe(true));
  });

  it("marks confidential source repositories as private", () => {
    for (const title of ["SnorksLife", "Ateliê AnaCraft"]) {
      expect(PROJECTS.find((project) => project.title === title)?.privateCode).toBe(true);
    }
  });

  it("has an English version for every project text", () => {
    const missing = PROJECTS.flatMap((project) => [
      project.tagline,
      project.status,
      project.architecture,
      project.problem,
      project.learnings,
      ...(project.description ? [project.description] : []),
      ...(project.origin ? [project.origin] : []),
      ...project.roadmap,
      ...(project.highlights ?? []),
      ...(project.gallery ?? []).map((item) => item.label),
    ]).filter((text) => !(text in translations));
    expect(missing).toEqual([]);
  });

  it("uses a unique title for every project", () => {
    const titles = PROJECTS.map((project) => project.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("provides valid GitHub links", () => {
    PROJECTS.forEach((project) => {
      expect(project.github).toMatch(/^https:\/\/github\.com\//);
    });
  });

  it("uses optimized WebP assets in every gallery", () => {
    PROJECTS.flatMap((project) => project.gallery ?? [])
      .filter((item) => item.src.startsWith("/"))
      .forEach((item) => {
        expect(item.src).toMatch(/\.webp$/);
      });
  });

  it("includes recruiter-facing technical context", () => {
    PROJECTS.forEach((project) => {
      expect(project.architecture.length).toBeGreaterThan(30);
      expect(project.problem.length).toBeGreaterThan(20);
      expect(project.learnings.length).toBeGreaterThan(20);
      expect(project.roadmap.length).toBeGreaterThan(0);
    });
  });
});

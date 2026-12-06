import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/portfolio";

describe("portfolio project data", () => {
  it("keeps the curated projects and experiences", () => {
    expect(PROJECTS).toHaveLength(7);
    expect(PROJECTS.map((project) => project.title)).toContain("Lirias");
  });

  it("marks confidential source repositories as private", () => {
    for (const title of ["SnorksLife", "Ateliê AnaCraft", "Lirias"]) {
      expect(PROJECTS.find((project) => project.title === title)?.privateCode).toBe(true);
    }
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

import { describe, expect, it } from "vitest";
import { PROJECTS } from "@/data/portfolio";
import {
  featuredProjects,
  otherProjects,
  projectBySlug,
  projectPath,
  SLUGS,
} from "@/features/editorial/content";

describe("portfolio project data", () => {
  it("keeps every project reachable through a unique case URL", () => {
    expect(new Set(PROJECTS.map((p) => projectPath(p.title))).size).toBe(PROJECTS.length);
    for (const project of PROJECTS) {
      expect(projectBySlug(SLUGS[project.title])).toBe(project);
    }
    expect(projectBySlug("does-not-exist")).toBeUndefined();
  });

  it("keeps the work index complete without duplicating featured projects", () => {
    const indexed = [...featuredProjects, ...otherProjects].map((p) => p.title);
    expect(indexed.sort()).toEqual(PROJECTS.map((p) => p.title).sort());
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

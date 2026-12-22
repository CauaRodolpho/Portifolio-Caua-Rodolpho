import { describe, expect, it } from "vitest";
import { responsiveProjectImage } from "@/lib/images";

describe("responsiveProjectImage", () => {
  it("serves a 1280px variant with a srcset for 4K mockups", () => {
    const image = responsiveProjectImage("/projects/4k/authflow-devices.webp");
    expect(image.src).toBe("/projects/sizes/authflow-devices-1280.webp");
    expect(image.srcSet).toContain("/projects/sizes/authflow-devices-800.webp 800w");
    expect(image.srcSet).toContain("/projects/4k/authflow-devices.webp 3840w");
  });

  it("leaves other images untouched", () => {
    expect(responsiveProjectImage("/projects/flowtask.webp")).toEqual({
      src: "/projects/flowtask.webp",
    });
  });
});

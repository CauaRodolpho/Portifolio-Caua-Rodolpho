import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionReady } from "@/components/motion-ready";
import { scrollEntrance } from "@/lib/scroll-entrance";
import { useLanguage } from "@/components/language-provider";

export function useSectionTransition(sectionRef: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
  const { language } = useLanguage();
  useEffect(() => {
    if (!ready) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      {
        desktop: "(min-width: 900px)",
        mobile: "(max-width: 899px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.motion) return;
        const section = sectionRef.current;
        if (!section) return;
        section.querySelectorAll<HTMLElement>("[data-motion]").forEach((element) => {
          const kind = element.dataset.motion;
          const timeline = gsap.timeline({
            paused: true,
            defaults: { duration: 0.6, ease: "power2.out" },
          });
          if (kind === "image") {
            // Wipe the screenshot open from the bottom while it settles from a slight zoom.
            timeline.fromTo(
              element,
              { clipPath: "inset(0 0 100% 0)" },
              {
                clipPath: "inset(0 0 0% 0)",
                duration: 0.9,
                ease: "power4.inOut",
                clearProps: "clipPath",
              },
            );
            const image = element.querySelector("img");
            if (image)
              timeline.fromTo(
                image,
                { scale: 1.12 },
                { scale: 1, duration: 1.3, ease: "power3.out", clearProps: "transform" },
                0,
              );
          } else if (kind === "rule") {
            timeline.fromTo(
              element,
              { scaleX: 0 },
              { scaleX: 1, duration: 1, ease: "power3.inOut" },
            );
          } else if (kind === "label") {
            // Terminal-style: the section code is uncovered one character at a time.
            const characters = Math.max(1, (element.textContent ?? "").length);
            timeline.fromTo(
              element,
              { clipPath: "inset(0 100% 0 0)" },
              {
                clipPath: "inset(0 0% 0 0)",
                duration: Math.min(0.9, characters * 0.035),
                ease: `steps(${characters})`,
                clearProps: "clipPath",
              },
            );
          } else if (kind === "badges") {
            timeline.fromTo(
              element.children,
              { opacity: 0, y: 8, scale: 0.92 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.4,
                stagger: 0.05,
                ease: "back.out(2)",
                clearProps: "transform",
              },
            );
          } else if (kind === "project-copy") {
            timeline.fromTo(
              element.children,
              { opacity: 0 },
              {
                opacity: 1,
                duration: 0.38,
                stagger: 0.08,
              },
            );
          } else if (kind === "skills") {
            timeline.fromTo(
              element.querySelector("[data-skill-line]"),
              { scaleX: 0 },
              { scaleX: 1, transformOrigin: "left", duration: 0.55 },
            );
            timeline.fromTo(
              element.querySelector(".skill-group-intro"),
              { opacity: 0 },
              { opacity: 1, duration: 0.35 },
              0.12,
            );
            const technologies = Array.from(
              element.querySelectorAll(".technology, .ai-practices > li"),
            );
            for (let index = 0; index < technologies.length; index += 3) {
              timeline.fromTo(
                technologies.slice(index, index + 3),
                { opacity: 0 },
                { opacity: 1, duration: 0.35 },
                0.2 + (index / 3) * 0.1,
              );
            }
            const details = element.querySelectorAll(
              ".skill-context, .skill-evidence, .skill-learning",
            );
            if (details.length)
              timeline.fromTo(
                details,
                { opacity: 0 },
                { opacity: 1, stagger: 0.04, duration: 0.4 },
                0.35,
              );
          } else if (kind === "directory") {
            timeline.fromTo(
              element.children,
              { opacity: 0 },
              { opacity: 1, duration: 0.35, stagger: 0.09 },
            );
          } else if (kind === "link") {
            timeline.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.45 });
          } else {
            // Paragraphs fade in place instead of making every block rise.
            timeline.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.5 });
          }
          scrollEntrance(element, timeline);
        });
      },
      sectionRef,
    );
    let frame = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    };
    const observer = new ResizeObserver(refresh);
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, [sectionRef, ready, language]);
}

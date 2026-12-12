import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionReady } from "@/components/motion-ready";
import { scrollEntrance } from "@/lib/scroll-entrance";

export function useSectionTransition(sectionRef: RefObject<HTMLElement | null>) {
  const ready = useMotionReady();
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
        const small = context.conditions?.mobile;
        section.querySelectorAll<HTMLElement>("[data-motion]").forEach((element) => {
          const kind = element.dataset.motion;
          const timeline = gsap.timeline({
            paused: true,
            defaults: { duration: 0.6, ease: "power2.out" },
          });
          if (kind === "image") {
            timeline.fromTo(
              element,
              { clipPath: "inset(0 100% 0 0)" },
              { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "power3.inOut" },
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
            timeline.fromTo(
              element.querySelectorAll(".technology, .ai-practices > li"),
              { opacity: 0, x: small ? -6 : -10 },
              { opacity: 1, x: 0, stagger: 0.045, duration: 0.4 },
              0.2,
            );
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
          } else if (kind === "link") {
            timeline.fromTo(element, { x: small ? -10 : -18, opacity: 0 }, { x: 0, opacity: 1 });
          } else {
            // Paragraphs fade in place instead of making every block rise.
            timeline.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 0.5 });
          }
          scrollEntrance(element, timeline);
        });
      },
      sectionRef,
    );
    return () => media.revert();
  }, [sectionRef, ready]);
}

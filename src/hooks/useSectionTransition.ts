import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** One-time reveals; sections remain still and readable after entering. */
export function useSectionTransition(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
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
          if (element.getBoundingClientRect().bottom < 0 || element.dataset.motionDone) return;
          gsap.from(element, {
            y: context.conditions?.mobile ? 16 : 24,
            delay: Math.min(
              Array.from(element.parentElement?.children ?? []).indexOf(element) * 0.04,
              0.16,
            ),
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: element,
              start: "top 93%",
              once: true,
              onEnter: () => {
                element.dataset.motionDone = "true";
              },
            },
          });
        });
      },
      sectionRef,
    );
    return () => media.revert();
  }, [sectionRef]);
}

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionReady } from "@/components/motion-ready";

/** Replay entrances when scrolling into content; keep it still while reading. */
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
        section.querySelectorAll<HTMLElement>("[data-motion]").forEach((element) => {
          gsap.from(element, {
            y: context.conditions?.mobile ? 20 : 32,
            opacity: 0,
            delay: Math.min(
              Array.from(element.parentElement?.children ?? []).indexOf(element) * 0.04,
              0.16,
            ),
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "restart none restart reset",
            },
          });
        });
      },
      sectionRef,
    );
    return () => media.revert();
  }, [sectionRef, ready]);
}

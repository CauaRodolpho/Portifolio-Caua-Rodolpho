import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionReady } from "@/components/motion-ready";
import { scrollEntrance } from "@/lib/scroll-entrance";

/** React owns the word spans so translations never fight DOM text splitting. */
export function AnimatedHeading({
  text,
  as: Tag = "h2",
  className,
  id,
  variant,
}: {
  text: string;
  as?: "h2" | "h3" | "h4";
  className?: string;
  id?: string;
  variant?: "mask" | "fade";
}) {
  const root = useRef<HTMLHeadingElement>(null);
  const revealed = useRef(false);
  const ready = useMotionReady();
  useEffect(() => {
    if (!ready || revealed.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const element = root.current;
        if (!element) return;
        const masked = (variant ?? (Tag === "h2" ? "mask" : "fade")) === "mask";
        const animation = gsap.fromTo(
          element.querySelectorAll("[data-heading-word]"),
          {
            clipPath: masked ? "inset(0 100% 0 0)" : "none",
            opacity: masked ? 1 : 0,
          },
          {
            clipPath: masked ? "inset(0 0% 0 0)" : "none",
            opacity: 1,
            paused: true,
            duration: masked ? 0.65 : 0.4,
            stagger: masked ? 0.055 : 0.035,
            ease: "power3.out",
            onStart: () => {
              revealed.current = true;
            },
          },
        );
        scrollEntrance(element, animation);
      },
      root,
    );
    return () => media.revert();
  }, [text, ready, Tag, variant]);
  return (
    <Tag ref={root} className={className} id={id} aria-label={text}>
      <span aria-hidden="true">
        {text.split(" ").map((word, index) => (
          <span key={index}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
              <span data-heading-word className="inline-block">
                {word}
              </span>
            </span>{" "}
          </span>
        ))}
      </span>
    </Tag>
  );
}

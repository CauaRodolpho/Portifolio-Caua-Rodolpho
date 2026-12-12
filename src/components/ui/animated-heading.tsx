import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionReady } from "@/components/motion-ready";

/** React owns the word spans so translations never fight DOM text splitting. */
export function AnimatedHeading({
  text,
  as: Tag = "h2",
  className,
  id,
}: {
  text: string;
  as?: "h2" | "h3" | "h4";
  className?: string;
  id?: string;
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
        gsap.from(element.querySelectorAll("[data-heading-word]"), {
          yPercent: 105,
          opacity: 0,
          duration: 0.7,
          stagger: 0.065,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: element,
            start: "top 85%",
            toggleActions: "restart none restart reset",
            onEnter: () => {
              revealed.current = true;
            },
          },
        });
      },
      root,
    );
    return () => media.revert();
  }, [text, ready]);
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

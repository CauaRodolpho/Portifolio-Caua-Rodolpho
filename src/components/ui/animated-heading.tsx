import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
  useEffect(() => {
    if (revealed.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const element = root.current;
        if (!element) return;
        if (element.getBoundingClientRect().bottom < 0) {
          revealed.current = true;
          return;
        }
        gsap.from(element.querySelectorAll("[data-heading-word]"), {
          yPercent: 105,
          duration: 0.6,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: element,
            start: "top 92%",
            once: true,
            onEnter: () => {
              revealed.current = true;
            },
          },
        });
      },
      root,
    );
    return () => media.revert();
  }, [text]);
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

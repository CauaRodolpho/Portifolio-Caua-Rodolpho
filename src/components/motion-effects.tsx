import { useEffect, useRef } from "react";
import gsap from "gsap";
import "@/styles/motion.css";

const FINE_POINTER =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * Page-wide motion layer: a reading progress bar plus pointer effects that are
 * opted into with data attributes, so sections stay free of listener code.
 * - [data-spotlight]: a soft glow follows the pointer and the card tilts slightly.
 * - [data-magnetic]: the element leans toward the pointer and springs back.
 */
export function MotionEffects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      element.style.transform = `scaleX(${progress})`;
      element.style.opacity = progress > 0.01 ? "1" : "0";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER);
    let active: HTMLElement | null = null;
    let magnet: HTMLElement | null = null;
    let tilt: { x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null = null;
    let pull: { x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null = null;

    const leaveCard = () => {
      if (!active) return;
      active.classList.remove("is-spotlit");
      gsap.to(active, { rotationX: 0, rotationY: 0, duration: 0.6, ease: "power3.out" });
      active = null;
      tilt = null;
    };
    const leaveMagnet = () => {
      if (!magnet) return;
      gsap.to(magnet, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.45)" });
      magnet = null;
      pull = null;
    };

    const onMove = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") return;
      const target = event.target as Element | null;

      const card = target?.closest<HTMLElement>("[data-spotlight]") ?? null;
      if (card !== active) {
        leaveCard();
        if (card) {
          active = card;
          card.classList.add("is-spotlit");
          gsap.set(card, { transformPerspective: 1100 });
          tilt = {
            x: gsap.quickTo(card, "rotationY", { duration: 0.5, ease: "power3.out" }),
            y: gsap.quickTo(card, "rotationX", { duration: 0.5, ease: "power3.out" }),
          };
        }
      }
      if (active && tilt) {
        const box = active.getBoundingClientRect();
        const px = (event.clientX - box.left) / box.width;
        const py = (event.clientY - box.top) / box.height;
        active.style.setProperty("--spot-x", `${px * 100}%`);
        active.style.setProperty("--spot-y", `${py * 100}%`);
        tilt.x((px - 0.5) * 3);
        tilt.y((0.5 - py) * 3);
      }

      const nextMagnet = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (nextMagnet !== magnet) {
        leaveMagnet();
        if (nextMagnet) {
          magnet = nextMagnet;
          pull = {
            x: gsap.quickTo(nextMagnet, "x", { duration: 0.4, ease: "power3.out" }),
            y: gsap.quickTo(nextMagnet, "y", { duration: 0.4, ease: "power3.out" }),
          };
        }
      }
      if (magnet && pull) {
        const box = magnet.getBoundingClientRect();
        const strength = Number(magnet.dataset.magnetic) || 0.25;
        const limit = (value: number) => Math.max(-14, Math.min(14, value));
        pull.x(limit((event.clientX - (box.left + box.width / 2)) * strength));
        pull.y(limit((event.clientY - (box.top + box.height / 2)) * strength));
      }
    };
    const onLeaveWindow = () => {
      leaveCard();
      leaveMagnet();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeaveWindow);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeaveWindow);
      onLeaveWindow();
    };
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}

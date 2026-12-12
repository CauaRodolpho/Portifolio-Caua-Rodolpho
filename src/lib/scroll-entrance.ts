import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Rearm only when the whole section leaves the viewport, not near the entry line. */
export function scrollEntrance(element: HTMLElement, animation: gsap.core.Animation) {
  const section = element.closest("section") ?? element;
  let entered = false;
  const play = () => {
    if (entered) return;
    entered = true;
    animation.restart();
  };
  const reset = () => {
    const bounds = section.getBoundingClientRect();
    if (bounds.bottom > 0 && bounds.top < window.innerHeight) return;
    entered = false;
    animation.pause(0);
  };
  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onLeave: reset,
    onLeaveBack: reset,
  });
  ScrollTrigger.create({
    trigger: element,
    start: "top 88%",
    end: "bottom top",
    onEnter: play,
    onEnterBack: play,
    onRefresh: (self) => {
      if (self.isActive) play();
    },
  });
}

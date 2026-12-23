import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Toca uma vez só: quem volta para reler encontra o conteúdo pronto. */
export function scrollEntrance(element: HTMLElement, animation: gsap.core.Animation) {
  ScrollTrigger.create({
    trigger: element,
    start: "top 92%",
    once: true,
    onEnter: () => animation.play(),
  });
}

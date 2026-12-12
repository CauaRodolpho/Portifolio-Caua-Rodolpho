import { useEffect, useRef } from "react";
import "./character-reveal.css";

export function CharacterReveal() {
  const character = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = character.current;
    const scene = element?.closest(".story-scene");
    const image = element?.querySelector<HTMLImageElement>(".character-original");
    if (!element || !scene || !image) return;
    let frame = 0;
    let point: { x: number; y: number } | null = null;
    let pixels: Uint8ClampedArray | undefined;
    const sampleWidth = 128;
    const sampleHeight = 192;
    const readSilhouette = () => {
      const canvas = document.createElement("canvas");
      canvas.width = sampleWidth;
      canvas.height = sampleHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return;
      context.drawImage(image, 0, 0, sampleWidth, sampleHeight);
      pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data;
    };
    if (image.complete && image.naturalWidth) readSilhouette();
    image.addEventListener("load", readSilhouette);
    const hide = () => {
      element.removeAttribute("data-revealing");
    };
    const render = () => {
      frame = 0;
      if (!point) return;
      const rect = element.getBoundingClientRect();
      const scale = Math.min(rect.width / 1024, rect.height / 1536);
      const width = 1024 * scale;
      const height = 1536 * scale;
      const x = point.x - rect.left;
      const y = point.y - rect.top;
      const imageX = x - (rect.width - width) / 2;
      const imageY = y - (rect.height - height);
      if (
        imageX < 0 ||
        imageX >= width ||
        imageY < 0 ||
        imageY >= height ||
        getComputedStyle(element).visibility === "hidden"
      ) {
        hide();
        return;
      }
      const sampleX = Math.min(sampleWidth - 1, Math.floor((imageX / width) * sampleWidth));
      const sampleY = Math.min(sampleHeight - 1, Math.floor((imageY / height) * sampleHeight));
      if (pixels && pixels[(sampleY * sampleWidth + sampleX) * 4 + 3] < 100) {
        hide();
        return;
      }
      element.style.setProperty("--reveal-x", `${x}px`);
      element.style.setProperty("--reveal-y", `${y}px`);
      element.style.setProperty(
        "--reveal-radius",
        `${Math.min(120, Math.max(65, width * 0.24))}px`,
      );
      element.setAttribute("data-revealing", "");
    };
    const move = (event: Event) => {
      const pointer = event as PointerEvent;
      point = { x: pointer.clientX, y: pointer.clientY };
      if (!frame) frame = requestAnimationFrame(render);
    };
    const release = (event: Event) => {
      if ((event as PointerEvent).pointerType !== "mouse") hide();
    };
    scene.addEventListener("pointermove", move, { passive: true });
    scene.addEventListener("pointerdown", move, { passive: true });
    scene.addEventListener("pointerleave", hide);
    scene.addEventListener("pointerup", release);
    scene.addEventListener("pointercancel", hide);
    window.addEventListener("scroll", hide, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      image.removeEventListener("load", readSilhouette);
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerdown", move);
      scene.removeEventListener("pointerleave", hide);
      scene.removeEventListener("pointerup", release);
      scene.removeEventListener("pointercancel", hide);
      window.removeEventListener("scroll", hide);
    };
  }, []);

  return (
    <div className="story-character" ref={character} aria-hidden="true">
      <img
        className="character-original"
        src="/scene/character.png"
        alt=""
        width={1024}
        height={1536}
        fetchPriority="high"
      />
      <div className="character-casual-reveal">
        <img src="/scene/character-casual.png" alt="" width={1024} height={1536} decoding="async" />
      </div>
    </div>
  );
}

const PROJECT_WIDTHS = [800, 1280, 1920] as const;
const MOCKUP_PATTERN = /^\/projects\/4k\/(.+)\.webp$/;

export type ResponsiveImage = { src: string; srcSet?: string };

/**
 * Converte um mockup 4K em `src` + `srcSet` com as variantes geradas por
 * `scripts/optimize_images.py`. Outras imagens são devolvidas sem alteração.
 */
export function responsiveProjectImage(src: string): ResponsiveImage {
  const match = MOCKUP_PATTERN.exec(src);
  if (!match) return { src };
  const base = `/projects/sizes/${match[1]}`;
  return {
    src: `${base}-1280.webp`,
    srcSet: [
      ...PROJECT_WIDTHS.map((width) => `${base}-${width}.webp ${width}w`),
      `${src} 3840w`,
    ].join(", "),
  };
}

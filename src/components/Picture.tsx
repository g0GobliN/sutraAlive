/*
 * One raster, three files: the same drawing is published next to its source as
 * an AVIF and a WebP, so browsers take the smallest format they understand and
 * everything else falls back to the original PNG.
 *
 * `display: contents` on the wrapper (design.css) keeps the <img> the only box
 * in the layout, so every existing rule that sizes an image still applies.
 */
const RASTER = /\.(png|jpe?g)$/i;

type Props = {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  decoding?: "async" | "sync" | "auto";
  draggable?: boolean;
};

export function Picture({ src, ...image }: Props) {
  if (!RASTER.test(src)) return <img src={src} {...image} />;

  const stem = src.replace(RASTER, "");

  return (
    <picture>
      <source srcSet={`${stem}.avif`} type="image/avif" />
      <source srcSet={`${stem}.webp`} type="image/webp" />
      <img src={src} {...image} />
    </picture>
  );
}

/**
 * Image loader for the static (Hostinger) build.
 *
 * Next.js cannot resize images on request in a static export, so the photos
 * are pre-resized into public/images/sized/ by scripts/make-image-sizes.py.
 * This loader maps each <Image> request to the nearest pre-made width.
 */

// Keep in sync with WIDTHS in scripts/make-image-sizes.py
const WIDTHS = [128, 256, 384, 640, 828, 1200, 1600, 2000];

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  // Static imports arrive as e.g. /_next/static/media/car.1a2b3c4d.jpg
  const file = src.split("/").pop() || "";
  const name = file.replace(/\.[^.]+$/, "").replace(/[.-][0-9a-zA-Z_]{6,}$/, "");
  if (!/\.(jpe?g|png)$/i.test(file) || !name) return src;
  const w = WIDTHS.find((x) => x >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `/images/sized/${name}-${w}.webp`;
}

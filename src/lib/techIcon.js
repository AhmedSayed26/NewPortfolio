// Too detailed to be a small SVG (124 KB); next/image serves the WebP at icon size.
const WEBP = new Set(["zustand"]);

/** Path of an icon in public/icons/tech, or null without a slug. */
export function techIconPath(slug) {
  if (!slug) return null;
  return `/icons/tech/${slug}.${WEBP.has(slug) ? "webp" : "svg"}`;
}

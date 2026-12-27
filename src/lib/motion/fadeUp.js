import { EASE_OUT, gsap } from "@/lib/gsap";

/**
 * Fades targets in while they rise `y` px into place.
 * Everything else (stagger, delay, scrollTrigger...) goes straight to the tween.
 */
export function fadeUp(targets, { y = 40, duration = 1, ease = EASE_OUT, ...vars } = {}) {
  return gsap.fromTo(targets, { autoAlpha: 0, y }, { autoAlpha: 1, y: 0, duration, ease, ...vars });
}

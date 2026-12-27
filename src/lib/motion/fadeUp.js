import { EASE_OUT, gsap } from "@/lib/gsap";

/**
 * Fades targets in while they rise `y` px into place.
 * Everything else (stagger, delay, scrollTrigger...) goes straight to the tween.
 *
 * Only opacity is animated, never visibility: content further down the page
 * must stay readable by screen readers and reachable with Tab before it appears.
 * Pass prop="autoAlpha" for targets that CSS holds at visibility: hidden.
 */
export function fadeUp(targets, { y = 40, duration = 1, ease = EASE_OUT, prop = "opacity", ...vars } = {}) {
  return gsap.fromTo(targets, { [prop]: 0, y }, { [prop]: 1, y: 0, duration, ease, ...vars });
}

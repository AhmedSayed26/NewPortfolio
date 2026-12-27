import { scrollToTarget } from "@/lib/scroll";

/**
 * For content moved by scroll-driven transforms, which the browser cannot
 * scroll into view by itself: when keyboard focus lands on something hidden,
 * scroll the page to positionOf(element). Returns a cleanup function.
 */
export function revealOnFocus(root, positionOf) {
  const onFocus = ({ target }) => {
    if (target.matches(":focus-visible") && !isInView(target)) {
      scrollToTarget(positionOf(target));
    }
  };
  root.addEventListener("focusin", onFocus);
  return () => root.removeEventListener("focusin", onFocus);
}

// Fully on screen, and not covered by another layer.
function isInView(el) {
  const r = el.getBoundingClientRect();
  if (r.left < 0 || r.right > window.innerWidth || r.top < 0 || r.bottom > window.innerHeight) return false;
  const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return !!top && (el.contains(top) || top.contains(el));
}

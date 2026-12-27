"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import { useTheme } from "@/hooks/useTheme";
import { lockScroll, scrollToTarget, unlockScroll } from "@/lib/scroll";
import MenuAside from "./MenuAside";
import MenuLinks from "./MenuLinks";
import { useDialogKeys } from "./useDialogKeys";
import { useMenuTimeline } from "./useMenuTimeline";

/** Full-screen menu, drawn in the opposite theme to the page (its own data-theme). */
export default function Menu({ open, onClose, returnFocusRef }) {
  const rootRef = useRef(null);
  const wasOpen = useRef(false);
  const theme = useTheme();
  const tlRef = useMenuTimeline(rootRef);
  useDialogKeys(rootRef, open, onClose);

  // Play / reverse, lock scroll, move focus.
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;

    if (open) {
      wasOpen.current = true;
      lockScroll();
      tl.timeScale(1).play();
      // GSAP only shows the menu on its next tick, and hidden elements can't take focus
      rootRef.current.style.visibility = "visible";
      rootRef.current.querySelector("a, button")?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      wasOpen.current = false;
      tl.timeScale(1.6).reverse();
      unlockScroll();
      returnFocusRef?.current?.focus({ preventScroll: true });
    }
  }, [open, returnFocusRef, tlRef]);

  const goTo = (e, link) => {
    e.preventDefault();
    unlockScroll();
    onClose();
    scrollToTarget(link === "#home" ? 0 : link);
  };

  return (
    <div
      ref={rootRef}
      id="site-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      inert={!open}
      data-theme={theme === "dark" ? "light" : "dark"}
      suppressHydrationWarning
      className="invisible fixed inset-0 z-60 flex flex-col overflow-y-auto bg-background text-foreground"
      data-lenis-prevent
    >
      <div className="container flex items-center justify-between py-4 sm:py-5">
        <span data-menu-meta className="section-label">
          (Menu)
        </span>
        <Magnetic>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-brand-ink"
          >
            <RollText>Close</RollText>
            <X size={15} aria-hidden="true" />
          </button>
        </Magnetic>
      </div>

      <div className="container grid flex-1 content-center gap-12 py-10 md:grid-cols-[1fr_auto] md:items-end">
        <MenuLinks onNavigate={goTo} />
        <MenuAside />
      </div>
    </div>
  );
}

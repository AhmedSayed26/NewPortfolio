"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import { useTheme } from "@/components/ui/ThemeToggle";
import { EASE_IN_OUT, EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { lockScroll, scrollToTarget, unlockScroll } from "@/lib/scroll";
import { menuItems } from "@/data/navigation";
import { SocialLinks } from "@/data/socialLinks";
import { heroData } from "@/data/personal";

/**
 * Full-screen menu. It is drawn in the opposite theme to the page (its own
 * data-theme), drops in like a curtain and its links rise out of line masks.
 */
export default function Menu({ open, onClose, returnFocusRef, time }) {
  const rootRef = useRef(null);
  const tlRef = useRef(null);
  const wasOpen = useRef(false);
  const theme = useTheme();
  const menuTheme = theme === "dark" ? "light" : "dark";

  useGSAP(
    () => {
      const root = rootRef.current;
      const items = root.querySelectorAll("[data-menu-item]");
      const meta = root.querySelectorAll("[data-menu-meta]");
      const fast = prefersReducedMotion();

      gsap.set(root, { autoAlpha: 0 });
      tlRef.current = gsap
        .timeline({ paused: true })
        .set(root, { autoAlpha: 1 })
        .fromTo(
          root,
          { clipPath: "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: fast ? 0 : 0.8, ease: EASE_IN_OUT }
        )
        .fromTo(
          items,
          { yPercent: 110 },
          { yPercent: 0, duration: fast ? 0 : 0.9, stagger: 0.06, ease: EASE_OUT },
          fast ? 0 : "-=0.35"
        )
        .fromTo(
          meta,
          { autoAlpha: 0, y: 20 },
          { autoAlpha: 1, y: 0, duration: fast ? 0 : 0.6, stagger: 0.05, ease: EASE_OUT },
          fast ? 0 : "<0.2"
        );
    },
    { scope: rootRef }
  );

  // Play / reverse, lock scroll, move focus.
  useEffect(() => {
    const tl = tlRef.current;
    if (!tl) return;

    if (open) {
      wasOpen.current = true;
      lockScroll();
      tl.timeScale(1).play();
      rootRef.current.querySelector("a, button")?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      wasOpen.current = false;
      tl.timeScale(1.6).reverse();
      unlockScroll();
      returnFocusRef?.current?.focus({ preventScroll: true });
    }
  }, [open, returnFocusRef]);

  // Escape closes; Tab stays inside the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusables = rootRef.current.querySelectorAll("a[href], button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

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
      data-theme={menuTheme}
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
        <nav aria-label="Sections">
          <ul className="flex flex-col">
            {menuItems.map((item, i) => (
              <li key={item.id} className="overflow-clip border-b border-line first:border-t">
                <a
                  data-menu-item
                  href={item.link}
                  aria-label={item.ariaLabel}
                  onClick={(e) => goTo(e, item.link)}
                  className="group flex items-baseline gap-4 py-2 sm:gap-8"
                >
                  <span className="section-label w-8 shrink-0 tabular-nums">
                    ({String(i + 1).padStart(2, "0")})
                  </span>
                  <RollText
                    className="text-[clamp(2.5rem,8vw,7rem)] font-black uppercase leading-[0.95] tracking-tight [font-stretch:80%]"
                    hoverClassName="accent-word normal-case"
                  >
                    {item.label}
                  </RollText>
                  {item.badge && (
                    <span className="section-label hidden sm:inline">{item.badge}</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-8 md:min-w-56 md:pb-2">
          <div data-menu-meta>
            <p className="section-label mb-3">Socials</p>
            <ul className="flex flex-col gap-1.5">
              {SocialLinks.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-lg font-medium"
                  >
                    <RollText hoverClassName="accent-word">{social.name}</RollText>
                    <ArrowUpRight size={16} aria-hidden="true" className="text-muted-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div data-menu-meta>
            <p className="section-label mb-3">Local time</p>
            <p className="text-lg font-medium tabular-nums" suppressHydrationWarning>
              {heroData.location} — {time ?? "--:--:--"}
            </p>
          </div>

          <div data-menu-meta>
            <Magnetic>
              <a
                href={heroData.cta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-semibold text-brand-ink"
              >
                <RollText>{heroData.cta.label}</RollText>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </div>
  );
}

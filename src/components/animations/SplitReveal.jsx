"use client";

import { useRef } from "react";
import { EASE_OUT, gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const DEFAULT_STAGGER = { lines: 0.12, words: 0.04, chars: 0.025 };
const SPLIT_TYPES = { lines: "lines", words: "lines,words", chars: "lines,words,chars" };

/**
 * Splits its text and reveals it.
 *
 * variant="rise"   each line/word/char slides up out of a line mask (default)
 * variant="scrub"  words go from dim to full opacity as you scroll through
 *
 * trigger="scroll" plays when the element enters the viewport (default)
 * trigger="mount"  plays as soon as `play` is true (e.g. after the preloader)
 *
 * triggerEl: CSS selector of another element to watch instead of this one
 * (for text inside position: fixed layers such as the footer).
 *
 * The text is hidden by CSS ([data-split]) until it is split, so it never
 * flashes unstyled; with reduced motion it simply shows.
 */
export default function SplitReveal({
  as: Tag = "div",
  children,
  className,
  type = "lines",
  variant = "rise",
  trigger = "scroll",
  play = true,
  delay = 0,
  duration = 1.1,
  stagger,
  start = "top 85%",
  triggerEl,
  ...rest
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }
      if (trigger === "mount" && !play) return;

      const scrub = variant === "scrub";
      const watch = (triggerEl && document.querySelector(triggerEl)) || el;
      const unit = scrub ? "words" : type;

      SplitText.create(el, {
        type: SPLIT_TYPES[unit],
        mask: scrub ? undefined : "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        autoSplit: true,
        // lines keep whole words, so the text itself stays readable; words and
        // chars are hidden from screen readers behind an aria-label
        aria: unit === "lines" ? "none" : "auto",
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 });
          const targets = self[unit];

          if (scrub) {
            return gsap.fromTo(
              targets,
              { opacity: 0.15 },
              {
                opacity: 1,
                stagger: 0.1,
                ease: "none",
                scrollTrigger: { trigger: watch, start: "top 80%", end: "bottom 55%", scrub: true },
              }
            );
          }

          return gsap.from(targets, {
            yPercent: 110,
            duration,
            delay,
            ease: EASE_OUT,
            stagger: stagger ?? DEFAULT_STAGGER[unit],
            scrollTrigger:
              trigger === "scroll" ? { trigger: watch, start, once: true } : undefined,
          });
        },
      });
    },
    { scope: ref, dependencies: [play, type, variant, trigger, triggerEl] }
  );

  return (
    <Tag ref={ref} data-split="" className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}

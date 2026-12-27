"use client";

import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { setActiveSection } from "@/lib/sectionSpy";
import { subscribeTheme } from "@/lib/theme";
import { getPalette, mixPalettes, paletteToCss, registerToneUpdater, TONE_TOKENS } from "@/lib/tone";

// A section takes over once its top passes this line (fraction of the viewport).
const TAKEOVER = 0.65;
const DURATION = 1.2;

/**
 * Two jobs, both rendered last so they measure after the Work/Stack pins:
 * - the header's "Now" label: the section crossing the middle of the viewport;
 * - section tones: every main section (and the footer, #contact) may carry
 *   data-tone="invert" | "cobalt" | "yellow" | "graphite" | "signal". When a section's top passes 65% of the
 *   viewport the page colours ease to its tone (OKLab, 1.2s), from wherever
 *   they are, so scrolling back mid-change just turns them around.
 */
export default function ScrollSpy() {
  useGSAP(() => {
    const root = document.documentElement;

    // ---- Now label
    const spied = [...document.querySelectorAll("main section[id], #contact")];
    const inView = new Set();
    spied.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => {
          if (self.isActive) inView.add(el);
          else inView.delete(el);
          // last one in document order wins; none (e.g. the marquee) keeps the previous
          const current = spied.filter((s) => inView.has(s)).at(-1);
          if (current) setActiveSection(current.id);
        },
      });
    });

    // ---- Tones
    const sections = [...document.querySelectorAll("main > section, #contact")];
    let tops = [];
    let tone = null; // tone currently aimed at
    let shown = null; // palette on screen
    let tween = null;
    let applied = {};

    const measure = () => {
      tops = sections.map((el) => el.getBoundingClientRect().top + window.scrollY);
    };

    const write = (palette) => {
      shown = palette;
      const values = paletteToCss(palette);
      for (const token of TONE_TOKENS) {
        if (applied[token] !== values[token]) root.style.setProperty(token, values[token]);
      }
      applied = values;
    };

    const toneAt = (y) => {
      const line = y + window.innerHeight * TAKEOVER;
      let i = 0;
      while (i + 1 < tops.length && tops[i + 1] <= line) i++;
      return sections[i]?.dataset.tone || "base";
    };

    // Ease from whatever is on screen (even mid-tween) to the new tone.
    const update = () => {
      const next = toneAt(window.scrollY);
      if (next === tone) return;
      tone = next;
      const from = shown;
      const to = getPalette(root.dataset.theme, tone);
      tween?.kill();
      if (prefersReducedMotion()) {
        write(to);
        return;
      }
      const state = { t: 0 };
      tween = gsap.to(state, {
        t: 1,
        duration: DURATION,
        ease: "power2.inOut",
        onUpdate: () => write(mixPalettes(from, to, state.t)),
      });
    };

    // Jump without easing: first paint, refresh, theme switch.
    const snap = () => {
      tween?.kill();
      tone = toneAt(window.scrollY);
      write(getPalette(root.dataset.theme, tone));
    };

    measure();
    snap();
    const onRefresh = () => {
      measure();
      update();
    };
    ScrollTrigger.addEventListener("refresh", onRefresh);
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: update });
    const offTheme = subscribeTheme(snap);
    const offSync = registerToneUpdater(snap);

    return () => {
      ScrollTrigger.removeEventListener("refresh", onRefresh);
      st.kill();
      tween?.kill();
      offTheme();
      offSync();
      TONE_TOKENS.forEach((token) => root.style.removeProperty(token));
    };
  });

  return null;
}

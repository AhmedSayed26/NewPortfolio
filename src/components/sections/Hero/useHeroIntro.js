"use client";

import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { fadeUp } from "@/lib/motion";
import { BUILD_LOG, progressBar } from "./buildLog";

/**
 * Intro, once the preloader curtain lifts: the name rises as an outline, then
 * fills letter by letter while the build log prints.
 */
export function useHeroIntro(ref, isLoaded) {
  useGSAP(
    () => {
      if (!isLoaded) return;
      const root = ref.current;
      const items = root.querySelectorAll("[data-intro]");
      const name = root.querySelector("[data-hero-name] h1");
      const lines = gsap.utils.toArray("[data-build-line]", root);
      const bar = root.querySelector("[data-build-bar]");
      const pct = root.querySelector("[data-build-pct]");

      const showProgress = (p) => {
        bar.textContent = progressBar(p);
        pct.textContent = `${Math.round(p * 100)}%`;
      };

      // once built, the line masks open so the names can part on scroll
      const finish = () => {
        gsap.set(name, { "--f": 1 });
        name.classList.add("is-built");
        gsap.set(lines, { autoAlpha: 1 });
        showProgress(1);
      };

      if (prefersReducedMotion()) {
        gsap.set(items, { autoAlpha: 1 });
        finish();
        return;
      }

      fadeUp(items, { prop: "autoAlpha", y: 30, duration: 1.2, stagger: 0.08, delay: 0.7 });

      // each letter fills over its own slice of the progress, left to right
      const fillLetters = (p) => {
        const chars = name.querySelectorAll(".split-char");
        chars.forEach((char, i) => {
          const f = gsap.utils.clamp(0, 1, p * (chars.length + 2) - i - 1);
          char.style.setProperty("--f", f.toFixed(3));
        });
      };
      const printLines = (p) => {
        lines.forEach((line, i) => {
          if (p >= BUILD_LOG[i].at && !line.dataset.shown) {
            line.dataset.shown = "1";
            gsap.to(line, { autoAlpha: 1, duration: 0.25 });
          }
        });
      };

      // Build progress drives the fill, the log and the bar together.
      const progress = { p: 0 };
      gsap.set(lines, { autoAlpha: 0 });
      gsap.to(progress, {
        p: 1,
        duration: 1.9,
        delay: 0.9,
        ease: "power1.inOut",
        onUpdate() {
          fillLetters(progress.p);
          printLines(progress.p);
          showProgress(progress.p);
        },
        onComplete: finish,
      });
    },
    { scope: ref, dependencies: [isLoaded] }
  );
}

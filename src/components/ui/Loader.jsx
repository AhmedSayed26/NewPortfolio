"use client";

import { useRef } from "react";
import { EASE_IN_OUT, EASE_OUT, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { lockScroll, unlockScroll } from "@/lib/scroll";
import "@/styles/loader.css";

const NAME = "Ahmed Sayed";
const SEEN_KEY = "intro-seen";

function introSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

/**
 * Preloader: the name rises letter by letter while a counter runs 000 → 100,
 * then the letters leave and the whole layer lifts like a curtain.
 *
 * Later visits in the same tab session only get a short curtain.
 *
 * onComplete  fires as the curtain starts lifting (start the hero intro here)
 * onFinish    fires once the curtain is gone (unmount the loader here)
 */
export default function Loader({ onComplete, onFinish, duration = 1.8 }) {
  const rootRef = useRef(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;

      if (prefersReducedMotion()) {
        onComplete?.();
        onFinish?.();
        return;
      }

      const lift = (vars = {}) => ({
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.95,
        ease: EASE_IN_OUT,
        ...vars,
        onComplete: () => {
          // The scrollbar is back now; re-measure pins and triggers.
          ScrollTrigger.refresh();
          markIntroSeen();
          onFinish?.();
        },
      });

      if (introSeen()) {
        onComplete?.();
        gsap.to(root, lift({ duration: 0.7, delay: 0.1 }));
        return;
      }

      lockScroll();

      const counter = root.querySelector(".loader__counter");
      const chars = root.querySelectorAll(".loader__char");
      const meta = root.querySelectorAll(".loader__meta");
      const bar = root.querySelector(".loader__bar-fill");
      const count = { value: 0 };

      gsap
        .timeline({ defaults: { ease: EASE_OUT } })
        .fromTo(chars, { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.04 }, 0.1)
        .fromTo(meta, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.2)
        .to(
          count,
          {
            value: 100,
            duration,
            ease: "power2.inOut",
            onUpdate: () => {
              counter.textContent = String(Math.round(count.value)).padStart(3, "0");
            },
          },
          0.2
        )
        .to(bar, { scaleX: 1, duration, ease: "power2.inOut" }, 0.2)
        .to(chars, { yPercent: -110, duration: 0.6, stagger: 0.02, ease: "power3.in" })
        .to(meta, { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "<")
        .add(() => {
          unlockScroll();
          onComplete?.();
        })
        .to(root, lift());

      return () => unlockScroll();
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="loader" aria-hidden="true">
      <div className="loader__row">
        <span className="loader__meta">Ahmed Sayed ✦ Portfolio</span>
        <span className="loader__meta" suppressHydrationWarning>©{new Date().getFullYear()}</span>
      </div>

      <div className="loader__name">
        {[...NAME].map((char, i) => (
          <span key={i} className="loader__mask">
            <span className={`loader__char ${i > NAME.indexOf(" ") ? "accent-word" : ""}`}>
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        ))}
      </div>

      <div className="loader__row loader__row--bottom">
        <span className="loader__meta">Frontend Developer — Cairo</span>
        <span className="loader__counter loader__meta">000</span>
      </div>

      <div className="loader__bar-track">
        <div className="loader__bar-fill" />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FINE_POINTER, REDUCED_MOTION } from "@/lib/motion/media";

/**
 * "Inspect mode": hovering any element with data-inspect="h1.hero-name" draws a
 * DevTools-style box around it with its name and live size. The box glides
 * from one element to the next. Mouse only; decorative (aria-hidden).
 */
export default function Inspector() {
  const finePointer = useMediaQuery(FINE_POINTER);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);
  if (!finePointer) return null;
  return <InspectorInner reducedMotion={reducedMotion} />;
}

function InspectorInner({ reducedMotion }) {
  const boxRef = useRef(null);
  const nameRef = useRef(null);
  const sizeRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    const duration = reducedMotion ? 0 : 0.35;
    const to = (prop) => gsap.quickTo(box, prop, { duration, ease: "power3.out" });
    const x = to("x");
    const y = to("y");
    const w = to("width");
    const h = to("height");
    let target = null;
    let shown = false;

    const place = () => {
      if (!target) return;
      if (!target.isConnected) return hide();
      const r = target.getBoundingClientRect();
      if (shown) {
        x(r.left);
        y(r.top);
        w(r.width);
        h(r.height);
      } else {
        gsap.set(box, { x: r.left, y: r.top, width: r.width, height: r.height });
        x(r.left);
        y(r.top);
        w(r.width);
        h(r.height);
      }
      box.classList.toggle("is-top", r.top < 28);
      sizeRef.current.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    };

    const show = (el) => {
      target = el;
      nameRef.current.textContent = el.dataset.inspect;
      place();
      if (!shown) {
        shown = true;
        gsap.to(box, { autoAlpha: 1, duration: 0.2, overwrite: "auto" });
      }
      gsap.ticker.add(place); // follows scroll and transforms while hovered
    };

    function hide() {
      target = null;
      gsap.ticker.remove(place);
      if (!shown) return;
      shown = false;
      gsap.to(box, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
    }

    const onOver = (e) => {
      const el = e.target.closest?.("[data-inspect]");
      if (el === target) return;
      if (el) show(el);
      else hide();
    };
    const onLeave = (e) => {
      if (!e.relatedTarget) hide();
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onLeave);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onLeave);
      gsap.ticker.remove(place);
    };
  }, [reducedMotion]);

  return (
    <div ref={boxRef} aria-hidden="true" className="inspect-box">
      <span className="inspect-box__handle -left-[3px] -top-[3px]" />
      <span className="inspect-box__handle -right-[3px] -top-[3px]" />
      <span className="inspect-box__handle -bottom-[3px] -left-[3px]" />
      <span className="inspect-box__handle -bottom-[3px] -right-[3px]" />
      <span className="inspect-box__tag">
        <span ref={nameRef} className="inspect-box__name" />
        <span ref={sizeRef} className="inspect-box__size" />
      </span>
    </div>
  );
}

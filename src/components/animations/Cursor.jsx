"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FINE_POINTER, REDUCED_MOTION } from "@/lib/motion/media";

// Dot + trailing ring. Reacts to the nearest [data-cursor] ancestor:
//   data-cursor="link"            ring grows
//   data-cursor="view"            ring becomes a filled disc with a label
//   data-cursor-label="Open"      label text for "view" (default "View")
//   data-cursor="hide"            cursor hidden (e.g. over an iframe)
// Plain <a> and <button> count as "link". Renders nothing on touch devices.
export default function Cursor() {
  const finePointer = useMediaQuery(FINE_POINTER);
  const reducedMotion = useMediaQuery(REDUCED_MOTION);

  if (!finePointer) return null;
  return <CursorInner reducedMotion={reducedMotion} />;
}

function CursorInner({ reducedMotion }) {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 });

    const lag = reducedMotion ? 0 : 0.45;
    const dotX = gsap.quickTo(dot, "x", { duration: reducedMotion ? 0 : 0.08, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: reducedMotion ? 0 : 0.08, ease: "power3" });
    const ringX = gsap.quickTo(ring, "x", { duration: lag, ease: "power3" });
    const ringY = gsap.quickTo(ring, "y", { duration: lag, ease: "power3" });

    let visible = false;
    let mode = "default";

    const setMode = (next, text) => {
      if (next === mode && next !== "view") return;
      mode = next;
      ring.dataset.mode = next;
      dot.dataset.mode = next;
      label.textContent = next === "view" ? text || "View" : "";
    };

    const onMove = (e) => {
      if (!visible) {
        visible = true;
        gsap.set([dot, ring], { x: e.clientX, y: e.clientY });
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
      }
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
    };

    const onOver = (e) => {
      const target = e.target instanceof Element ? e.target : null;
      const tagged = target?.closest("[data-cursor]");
      if (tagged) {
        setMode(tagged.dataset.cursor, tagged.dataset.cursorLabel);
        return;
      }
      const interactive = target?.closest("a, button, [role='button'], label, summary");
      setMode(interactive ? "link" : "default");
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };

    const onDown = () => ring.classList.add("is-pressed");
    const onUp = () => ring.classList.remove("is-pressed");

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden="true" className="cursor-layer">
      <div ref={ringRef} className="cursor-ring" data-mode="default">
        <span ref={labelRef} className="cursor-label" />
      </div>
      <div ref={dotRef} className="cursor-dot" data-mode="default" />
    </div>
  );
}

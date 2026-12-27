"use client";

import { useRef } from "react";
import { useLoading } from "@/hooks/useLoading";
import { useTheme } from "@/hooks/useTheme";
import { useHeroExit } from "./useHeroExit";
import { useHeroIntro } from "./useHeroIntro";
import { useNameWidth } from "./useNameWidth";

/** The hero's <section> and its motion. */
export default function HeroMotion({ children, ...rest }) {
  const ref = useRef(null);
  const { isLoaded } = useLoading();
  // Own data-theme: the hero keeps the base colours while the page tone
  // (ScrollSpy) shifts behind it as it shrinks into a card.
  const theme = useTheme();

  useHeroIntro(ref, isLoaded);
  useNameWidth(ref);
  useHeroExit(ref);

  return (
    <section ref={ref} data-theme={theme} suppressHydrationWarning {...rest}>
      {children}
    </section>
  );
}

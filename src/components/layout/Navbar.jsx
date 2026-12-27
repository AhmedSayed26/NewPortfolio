"use client";

import { useRef, useState } from "react";
import { useLoading } from "@/components/layout/AppShell";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import ThemeToggle from "@/components/ui/ThemeToggle";
import Menu from "@/components/layout/Menu";
import { EASE_OUT, gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { useClock } from "@/hooks/useClock";
import { heroData } from "@/data/personal";
import { menuItems } from "@/data/navigation";
import { useActiveSection } from "@/lib/sectionSpy";

const sectionNames = Object.fromEntries(
  menuItems.map((item) => [item.id, item.id === "home" ? "Index" : item.label])
);

export default function Navbar() {
  const { isLoaded } = useLoading();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);
  const time = useClock(heroData.timeZone);

  const progressRef = useRef(null);
  const active = useActiveSection();
  const activeIndex = Math.max(0, menuItems.findIndex((item) => item.id === active));

  // Glass background once scrolled, plus the page progress bar.
  useGSAP(() => {
    const header = headerRef.current;
    const setProgress = gsap.quickSetter(progressRef.current, "scaleX");
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        header.classList.toggle("is-scrolled", self.scroll() > 40);
        setProgress(self.progress);
      },
    });
  });

  // Slide in after the preloader.
  useGSAP(
    () => {
      if (!isLoaded) return;
      const inner = headerRef.current.querySelector("[data-intro]");
      if (prefersReducedMotion()) {
        gsap.set(inner, { autoAlpha: 1 });
        return;
      }
      gsap.fromTo(
        inner,
        { autoAlpha: 0, yPercent: -60 },
        { autoAlpha: 1, yPercent: 0, duration: 1.2, delay: 0.5, ease: EASE_OUT }
      );
    },
    { scope: headerRef, dependencies: [isLoaded] }
  );

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        className="pointer-events-none relative inset-x-0 top-0 z-51 h-0.5 origin-left bg-brand"
        style={{ transform: "scaleX(0)" }}
      />
      <header
        ref={headerRef}
        className="site-header relative inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500 [&.is-scrolled]:bg-background/70 [&.is-scrolled]:backdrop-blur-md"
      >
        <div data-intro className="container flex items-center justify-between gap-4 py-4 sm:py-5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget(0);
            }}
            aria-label={`${heroData.firstName} ${heroData.lastName}, back to top`}
            className="flex items-center gap-1.5 text-base font-bold tracking-tight"
          >
            <RollText hoverClassName="accent-word">
              {heroData.firstName} {heroData.lastName}
            </RollText>
            <span aria-hidden="true" className="text-brand-text">✦</span>
          </a>

          <div className="section-label hidden items-center gap-6 md:flex">
            <span className="flex items-center gap-3 rounded-full border border-line px-3.5 py-1.5">
              <span className="flex items-center gap-2 text-foreground">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
                Now
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{String(activeIndex).padStart(2, "0")}</span>
              <span className="now-label text-foreground">
                <span key={active} className="now-label__item">
                  {sectionNames[active] ?? "Index"}
                </span>
              </span>
            </span>
            <span>
              {heroData.location}{" "}
              <time className="tabular-nums text-foreground" suppressHydrationWarning>
                {time ?? "--:--:--"}
              </time>
            </span>
            {heroData.available && (
              <span className="hidden items-center gap-2 text-foreground xl:flex">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-70" />
                  <span className="relative size-2 rounded-full bg-brand" />
                </span>
                Open to work
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Magnetic strength={0.5}>
              <ThemeToggle />
            </Magnetic>
            <Magnetic>
              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                className="flex h-9 items-center gap-3 rounded-full border border-line px-4 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
              >
                <RollText>Menu</RollText>
                <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-2/3 bg-current" />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </header>

      <Menu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={menuButtonRef}
        time={time}
      />
    </>
  );
}

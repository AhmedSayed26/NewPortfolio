"use client";

import { useCallback, useRef, useState } from "react";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import Menu from "@/components/layout/Menu";
import ScrollTo from "@/components/ui/ScrollTo";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { heroData } from "@/data/personal";
import { useLoading } from "@/hooks/useLoading";
import NavStatus from "./NavStatus";
import { useHeaderMotion } from "./useHeaderMotion";

export default function Navbar() {
  const { isLoaded } = useLoading();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const progressRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useHeaderMotion({ headerRef, progressRef, isLoaded });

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
          <Logo />
          <NavStatus />

          <div className="flex items-center gap-2 sm:gap-3">
            <Magnetic strength={0.5}>
              <ThemeToggle />
            </Magnetic>
            <Magnetic>
              <MenuButton ref={menuButtonRef} open={menuOpen} onClick={() => setMenuOpen(true)} />
            </Magnetic>
          </div>
        </div>
      </header>

      <Menu open={menuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
    </>
  );
}

function Logo() {
  return (
    <ScrollTo
      to="#home"
      aria-label={`${heroData.firstName} ${heroData.lastName}, back to top`}
      className="flex items-center gap-1.5 text-base font-bold tracking-tight"
    >
      <RollText hoverClassName="accent-word">
        {heroData.firstName} {heroData.lastName}
      </RollText>
      <span aria-hidden="true" className="text-brand-text">✦</span>
    </ScrollTo>
  );
}

function MenuButton({ ref, open, onClick }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls="site-menu"
      className="flex h-9 items-center gap-3 rounded-full border border-line px-4 text-sm font-medium transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background"
    >
      <RollText>Menu</RollText>
      <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
        <span className="h-px w-full bg-current" />
        <span className="h-px w-2/3 bg-current" />
      </span>
    </button>
  );
}

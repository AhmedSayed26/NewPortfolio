"use client";

import { useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLoading } from "@/components/layout/AppShell";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import SplitReveal from "@/components/animations/SplitReveal";
import { EASE_IN_OUT, EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { heroData } from "@/data/personal";
import { SocialLinks } from "@/data/socialLinks";
import { useTheme } from "@/components/ui/ThemeToggle";

// font-stretch range (%) for the first name's letters; Mona Sans goes 75–125.
const NAME_WIDTH = { min: 80, max: 118 };

// The "Live Build" log: each line prints as the name builds (at progress `at`, 0..1).
const BUILD_LOG = [
  { at: 0, text: "$ next build --hero" },
  { at: 0.15, text: "▲ compiling Hero.jsx" },
  { at: 0.4, text: "✓ font · Mona Sans 80%" },
  { at: 0.65, text: "✓ glyphs · 10 rendered" },
  { at: 1, text: "✓ ready — open to work" },
];
const BAR = 14; // cells in the progress bar


export default function Hero() {
  const { isLoaded } = useLoading();
  const ref = useRef(null);
  // Own data-theme: the hero keeps the base colours while the page tone
  // (ScrollSpy) shifts behind it as it shrinks into a card.
  const theme = useTheme();

  // Intro, once the preloader curtain lifts: the name rises as an outline,
  // then fills letter by letter while the build log prints.
  useGSAP(
    () => {
      if (!isLoaded) return;
      const root = ref.current;
      const items = root.querySelectorAll("[data-intro]");
      const name = root.querySelector("[data-hero-name] h1");
      const lines = gsap.utils.toArray("[data-build-line]", root);
      const bar = root.querySelector("[data-build-bar]");
      const pct = root.querySelector("[data-build-pct]");

      // once built, the line masks open so the names can part on scroll
      const finish = () => {
        gsap.set(name, { "--f": 1 });
        name.classList.add("is-built");
        gsap.set(lines, { autoAlpha: 1 });
        if (bar) bar.textContent = "█".repeat(BAR);
        if (pct) pct.textContent = "100%";
      };

      if (prefersReducedMotion()) {
        gsap.set(items, { autoAlpha: 1 });
        finish();
        return;
      }

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.08, delay: 0.7, ease: EASE_OUT }
      );

      // Build progress drives the fill, the log and the bar together.
      const progress = { p: 0 };
      gsap.set(lines, { autoAlpha: 0 });
      gsap.to(progress, {
        p: 1,
        duration: 1.9,
        delay: 0.9,
        ease: "power1.inOut",
        onUpdate() {
          const p = progress.p;
          const chars = name.querySelectorAll(".split-char");
          const n = chars.length;
          chars.forEach((char, i) => {
            // each letter fills over its own slice of the progress, left to right
            const f = gsap.utils.clamp(0, 1, p * (n + 2) - i - 1);
            char.style.setProperty("--f", f.toFixed(3));
          });
          lines.forEach((line, i) => {
            if (p >= BUILD_LOG[i].at && !line.dataset.shown) {
              line.dataset.shown = "1";
              gsap.to(line, { autoAlpha: 1, duration: 0.25 });
            }
          });
          const cells = Math.round(p * BAR);
          if (bar) bar.textContent = "█".repeat(cells) + "░".repeat(BAR - cells);
          if (pct) pct.textContent = `${Math.round(p * 100)}%`;
        },
        onComplete: finish,
      });
    },
    { scope: ref, dependencies: [isLoaded] }
  );

  // The first name breathes with the cursor: letters near it widen (Mona Sans wdth axis).
  useGSAP(
    () => {
      const section = ref.current;
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      if (!fine || prefersReducedMotion()) return;
      const setters = new WeakMap();
      const setter = (char) => {
        if (!setters.has(char)) {
          gsap.set(char, { "--w": NAME_WIDTH.min });
          setters.set(char, gsap.quickTo(char, "--w", { duration: 0.7, ease: "power3.out" }));
        }
        return setters.get(char);
      };
      const chars = () => section.querySelectorAll("[data-hero-first] .split-char");

      const onMove = (e) => {
        const reach = window.innerWidth * 0.3;
        chars().forEach((char) => {
          const r = char.getBoundingClientRect();
          const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
          const k = Math.max(0, 1 - d / reach);
          setter(char)(NAME_WIDTH.min + (NAME_WIDTH.max - NAME_WIDTH.min) * k * k);
        });
      };
      const onLeave = () => chars().forEach((char) => setter(char)(NAME_WIDTH.min));

      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerleave", onLeave);
      return () => {
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: ref }
  );

  // Scrolling away: the hero shrinks into a rounded card over the next
  // section's colour while AHMED and Sayed part and the rest fades.
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const stage = ref.current.querySelector("[data-hero-stage]");
      const small = () => window.innerWidth < 768;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      tl.to(
        stage,
        {
          clipPath: () =>
            small() ? "inset(10px 10px 10px 10px round 22px)" : "inset(18px 28px 18px 28px round 36px)",
          duration: 0.3,
          ease: "power1.out",
        },
        0
      )
        .to("[data-hero-first]", { xPercent: -6, yPercent: -30, autoAlpha: 0.25 }, 0)
        .to("[data-hero-last]", { xPercent: 6, yPercent: 30, autoAlpha: 0.25 }, 0)
        .to("[data-hero-bottom], [data-hero-log], [data-hero-meta]", { y: -80, autoAlpha: 0 }, 0);
    },
    { scope: ref }
  );

  return (
    <section
      id="home"
      ref={ref}
      data-theme={theme}
      suppressHydrationWarning
      className="relative"
    >
      <div
        data-hero-stage
        className="relative flex min-h-svh flex-col overflow-clip bg-background pb-8 pt-24 text-foreground sm:pt-0"
      >
        <div className="container flex flex-1 flex-col">
          <div data-intro data-hero-meta className="section-label flex justify-between gap-4">
            <span>
              (00) — Portfolio
              {/* <span className="ml-3 hidden text-brand-text [@media(hover:hover)_and_(pointer:fine)]:inline">
                ⌘ Inspect: hover anything
              </span> */}
            </span>
            <span className="hidden sm:inline">
              {heroData.role} — {heroData.location}
            </span>
          </div>

          <div className="relative my-auto py-8">
            <div data-hero-name  className="relative z-10 origin-center will-change-transform">
              <SplitReveal
                as="h1"
                type="chars"
                trigger="mount"
                play={isLoaded}
                delay={0.1}
                stagger={0.035}
                duration={1.3}
                className="hero-build text-[26vw] font-black uppercase leading-[0.82] tracking-[-0.04em] [font-stretch:80%] md:text-[22vw] 2xl:text-[25rem] [&_.split-line-mask]:-mb-[0.25em] [&_.split-line-mask]:pb-[0.25em]"
              >
                <span data-hero-first className="hero-first block will-change-transform">
                  {heroData.firstName}
                </span>{" "}
                <span
                  data-hero-last
                  className="hero-last accent-word block pr-[0.04em] text-right normal-case tracking-normal will-change-transform"
                >
                  {heroData.lastName}
                </span>
              </SplitReveal>
            </div>

            {/* the live build log (large screens) */}
            <div
              data-hero-log
              aria-hidden="true"
              className="absolute right-0 top-0 z-20 hidden lg:block"
            >
              <div
                data-intro
                className="rounded-xl border border-line bg-surface/85 px-4 py-3 sm:mt-5 font-mono text-[11px] leading-relaxed shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)] backdrop-blur-md"
              >
                {BUILD_LOG.map((line, i) => (
                  <div
                    key={line.text}
                    data-build-line
                    className={i === BUILD_LOG.length - 1 ? "text-brand-text" : i === 0 ? "" : "text-muted-foreground"}
                  >
                    {line.text}
                  </div>
                ))}
                <div className="mt-1.5 flex items-center gap-2">
                  <span data-build-bar className="tracking-[-0.1em] text-brand-text">
                    {"░".repeat(BAR)}
                  </span>
                  <span data-build-pct className="tabular-nums">0%</span>
                </div>
              </div>
            </div>
          </div>

          <div
            data-hero-bottom
            className="grid gap-8 md:grid-cols-[1.3fr_auto_1fr] md:items-end md:gap-12"
          >
            <div data-intro className="max-w-md">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {heroData.intro}
              </p>
              <p className="mt-4 text-xl font-medium sm:text-2xl">
                I build <Rotator words={heroData.building} play={isLoaded} />
              </p>
            </div>

            <div data-intro className="justify-self-start md:justify-self-center">
              <Magnetic strength={0.4} innerStrength={0.2}>
                <a
                  href={heroData.cta.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid size-28 place-items-center rounded-full bg-brand font-semibold text-brand-ink sm:size-32"
                >
                  <span data-magnetic-inner className="flex flex-col items-center gap-1">
                    <ArrowUpRight
                      size={26}
                      aria-hidden="true"
                      className="transition-transform duration-500 group-hover:rotate-45"
                    />
                    <RollText>{heroData.cta.label}</RollText>
                  </span>
                </a>
              </Magnetic>
            </div>

            <div data-intro className="flex items-end justify-between gap-6 md:justify-end md:gap-10">
              <ul className="flex flex-col gap-1">
                {SocialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium"
                    >
                      <RollText hoverClassName="accent-word">{social.name}</RollText>
                      <ArrowUpRight size={14} aria-hidden="true" className="text-muted-foreground" />
                    </a>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => scrollToTarget("#about")}
                className="section-label flex flex-col items-center gap-3"
              >
                <span className="[writing-mode:vertical-rl]">Scroll</span>
                <span aria-hidden="true" className="scroll-cue relative h-14 w-px overflow-clip bg-line" />
                <ArrowDown size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// "I build ___": words roll through a one-line mask.
function Rotator({ words, play }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (!play || prefersReducedMotion() || words.length < 2) return;
      const items = gsap.utils.toArray(ref.current.children);
      gsap.set(items, { y: 0, yPercent: 110 });
      gsap.set(items[0], { yPercent: 0 });

      const tl = gsap.timeline({ repeat: -1, delay: 2.5 });
      items.forEach((current, i) => {
        const next = items[(i + 1) % items.length];
        tl.to(current, { yPercent: -110, duration: 0.8, ease: EASE_IN_OUT })
          .fromTo(next, { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: EASE_IN_OUT }, "<")
          .to({}, { duration: 1.8 });
      });
    },
    { scope: ref, dependencies: [play] }
  );

  return (
    <span ref={ref} className="relative inline-grid overflow-clip pb-[0.08em] align-bottom">
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden={i > 0 || undefined}
          className="accent-word col-start-1 row-start-1"
          style={i > 0 ? { transform: "translateY(110%)" } : undefined}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

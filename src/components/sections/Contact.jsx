"use client";

import { useRef } from "react";
import Marquee from "@/components/animations/Marquee";
import { useTheme } from "@/components/ui/ThemeToggle";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { heroData } from "@/data/personal";

const Star = () => (
  <span aria-hidden="true" className="mx-[0.35em] inline-block text-[0.6em]">
    ✦
  </span>
);

// Two crossing marquee bands before the footer: a lime one you can click to
// start a conversation, and an outlined one running the other way. The stage
// holds for one extra screen and shrinks back while the contact footer slides
// up over it (Footer.jsx's negative margin), like About under Projects.
export default function Contact() {
  const ref = useRef(null);
  const theme = useTheme();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add({ wide: "(min-width: 768px)", narrow: "(max-width: 767px)" }, ({ conditions }) => {
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: document.getElementById("contact"),
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          })
          .fromTo(
            "[data-cta-stage]",
            { scale: 1, borderRadius: 0 },
            conditions.wide ? { scale: 0.7, borderRadius: 48 } : { scale: 0.75, borderRadius: 32 },
            0
          )
          .fromTo("[data-cta-dim]", { opacity: 0 }, { opacity: 0.55 }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      aria-label="Let's work together"
      className="relative motion-safe:after:block motion-safe:after:h-svh motion-safe:after:content-['']"
    >
      {/* its own data-theme keeps the base colours while the page eases to the footer's red */}
      <div
        data-cta-stage
        data-theme={theme}
        suppressHydrationWarning
        className="relative flex flex-col justify-center overflow-clip bg-background py-24 text-foreground motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:py-36"
      >
      <div className="relative z-10 -rotate-3 scale-110">
        <a
          href={heroData.cta.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="view"
          data-cursor-label="Say hi"
          className="block bg-brand py-4 text-brand-ink md:py-6"
        >
          <Marquee
            speed={70}
            trackClassName="text-[clamp(2.75rem,8vw,8rem)] font-black uppercase leading-none tracking-[-0.03em] [font-stretch:80%]"
          >
            <span className="flex items-center whitespace-nowrap pr-[0.35em]">
              Let&apos;s work{" "}
              <em className="accent-word mx-[0.25em] normal-case tracking-normal text-brand-ink!">
                together
              </em>
              <Star />
            </span>
          </Marquee>
        </a>
      </div>

      <div className="relative mt-12 rotate-2 scale-110 border-y border-line bg-background py-4 md:mt-20 md:py-6">
        <Marquee
          speed={50}
          direction={-1}
          trackClassName="text-[clamp(2.25rem,6vw,6rem)] font-black uppercase leading-none tracking-[-0.02em] [font-stretch:80%]"
        >
          <span className="marquee-outline flex items-center whitespace-nowrap pr-[0.35em]">
            Create something{" "}
            <em className="accent-word mx-[0.25em] normal-case tracking-normal">amazing</em>
            <Star />
            From ideas to{" "}
            <em className="accent-word mx-[0.25em] normal-case tracking-normal">interfaces</em>
            <Star />
          </span>
        </Marquee>
      </div>

      {/* darkens the stage as the footer covers it */}
      <div data-cta-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />
      </div>
    </section>
  );
}

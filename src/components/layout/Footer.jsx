"use client";

import { useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import SplitReveal from "@/components/animations/SplitReveal";
import { EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/scroll";
import { useClock } from "@/hooks/useClock";
import { heroData } from "@/data/personal";
import { menuItems } from "@/data/navigation";
import { SocialLinks } from "@/data/socialLinks";

/**
 * Contact footer. At least one screen tall and pulled up one screen, so it
 * slides over the held, shrinking marquee stage (sections/Contact.jsx).
 */
export default function Footer() {
  const wrapperRef = useRef(null);
  const footerRef = useRef(null);
  const time = useClock(heroData.timeZone);

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const footer = footerRef.current;

      const items = footer.querySelectorAll("[data-footer-item]");
      const wordmark = footer.querySelector("[data-footer-wordmark]");

      if (prefersReducedMotion()) {
        gsap.set(items, { autoAlpha: 1 });
        return;
      }

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: EASE_OUT,
          scrollTrigger: { trigger: wrapper, start: "top 60%", once: true },
        }
      );
      gsap.fromTo(
        wordmark,
        { yPercent: 60 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: wrapper, start: "top bottom", end: "bottom bottom", scrub: true },
        }
      );
    },
    { scope: wrapperRef }
  );

  const sections = menuItems.filter((item) => item.id !== "contact");

  return (
    <div
      id="contact"
      data-tone="signal"
      ref={wrapperRef}
      className="relative z-20 w-full motion-safe:-mt-[100svh] motion-safe:rounded-t-[2rem] motion-safe:shadow-[0_-24px_80px_rgb(0_0_0/0.28)] md:motion-safe:rounded-t-[2.5rem]"
    >
      <footer
        ref={footerRef}
        className="relative flex min-h-svh w-full flex-col overflow-clip rounded-t-[inherit] bg-background pt-16 text-foreground md:pt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1/3 left-1/2 h-[70%] w-[90%] -translate-x-1/2 rounded-[50%] bg-brand opacity-[0.07] blur-[120px]"
        />

        <div className="container relative">
          <div className="section-label flex items-center justify-between gap-4 border-b border-line pb-4">
            <span className="whitespace-nowrap">(05) Contact</span>
            {heroData.available && (
              <span className="flex items-center gap-2 whitespace-nowrap text-foreground">
                <span className="size-2 rounded-full bg-brand" />
                Available<span className="hidden sm:inline"> for new projects</span>
              </span>
            )}
          </div>

          <SplitReveal
            as="h2"
            type="words"
            triggerEl="#contact"
            start="top 70%"
            className="mt-10 text-[clamp(3rem,9vw,9.5rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] [font-stretch:80%]"
          >
            Have an idea? <br />
            Let&apos;s <em className="accent-word normal-case tracking-normal">talk</em>
          </SplitReveal>

          <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div data-footer-item>
              <Magnetic strength={0.25}>
                <a
                  href={heroData.cta.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-4 rounded-full bg-brand py-3 pl-7 pr-3 text-lg font-semibold text-brand-ink sm:text-xl"
                >
                  <RollText>Start a project</RollText>
                  <span className="grid size-11 place-items-center rounded-full bg-brand-ink text-brand transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </a>
              </Magnetic>
            </div>

            <div data-footer-item>
              <p className="section-label mb-3">Socials</p>
              <ul className="flex flex-col gap-1.5">
                {SocialLinks.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium"
                    >
                      <RollText hoverClassName="accent-word">{social.name}</RollText>
                      <ArrowUpRight size={14} aria-hidden="true" className="text-muted-foreground" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div data-footer-item className="hidden md:block">
              <p className="section-label mb-3">Menu</p>
              <ul className="flex flex-col gap-1.5">
                {sections.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.link}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToTarget(item.link === "#home" ? 0 : item.link);
                      }}
                      className="font-medium"
                    >
                      <RollText hoverClassName="accent-word">{item.label}</RollText>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div data-footer-item>
              <p className="section-label mb-3">Local time</p>
              <p className="font-medium tabular-nums" suppressHydrationWarning>
                {heroData.location}
                <br />
                {time ?? "--:--:--"}
              </p>
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="relative mt-auto overflow-clip px-[2vw] pt-14 md:pt-16">
          <p
            data-footer-wordmark
            className="whitespace-nowrap pb-[0.12em] text-center text-[14.2vw] font-black uppercase leading-[0.78] tracking-[-0.04em] [font-stretch:80%]"
          >
            {heroData.firstName} <span className="accent-word normal-case tracking-normal">{heroData.lastName}</span>
          </p>
        </div>

        <div className="container relative flex flex-col items-center justify-between gap-4 border-t border-line py-6 text-sm text-muted-foreground sm:flex-row">
          <span suppressHydrationWarning>
            © {new Date().getFullYear()} {heroData.firstName} {heroData.lastName}
          </span>
          <span className="hidden md:inline">Built with Next.js, GSAP &amp; Lenis</span>
          <Magnetic strength={0.5}>
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              className="group flex items-center gap-2 rounded-full border border-line py-2 pl-4 pr-2 font-medium text-foreground transition-colors hover:border-foreground"
            >
              <RollText>Back to top</RollText>
              <span className="grid size-7 place-items-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:-translate-y-0.5">
                <ArrowUp size={14} aria-hidden="true" />
              </span>
            </button>
          </Magnetic>
        </div>
      </footer>
    </div>
  );
}

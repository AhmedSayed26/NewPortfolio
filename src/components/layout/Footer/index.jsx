import { ArrowUp } from "lucide-react";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import SplitReveal from "@/components/animations/SplitReveal";
import ScrollTo from "@/components/ui/ScrollTo";
import { heroData } from "@/data/personal";
import FooterColumns from "./FooterColumns";
import FooterMotion from "./FooterMotion";

/**
 * Contact footer. At least one screen tall and pulled up one screen, so it
 * slides over the held, shrinking marquee stage (sections/Contact).
 */
export default function Footer() {
  return (
    <FooterMotion
      id="contact"
      data-tone="signal"
      className="relative z-20 w-full motion-safe:-mt-[100svh] motion-safe:rounded-t-[2rem] motion-safe:shadow-[0_-24px_80px_rgb(0_0_0/0.28)] md:motion-safe:rounded-t-[2.5rem]"
    >
      <footer className="relative flex min-h-svh w-full flex-col overflow-clip rounded-t-[inherit] bg-background pt-16 text-foreground md:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1/3 left-1/2 h-[70%] w-[90%] -translate-x-1/2 rounded-[50%] bg-brand opacity-[0.07] blur-[120px]"
        />

        <div className="container relative">
          <Label />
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
          <FooterColumns />
        </div>

        <Wordmark />
        <BottomBar />
      </footer>
    </FooterMotion>
  );
}

function Label() {
  return (
    <div className="section-label flex items-center justify-between gap-4 border-b border-line pb-4">
      <span className="whitespace-nowrap">(05) Contact</span>
      {heroData.available && (
        <span className="flex items-center gap-2 whitespace-nowrap text-foreground">
          <span className="size-2 rounded-full bg-brand" />
          Available<span className="hidden sm:inline"> for new projects</span>
        </span>
      )}
    </div>
  );
}

function Wordmark() {
  return (
    <div aria-hidden="true" className="relative mt-auto overflow-clip px-[2vw] pt-14 md:pt-16">
      <p
        data-footer-wordmark
        className="whitespace-nowrap pb-[0.12em] text-center text-[14.2vw] font-black uppercase leading-[0.78] tracking-[-0.04em] [font-stretch:80%]"
      >
        {heroData.firstName} <span className="accent-word normal-case tracking-normal">{heroData.lastName}</span>
      </p>
    </div>
  );
}

function BottomBar() {
  return (
    <div className="container relative flex flex-col items-center justify-between gap-4 border-t border-line py-6 text-sm text-muted-foreground sm:flex-row">
      <span>
        © {new Date().getFullYear()} {heroData.firstName} {heroData.lastName}
      </span>
      <span className="hidden md:inline">Built with Next.js, GSAP &amp; Lenis</span>
      <Magnetic strength={0.5}>
        <ScrollTo
          as="button"
          to="#home"
          className="group flex items-center gap-2 rounded-full border border-line py-2 pl-4 pr-2 font-medium text-foreground transition-colors hover:border-foreground"
        >
          <RollText>Back to top</RollText>
          <span className="grid size-7 place-items-center rounded-full bg-foreground text-background transition-transform duration-500 group-hover:-translate-y-0.5">
            <ArrowUp size={14} aria-hidden="true" />
          </span>
        </ScrollTo>
      </Magnetic>
    </div>
  );
}

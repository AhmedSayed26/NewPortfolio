import { ArrowDown, ArrowUpRight } from "lucide-react";
import RollText from "@/components/animations/RollText";
import CtaLink from "@/components/ui/CtaLink";
import ScrollTo from "@/components/ui/ScrollTo";
import SocialList from "@/components/ui/SocialList";
import { heroData } from "@/data/personal";
import BuildLog from "./BuildLog";
import HeroMotion from "./HeroMotion";
import HeroTitle from "./HeroTitle";
import Rotator from "./Rotator";

export default function Hero() {
  return (
    <HeroMotion id="home" aria-labelledby="home-title" className="relative">
      <div
        data-hero-stage
        className="relative flex min-h-svh flex-col overflow-clip bg-background pb-8 pt-24 text-foreground sm:pt-0"
      >
        <div className="container flex flex-1 flex-col">
          {/* Top line: section label, role and location */}
          <div data-intro data-hero-metaclassName="section-label flex justify-between gap-4">
            <span>(00) — Portfolio</span>
            <span className="hidden sm:inline">
              {heroData.role} — {heroData.location}
            </span>
          </div>

          {/* Name, with the build log over its top-right corner on large screens */}
          <div className="relative my-auto py-8">
            <div data-hero-name className="relative z-10 origin-center will-change-transform">
              <HeroTitle>
                <span data-hero-first className="hero-first block will-change-transform">
                  {heroData.firstName}
                </span>{" "}
                <span
                  data-hero-last
                  className="hero-last accent-word block pr-[0.04em] text-right normal-case tracking-normal will-change-transform"
                >
                  {heroData.lastName}
                </span>
              </HeroTitle>
            </div>

            <BuildLog />
          </div>

          {/* Bottom row: intro, CTA, social links and scroll cue (stacked below md) */}
          <div
            data-hero-bottom
            className="relative z-20 grid gap-8 md:grid-cols-[1.3fr_auto_1fr] md:items-end md:gap-12"
          >
            <div data-intro className="max-w-md">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                {heroData.intro}
              </p>
              <p className="mt-4 text-xl font-medium sm:text-2xl">
                I build <Rotator words={heroData.building} />
              </p>
            </div>

            <div data-intro className="justify-self-start md:justify-self-center">
              <CtaLink
                strength={0.4}
                innerStrength={0.2}
                className="group grid size-28 place-items-center sm:size-32"
              >
                <span data-magnetic-inner className="flex flex-col items-center gap-1">
                  <ArrowUpRight
                    size={26}
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:rotate-45"
                  />
                  <RollText>{heroData.cta.label}</RollText>
                </span>
              </CtaLink>
            </div>

            <div data-intro className="flex items-end justify-between gap-6 md:justify-end md:gap-10">
              <SocialList className="gap-1" linkClassName="gap-1.5 text-sm" />

              <ScrollTo as="button" to="#about" className="section-label flex flex-col items-center gap-3">
                <span className="[writing-mode:vertical-rl]">Scroll</span>
                <span aria-hidden="true" className="scroll-cue relative h-14 w-px overflow-clip bg-line" />
                <ArrowDown size={14} aria-hidden="true" />
              </ScrollTo>
            </div>
          </div>
        </div>
      </div>
    </HeroMotion>
  );
}

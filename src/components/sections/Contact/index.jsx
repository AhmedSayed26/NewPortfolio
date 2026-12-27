import Marquee from "@/components/animations/Marquee";
import ExternalLink from "@/components/ui/ExternalLink";
import ThemeScope from "@/components/ui/ThemeScope";
import { heroData } from "@/data/personal";
import ContactMotion from "./ContactMotion";

/**
 * Two crossing marquee bands before the footer: a brand-coloured one you can
 * click to start a conversation, and an outlined one running the other way.
 * The stage holds for one extra screen and shrinks back while the contact
 * footer slides up over it (Footer's negative margin), like About under Projects.
 */
export default function Contact() {
  return (
    <ContactMotion
      aria-label="Let's work together"
      className="relative motion-safe:after:block motion-safe:after:h-svh motion-safe:after:content-['']"
    >
      {/* its own theme keeps the base colours while the page eases to the footer's red */}
      <ThemeScope
        data-cta-stage
        className="relative flex flex-col justify-center overflow-clip bg-background py-24 text-foreground motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:py-36"
      >
        <div className="relative z-10 -rotate-3 scale-110">
          <ExternalLink
            href={heroData.cta.url}
            data-cursor="view"
            data-cursor-label="Say hi"
            className="block bg-brand py-4 text-brand-ink md:py-6"
          >
            <Marquee
              speed={70}
              trackClassName="text-[clamp(2.75rem,8vw,8rem)] font-black uppercase leading-none tracking-[-0.03em] [font-stretch:80%]"
            >
              <span className="flex items-center whitespace-nowrap pr-[0.35em]">
                Let&apos;s work <Accent className="text-brand-ink!">together</Accent>
                <Star />
              </span>
            </Marquee>
          </ExternalLink>
        </div>

        <div className="relative mt-12 rotate-2 scale-110 border-y border-line bg-background py-4 md:mt-20 md:py-6">
          <Marquee
            speed={50}
            direction={-1}
            trackClassName="text-[clamp(2.25rem,6vw,6rem)] font-black uppercase leading-none tracking-[-0.02em] [font-stretch:80%]"
          >
            <span className="marquee-outline flex items-center whitespace-nowrap pr-[0.35em]">
              Create something <Accent>amazing</Accent>
              <Star />
              From ideas to <Accent>interfaces</Accent>
              <Star />
            </span>
          </Marquee>
        </div>

        {/* darkens the stage as the footer covers it */}
        <div data-cta-dim aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 bg-black opacity-0" />
      </ThemeScope>
    </ContactMotion>
  );
}

function Accent({ children, className = "" }) {
  return (
    <em className={`accent-word mx-[0.25em] normal-case tracking-normal ${className}`}>{children}</em>
  );
}

function Star() {
  return (
    <span aria-hidden="true" className="mx-[0.35em] inline-block text-[0.6em]">
      ✦
    </span>
  );
}

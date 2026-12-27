import SplitReveal from "@/components/animations/SplitReveal";
import ThemeScope from "@/components/ui/ThemeScope";
import { aboutData } from "@/data/about";
import { getPalette, paletteToCss } from "@/lib/tone";
import AboutMotion from "./AboutMotion";
import { numbers, spec } from "./about.content";
import Odometer from "./Odometer";
import SpecList from "./SpecList";

// The circle's colours: the cobalt tone, set on the layer itself so the page
// tone (ScrollSpy) can stay on the base colours around it.
const cobalt = paletteToCss(getPalette("light", "cobalt"));

export default function About() {
  return (
    <AboutMotion
      id="about"
      aria-labelledby="about-title"
      className="relative max-md:motion-safe:after:block max-md:motion-safe:after:h-svh max-md:motion-safe:after:content-[''] md:motion-safe:h-[360svh]"
    >
      <div
        data-about-stage
        className="relative overflow-clip max-md:origin-[50%_calc(100%-50svh)] max-md:motion-safe:sticky md:sticky md:top-0 md:h-svh"
      >
        <Phrase />

        <ThemeScope
          data-about-circle
          style={cobalt}
          className="relative bg-background text-foreground md:absolute md:inset-0"
        >
          <Content />
        </ThemeScope>

        {/* darkens the stage as Projects covers it */}
        <div data-about-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
      </div>
    </AboutMotion>
  );
}

// The opening question, on the page colours.
function Phrase() {
  return (
    <div
      data-about-phrase
      className="container flex min-h-[70svh] flex-col items-center justify-center gap-8 py-24 text-center md:absolute md:inset-0 md:min-h-0 md:max-w-none md:py-0"
    >
      <p className="section-label">(01) About</p>
      <SplitReveal
        as="h2"
        id="about-title"
        type="chars"
        stagger={0.02}
        className="text-[clamp(3.25rem,10vw,10rem)] font-black uppercase leading-[0.86] tracking-[-0.035em] [font-stretch:80%] [&_.accent-word]:normal-case [&_.accent-word]:tracking-normal"
      >
        Who&apos;s behind <br />
        the <em className="accent-word">code?</em>
      </SplitReveal>
      <p className="section-label hidden md:block">Keep scrolling</p>
    </div>
  );
}

// The answer, inside the circle.
function Content() {
  const company = aboutData.experience[0]?.company;
  return (
    <div className="container flex flex-col gap-10 py-20 md:h-full md:justify-center md:gap-[min(4vw,6svh)] md:py-24">
      <div data-about-item className="section-label flex justify-between gap-4 border-b border-line pb-4">
        <span>(01) About — Ahmed Sayed</span>
        {company && <span className="hidden sm:inline">Now at {company}</span>}
      </div>

      <div className="grid gap-10 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div className="flex flex-col gap-6">
          <p
            data-about-item
            className="text-[clamp(1.75rem,min(3.4vw,5.6svh),3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em]"
          >
            {aboutData.objective2.trim().replace(/\.$/, "")}
            <span className="accent-word">.</span>
          </p>
          <p data-about-item className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {aboutData.objective}
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-6">
            {numbers.map((n) => (
              <div key={n.label} data-about-item className="flex flex-col gap-2">
                <Odometer value={n.value} />
                <span className="text-sm text-muted-foreground">{n.label}</span>
              </div>
            ))}
          </div>

          <SpecList rows={spec} />
        </div>
      </div>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import RollText from "@/components/animations/RollText";
import CtaLink from "@/components/ui/CtaLink";
import { heroData } from "@/data/personal";
import { pad } from "@/lib/format";

export default function OutroPanel({ index }) {
  return (
    <div
      data-story-panel
      className="relative flex shrink-0 flex-col justify-center gap-8 border-t border-line px-5 py-20 md:w-[min(70vw,980px)] md:border-l md:border-t-0 md:px-[5vw]"
    >
      <p data-story-item className="section-label flex items-center gap-3">
        <span className="tabular-nums">Ch. {pad(index)}</span>
        <span className="h-px w-8 bg-foreground" />
        <span>Now</span>
      </p>
      <h3
        data-story-item
        className="text-[clamp(3rem,min(7.5vw,13svh),8rem)] font-black uppercase leading-[0.86] tracking-[-0.035em] [font-stretch:80%]"
      >
        Next chapter:
        <br />
        <em className="accent-word normal-case tracking-normal">yours?</em>
      </h3>
      <div data-story-item className="flex flex-wrap items-center gap-6">
        <CtaLink
          strength={0.35}
          innerStrength={0.2}
          className="group inline-flex items-center gap-3 px-6 py-4"
        >
          <span data-magnetic-inner className="flex items-center gap-3">
            <RollText>Start a project</RollText>
            <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </CtaLink>
        {heroData.available && <p className="section-label">● Open to new roles</p>}
      </div>
    </div>
  );
}

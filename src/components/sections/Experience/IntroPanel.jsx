import { ArrowRight } from "lucide-react";
import { experienceMeta } from "@/data/experience";

export default function IntroPanel({ total }) {
  return (
    <div
      data-story-panel
      className="relative flex shrink-0 flex-col justify-between gap-10 px-5 pb-10 pt-28 md:w-[78vw] md:px-[5vw] md:pb-10 md:pt-32 lg:w-[64vw]"
    >
      <div className="section-label flex items-center justify-between gap-4 border-b border-line pb-4">
        <span>(03) {experienceMeta.eyebrow}</span>
        <span>{total} chapters</span>
      </div>
      <h2 id="experience-title" className="text-[clamp(3.25rem,min(9vw,15svh),10rem)] font-black uppercase leading-[0.86] tracking-[-0.035em] [font-stretch:80%]">
        The story
        <br />
        so <em className="accent-word normal-case tracking-normal">far</em>
      </h2>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <p className="max-w-md text-lg leading-relaxed text-muted-foreground">{experienceMeta.subtitle}</p>
        <p className="section-label hidden items-center gap-3 md:flex">
          Scroll to read <ArrowRight size={14} aria-hidden="true" />
        </p>
      </div>
    </div>
  );
}

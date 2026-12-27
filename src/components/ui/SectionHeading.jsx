import SplitReveal from "@/components/animations/SplitReveal";
import { cn } from "@/lib/utils";

/**
 * "(01) About" label, a big split-revealed title and an optional subtitle.
 * Put one <em className="accent-word"> inside `title` for the italic word.
 */
export default function SectionHeading({ id, index, label, title, subtitle, aside, className }) {
  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <div className="section-label flex items-center justify-between gap-4 border-b border-line pb-4">
        <span className="whitespace-nowrap">
          ({index}) {label}
        </span>
        {aside && <span className="hidden whitespace-nowrap sm:inline">{aside}</span>}
      </div>

      <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
        <SplitReveal
          as="h2"
          id={id}
          type="words"
          className="text-[clamp(2.75rem,7vw,6.5rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:85%] [&_.accent-word]:normal-case [&_.accent-word]:tracking-normal"
        >
          {title}
        </SplitReveal>
        {subtitle && (
          <SplitReveal
            as="p"
            type="lines"
            delay={0.2}
            className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg md:justify-self-end"
          >
            {subtitle}
          </SplitReveal>
        )}
      </div>
    </div>
  );
}

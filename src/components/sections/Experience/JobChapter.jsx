import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import RollText from "@/components/animations/RollText";
import ExternalLink from "@/components/ui/ExternalLink";
import { getTechIcon } from "@/data/experience";
import { pad } from "@/lib/format";

export default function JobChapter({ exp }) {
  return (
    <>
      <div data-story-item className="relative">
        <p className="section-label">
          {exp.role} · {exp.type} · {exp.location}
        </p>
        <h3 className="mt-4 text-[clamp(2.5rem,min(5.5vw,9svh),5.75rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:80%]">
          {exp.url ? (
            <ExternalLink href={exp.url} className="inline-flex items-start gap-3">
              <RollText hoverClassName="accent-word normal-case">{exp.company}</RollText>
              <ArrowUpRight aria-hidden="true" className="mt-[0.1em] size-[0.55em] shrink-0" />
            </ExternalLink>
          ) : (
            exp.company
          )}
        </h3>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{exp.summary}</p>
      </div>

      <ol className="relative grid gap-x-10 gap-y-6 sm:grid-cols-2">
        {exp.contributions.map((c, i) => (
          <li key={c.title} data-story-item className="flex gap-4 border-t border-line pt-4">
            <span className="section-label pt-1 tabular-nums">{pad(i + 1)}</span>
            <div>
              <p className="text-lg font-bold">{c.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
            </div>
          </li>
        ))}
      </ol>

      <ul data-story-item className="relative flex flex-wrap gap-2">
        {[...new Set(exp.technologies)].map((tech) => (
          <TechChip key={tech} tech={tech} />
        ))}
      </ul>
    </>
  );
}

function TechChip({ tech }) {
  const icon = getTechIcon(tech);
  return (
    <li className="flex items-center gap-2 rounded-full border border-line bg-surface/40 py-1 pl-1 pr-3 text-sm font-medium">
      <span className="grid size-6 place-items-center rounded-full bg-white">
        {icon && <Image src={icon} alt="" width={14} height={14} />}
      </span>
      {tech}
    </li>
  );
}

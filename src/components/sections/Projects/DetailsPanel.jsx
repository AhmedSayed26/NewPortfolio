import { ArrowUpRight } from "lucide-react";
import { BsGithub } from "react-icons/bs";
import RollText from "@/components/animations/RollText";
import ExternalLink from "@/components/ui/ExternalLink";
import { pad } from "@/lib/format";

/** DevTools-style side panel: what the project is, and links to it. */
export default function DetailsPanel({ project, index }) {
  return (
    <aside className="work-window__panel">
      <div className="work-window__tabs section-label" aria-hidden="true">
        <span className="text-foreground">Elements</span>
        <span>Console</span>
        <span>Network</span>
      </div>
      <Details project={project} index={index} />
      <Actions project={project} />
    </aside>
  );
}

function Details({ project, index }) {
  const technologies = [...new Set(project.technologies)].slice(0, 6);
  const highlights = (project.highlights ?? []).slice(0, 3);

  // scrolls on its own when the details are taller than the window
  return (
    <div data-lenis-prevent className="work-window__details">
      <div>
        <p className="section-label text-brand-text!">
          &lt;project id=&quot;{pad(index + 1)}&quot;&gt;
        </p>
        <h3 className="mt-3 text-2xl font-bold leading-tight tracking-tight lg:text-3xl">
          {project.title}
        </h3>
        <p className="section-label mt-2">
          {project.company} · {project.category}
          {project.period && ` · ${project.period}`}
        </p>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>

      {highlights.length > 0 && (
        <ul className="work-window__console">
          {highlights.map((h) => (
            <li key={h}>
              <span aria-hidden="true" className="text-brand-text">›</span> {h}
            </li>
          ))}
        </ul>
      )}

      <ul className="flex flex-wrap gap-1.5">
        {technologies.map((tech) => (
          <li key={tech} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Actions({ project }) {
  return (
    <div className="work-window__actions">
      {project.liveUrl && (
        <ExternalLink
          href={project.liveUrl}
          className="flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-sm font-semibold text-brand-ink"
        >
          <RollText>Visit site</RollText>
          <span className="sr-only">: {project.title}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </ExternalLink>
      )}
      {project.githubUrl && (
        <ExternalLink
          href={project.githubUrl}
          className="flex h-9 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
        >
          <BsGithub size={14} aria-hidden="true" />
          <RollText>Code</RollText>
          <span className="sr-only">: {project.title}</span>
        </ExternalLink>
      )}
    </div>
  );
}

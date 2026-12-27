import { ArrowUpRight } from "lucide-react";
import SplitReveal from "@/components/animations/SplitReveal";
import ExternalLink from "@/components/ui/ExternalLink";
import { projects, projectsMeta } from "@/data/projects";
import { SocialLinks } from "@/data/socialLinks";
import { pad } from "@/lib/format";
import BrowserWindow from "./BrowserWindow";
import ProjectsMotion from "./ProjectsMotion";

const github = SocialLinks.find((s) => s.name === "GitHub");

/**
 * (02) Work. Every project is a browser window: tab, address bar with the real
 * URL, the screenshot, and a DevTools-style panel with the details. On wide
 * screens the windows stick and stack; each one shrinks and dims as the next
 * slides over it (styles/work.css). Phones get a plain list.
 */
export default function Projects() {
  return (
    // Pulled up one screen so it slides over the pinned About (see About/AboutMotion).
    <ProjectsMotion
      id="projects"
      aria-labelledby="projects-title"
      className="relative z-10 bg-background py-28 md:py-40 motion-safe:-mt-[100svh] motion-safe:rounded-t-[2rem] motion-safe:shadow-[0_-24px_80px_rgb(0_0_0/0.28)] md:motion-safe:rounded-t-[2.5rem]"
    >
      <div className="container">
        <Header />

        <ol className="work-stack mt-16 md:mt-24">
          {projects.map((project, i) => (
            <li key={project.id} className="work-stack__item" style={{ "--i": i }}>
              <BrowserWindow project={project} index={i} total={projects.length} />
            </li>
          ))}
        </ol>

        {github && <SeeAll url={github.url} />}
      </div>
    </ProjectsMotion>
  );
}

function Header() {
  return (
    <header className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
      <div>
        <p className="section-label flex justify-between border-b border-line pb-4">
          <span>(02) {projectsMeta.eyebrow}</span>
          <span>{pad(projects.length)} windows open</span>
        </p>
        <SplitReveal
          as="h2"
          id="projects-title"
          type="words"
          className="mt-8 text-[clamp(3rem,7vw,7rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:85%]"
        >
          Selected <em className="accent-word normal-case tracking-normal">work</em>
        </SplitReveal>
      </div>
      <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg md:justify-self-end">
        {projectsMeta.subtitle}
      </p>
    </header>
  );
}

function SeeAll({ url }) {
  return (
    <ExternalLink
      href={url}
      data-cursor="view"
      data-cursor-label="GitHub"
      data-inspect="a.see-all"
      className="work-outro group"
    >
      <span className="section-label">More on GitHub</span>
      <span className="text-[clamp(2.5rem,6vw,6rem)] font-black uppercase leading-[0.9] tracking-tight [font-stretch:85%]">
        See all <em className="accent-word normal-case tracking-normal">code</em>
      </span>
      <ArrowUpRight
        size={56}
        aria-hidden="true"
        className="transition-transform duration-500 group-hover:rotate-45"
      />
    </ExternalLink>
  );
}

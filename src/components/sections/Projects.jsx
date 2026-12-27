"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Lock, RotateCw } from "lucide-react";
import { BsGithub } from "react-icons/bs";
import RollText from "@/components/animations/RollText";
import SplitReveal from "@/components/animations/SplitReveal";
import { gsap, useGSAP } from "@/lib/gsap";
import { projectsMeta, projects } from "@/data/projects";
import { SocialLinks } from "@/data/socialLinks";

const STACK_QUERY = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";
const github = SocialLinks.find((s) => s.name === "GitHub");
const pad = (n) => String(n).padStart(2, "0");
const host = (url) => {
  try {
    const u = new URL(url);
    return { domain: u.host.replace(/^www\./, ""), path: u.pathname === "/" ? "" : u.pathname };
  } catch {
    return { domain: "localhost:3000", path: "" };
  }
};

/**
 * (02) Work. Every project is a browser window: tab, address bar with the real
 * URL, the screenshot, and a DevTools-style panel with the details. On wide
 * screens the windows stick and stack; each one shrinks and dims as the next
 * slides over it (styles/work.css). Phones get a plain list.
 */
export default function Projects() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(STACK_QUERY, () => {
        const windows = gsap.utils.toArray("[data-window]", ref.current);
        windows.slice(0, -1).forEach((win, i) => {
          const depth = windows.length - 1 - i;
          gsap.to(win, {
            scale: 1 - Math.min(depth, 3) * 0.035,
            "--dim": 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: windows[i + 1],
              start: "top bottom",
              end: "top 15%",
              scrub: true,
            },
          });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray("[data-window]", ref.current).forEach((win) => {
          gsap.from(win, {
            y: 80,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: win, start: "top 92%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    // Pulled up one screen so it slides over the pinned About (see About.jsx).
    <section
      id="projects"
      ref={ref}
      className="relative z-10 bg-background py-28 md:py-40 motion-safe:-mt-[100svh] motion-safe:rounded-t-[2rem] motion-safe:shadow-[0_-24px_80px_rgb(0_0_0/0.28)] md:motion-safe:rounded-t-[2.5rem]"
    >
      <div className="container">
        <header className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="section-label flex justify-between border-b border-line pb-4">
              <span>(02) {projectsMeta.eyebrow}</span>
              <span>{pad(projects.length)} windows open</span>
            </p>
            <SplitReveal
              as="h2"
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

        <ol className="work-stack mt-16 md:mt-24">
          {projects.map((project, i) => (
            <li key={project.id} className="work-stack__item" style={{ "--i": i }}>
              <BrowserWindow project={project} index={i} total={projects.length} />
            </li>
          ))}
        </ol>

        {github && (
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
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
          </a>
        )}
      </div>
    </section>
  );
}

function BrowserWindow({ project, index, total }) {
  const primary = project.liveUrl || project.githubUrl;
  const { domain, path } = host(primary || "");
  const technologies = [...new Set(project.technologies)].slice(0, 6);
  const highlights = (project.highlights ?? []).slice(0, 3);

  const screen = (
    <div className="work-window__screen">
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        sizes="(max-width: 768px) 92vw, 62vw"
        className="object-cover object-top transition-transform duration-1000 ease-out group-hover/screen:scale-[1.03]"
      />
    </div>
  );

  return (
    <article data-window  className="work-window">
      <div className="work-window__bar">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span aria-hidden="true" className="work-window__tab">
          <span className="size-2 rounded-full bg-brand" />
          <span className="truncate">{project.title}</span>
        </span>
        <span className="work-window__url" aria-label={`Address: ${domain}${path}`}>
          <Lock size={12} aria-hidden="true" className="shrink-0" />
          <span className="truncate">
            <span className="text-foreground">{domain}</span>
            {path}
          </span>
          <RotateCw size={12} aria-hidden="true" className="ml-auto hidden shrink-0 sm:block" />
        </span>
        <span aria-hidden="true" className="section-label hidden tabular-nums lg:inline">
          {pad(index + 1)}/{pad(total)}
        </span>
      </div>

      <div className="work-window__body">
        {primary ? (
          <a
            href={primary}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            data-cursor-label={project.liveUrl ? "Visit" : "Code"}
            aria-label={`Open ${project.title}`}
            className="group/screen relative block"
          >
            {screen}
          </a>
        ) : (
          screen
        )}

        <aside className="work-window__panel">
          <div className="work-window__tabs section-label" aria-hidden="true">
            <span className="text-foreground">Elements</span>
            <span>Console</span>
            <span>Network</span>
          </div>

          {/* scrolls on its own when the details are taller than the window */}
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

          <div className="work-window__actions">
            {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live site`}
                  className="flex h-9 items-center gap-1.5 rounded-full bg-brand px-4 text-sm font-semibold text-brand-ink"
                >
                  <RollText>Visit site</RollText>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code`}
                  className="flex h-9 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  <BsGithub size={14} aria-hidden="true" />
                  <RollText>Code</RollText>
                </a>
              )}
          </div>
        </aside>
      </div>
    </article>
  );
}

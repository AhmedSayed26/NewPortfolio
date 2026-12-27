"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Magnetic from "@/components/animations/Magnetic";
import RollText from "@/components/animations/RollText";
import { EASE_OUT, gsap, useGSAP } from "@/lib/gsap";
import { experienceMeta, experiences, getTechIcon } from "@/data/experience";
import { aboutData } from "@/data/about";
import { heroData } from "@/data/personal";

const [itiCert, samsungCert] = [
  aboutData.certificates.find((c) => /ITI/.test(c.name)),
  aboutData.certificates.find((c) => /Samsung/.test(c.name)),
];
const yearOf = (period) => period.match(/\d{4}/)?.[0] ?? "";

// The story, oldest first: each chapter is one panel of the horizontal track.
const chapters = [
  {
    year: yearOf(aboutData.education.period),
    label: "The beginning",
    title: ["Where it", "started"],
    text: `${aboutData.education.degree} at ${aboutData.education.school}, ${aboutData.education.period}. Algorithms, systems and AI by day, the web by night.`,
  },
  itiCert && {
    year: yearOf(itiCert.period),
    label: "First framework",
    title: ["Learning to", "ship"],
    text: `${itiCert.name}, ${itiCert.period}. Components, routing and services: the first real taste of building interfaces for others.`,
  },
  samsungCert && {
    year: yearOf(samsungCert.period),
    label: "Leveling up",
    title: ["Graduated,", "hungry"],
    text: `${aboutData.education.note}, then ${samsungCert.name} (${samsungCert.period}). Ready for production.`,
  },
  ...experiences.map((exp) => ({ year: yearOf(exp.period), label: exp.company, exp })),
].filter(Boolean);

/**
 * (03) Experience as a story told sideways: the section holds while its
 * chapters slide past horizontally, each with its year drifting behind it.
 * Phones and reduced motion get the same chapters, stacked / natively scrolled.
 */
export default function Experience() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const root = ref.current;
      const track = root.querySelector("[data-story-track]");
      const panels = gsap.utils.toArray("[data-story-panel]", root);
      const fill = root.querySelector("[data-story-fill]");
      const counter = root.querySelector("[data-story-counter]");
      const marks = gsap.utils.toArray("[data-story-mark]", root);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        // after the section locks to the top, hold the intro still for a moment
        // so it can be read before the chapters start sliding
        const hold = () => Math.round(window.innerHeight * 0.45);
        const setHeight = () => {
          root.style.height = `${distance() + window.innerHeight + hold()}px`;
        };
        setHeight();

        let active = -1;
        const setActive = (i) => {
          if (i === active) return;
          active = i;
          if (counter) counter.textContent = String(Math.max(1, i)).padStart(2, "0");
          marks.forEach((m, j) => m.classList.toggle("is-on", j < i));
        };

        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            // the section is locked at the top (sticky); slide after the hold
            start: () => `top+=${hold()} top`,
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: setHeight,
            onUpdate(self) {
              gsap.set(fill, { scaleX: self.progress });
              // the chapter whose left edge has passed the middle of the screen
              const x = self.progress * distance() + window.innerWidth * 0.5;
              let i = 0;
              panels.forEach((p, j) => {
                if (p.offsetLeft <= x) i = j;
              });
              setActive(i);
            },
          },
        });
        setActive(0);

        panels.forEach((panel) => {
          const year = panel.querySelector("[data-story-year]");
          if (year) {
            gsap.fromTo(
              year,
              { xPercent: 25 },
              {
                xPercent: -25,
                ease: "none",
                scrollTrigger: {
                  containerAnimation: tween,
                  trigger: panel,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            );
          }
          const items = panel.querySelectorAll("[data-story-item]");
          if (items.length) {
            gsap.fromTo(
              items,
              { autoAlpha: 0, y: 50 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                stagger: 0.07,
                ease: EASE_OUT,
                scrollTrigger: {
                  containerAnimation: tween,
                  trigger: panel,
                  start: "left 75%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        });

        return () => {
          root.style.height = "";
        };
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        panels.forEach((panel) => {
          const items = panel.querySelectorAll("[data-story-item]");
          if (!items.length) return;
          gsap.fromTo(
            items,
            { autoAlpha: 0, y: 40 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1,
              stagger: 0.07,
              ease: EASE_OUT,
              scrollTrigger: { trigger: panel, start: "top 80%", once: true },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  const total = String(chapters.length + 1).padStart(2, "0");

  return (
    <section id="experience" data-tone="yellow" ref={ref} className="relative">
      <div className="relative md:sticky md:top-0 md:flex md:h-svh md:flex-col md:overflow-clip">
        <div
          data-story-track
          className="flex flex-col md:h-full md:w-max md:flex-1 md:flex-row md:items-stretch motion-reduce:md:w-auto motion-reduce:md:overflow-x-auto"
        >
          <IntroPanel total={total} />
          {chapters.map((chapter, i) => (
            <ChapterPanel key={`${chapter.year}-${chapter.label}`} chapter={chapter} index={i + 1} />
          ))}
          <OutroPanel index={chapters.length + 1} />
        </div>

        {/* progress: one mark per chapter, a fill that follows the track */}
        <div aria-hidden="true" className="container hidden pb-8 motion-safe:md:block">
          <div className="flex items-center gap-6">
            <span className="section-label whitespace-nowrap tabular-nums">
              Chapter <span data-story-counter>01</span> / {total}
            </span>
            <div className="relative h-px flex-1 bg-line">
              <span data-story-fill className="absolute inset-0 origin-left scale-x-0 bg-foreground" />
              <div className="absolute inset-0 flex justify-between">
                {[...chapters, null].map((_, i) => (
                  <span
                    key={i}
                    data-story-mark
                    className="story-mark relative -top-[3px] size-[7px] rounded-full border border-foreground bg-background"
                  />
                ))}
              </div>
            </div>
            <span className="section-label whitespace-nowrap">Now →</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function IntroPanel({ total }) {
  return (
    <div
      data-story-panel
      className="relative flex shrink-0 flex-col justify-between gap-10 px-5 pb-10 pt-28 md:w-[78vw] md:px-[5vw] md:pb-10 md:pt-32 lg:w-[64vw]"
    >
      <div className="section-label flex items-center justify-between gap-4 border-b border-line pb-4">
        <span>(03) {experienceMeta.eyebrow}</span>
        <span>{total} chapters</span>
      </div>
      <h2 className="text-[clamp(3.25rem,min(9vw,15svh),10rem)] font-black uppercase leading-[0.86] tracking-[-0.035em] [font-stretch:80%]">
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

function ChapterPanel({ chapter, index }) {
  const { exp } = chapter;
  const num = String(index).padStart(2, "0");

  return (
    <article
      data-story-panel
      className={`relative flex shrink-0 flex-col justify-center gap-8 overflow-clip border-t border-line px-5 py-20 md:border-l md:border-t-0 md:px-[4vw] md:py-28 ${
        exp ? "md:w-[min(92vw,1320px)]" : "md:w-[min(58vw,820px)]"
      }`}
    >
      {/* the year, huge and outlined, drifting behind the chapter */}
      <span
        data-story-year
        aria-hidden="true"
        className="story-year pointer-events-none absolute -bottom-[0.12em] right-0 text-[clamp(8rem,26vw,24rem)] font-black leading-none tracking-[-0.05em] [font-stretch:75%] md:right-[-4vw]"
      >
        {chapter.year}
      </span>

      <p data-story-item className="section-label relative flex items-center gap-3">
        <span className="tabular-nums">Ch. {num}</span>
        <span className="h-px w-8 bg-foreground" />
        <span>{chapter.year}</span>
        <span className="opacity-60">·</span>
        <span className="truncate">{exp ? exp.period : chapter.label}</span>
      </p>

      {exp ? (
        <>
          <div data-story-item className="relative">
            <p className="section-label">
              {exp.role} · {exp.type} · {exp.location}
            </p>
            <h3 className="mt-4 text-[clamp(2.5rem,min(5.5vw,9svh),5.75rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] [font-stretch:80%]">
              {exp.url ? (
                <a href={exp.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-3">
                  <RollText hoverClassName="accent-word normal-case">{exp.company}</RollText>
                  <ArrowUpRight aria-hidden="true" className="mt-[0.1em] size-[0.55em] shrink-0" />
                </a>
              ) : (
                exp.company
              )}
            </h3>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{exp.summary}</p>
          </div>

          <ol className="relative grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {exp.contributions.map((c, i) => (
              <li key={c.title} data-story-item className="flex gap-4 border-t border-line pt-4">
                <span className="section-label pt-1 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-lg font-bold">{c.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul data-story-item className="relative flex flex-wrap gap-2">
            {[...new Set(exp.technologies)].map((tech) => {
              const icon = getTechIcon(tech);
              return (
                <li
                  key={tech}
                  className="flex items-center gap-2 rounded-full border border-line bg-surface/40 py-1 pl-1 pr-3 text-sm font-medium"
                >
                  <span className="grid size-6 place-items-center rounded-full bg-white">
                    {icon && <Image src={icon} alt="" width={14} height={14} />}
                  </span>
                  {tech}
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <div data-story-item className="relative max-w-xl">
          <h3 className="text-[clamp(2.75rem,min(6vw,11svh),6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] [font-stretch:80%]">
            {chapter.title[0]}
            <br />
            <em className="accent-word normal-case tracking-normal">{chapter.title[1]}</em>
          </h3>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{chapter.text}</p>
        </div>
      )}
    </article>
  );
}

function OutroPanel({ index }) {
  return (
    <div
      data-story-panel
      className="relative flex shrink-0 flex-col justify-center gap-8 border-t border-line px-5 py-20 md:w-[min(70vw,980px)] md:border-l md:border-t-0 md:px-[5vw]"
    >
      <p data-story-item className="section-label flex items-center gap-3">
        <span className="tabular-nums">Ch. {String(index).padStart(2, "0")}</span>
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
        <Magnetic strength={0.35} innerStrength={0.2}>
          <a
            href={heroData.cta.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-brand px-6 py-4 font-semibold text-brand-ink"
          >
            <span data-magnetic-inner className="flex items-center gap-3">
              <RollText>Start a project</RollText>
              <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-45" />
            </span>
          </a>
        </Magnetic>
        {heroData.available && <p className="section-label">● Open to new roles</p>}
      </div>
    </div>
  );
}

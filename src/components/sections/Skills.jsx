"use client";

import { Fragment, useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { getSkillIcon, skillNotes, skillsCategories, skillsMeta } from "@/data/skills";

const total = skillsCategories.reduce((sum, c) => sum + c.tags.length, 0);
const pad = (n) => String(n).padStart(2, "0");

// One solid Swiss Poster colour per category panel (styles/stack.css).
const PANEL_TONE = {
  "frontend-engineering": "cobalt",
  mobile: "steel",
  "state-data": "yellow",
  "realtime-ai": "signal",
  "ai-tools": "cobalt",
  tooling: "steel",
};

/**
 * (04) Stack as stacking panels: one full-screen colour panel per category.
 * On desktop each panel holds while the next slides up over it, and the one
 * underneath shrinks back and darkens. As a panel arrives its title rises in
 * letter by letter and its tools pop in. Phones and reduced motion get the
 * same panels one after another.
 */
export default function Skills() {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const root = ref.current;
      const panels = gsap.utils.toArray("[data-panel]", root);
      const mm = gsap.matchMedia();

      // Each panel's arrival: title letters rise, then its tools pop in.
      const reveal = (start) =>
        panels.forEach((panel) => {
          const chars = panel.querySelectorAll("[data-char]");
          const tools = panel.querySelectorAll("[data-tool]");
          gsap
            .timeline({
              scrollTrigger: { trigger: panel, start, toggleActions: "play none none reverse" },
            })
            .from(chars, { yPercent: 105, duration: 0.9, stagger: 0.025, ease: EASE_OUT })
            .from(
              tools,
              { scale: 0, rotate: -12, autoAlpha: 0, duration: 0.6, stagger: 0.04, ease: "back.out(1.8)" },
              0.25
            );
        });

      mm.add("(min-width: 768px)", () => {
        panels.forEach((panel, i) => {
          const next = panels[i + 1];
          if (!next) return; // the last one scrolls away normally
          // hold this panel while the next one slides over it
          gsap.timeline({
            scrollTrigger: { trigger: panel, start: "top top", pin: true, pinSpacing: false },
          });
          // and push it back as it gets covered
          gsap.to(panel.querySelector("[data-panel-inner]"), {
            scale: 0.9,
            yPercent: -4,
            borderRadius: 28,
            "--dark": 0.55,
            ease: "none",
            scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: true },
          });
        });
        reveal("top 45%");
      });

      mm.add("(max-width: 767px)", () => reveal("top 75%"));
    },
    { scope: ref }
  );

  return (
    <section id="skills" data-tone="graphite" ref={ref} className="relative pt-28 md:pt-40">
      <div className="container">
        <SectionHeading
          index="04"
          label="Stack"
          aside={`${total} tools`}
          title={
            <>
              Tools I <em className="accent-word">ship</em> with
            </>
          }
          subtitle={skillsMeta.subtitle}
        />
      </div>

      <div className="mt-14 md:mt-24">
        {skillsCategories.map((category, i) => (
          <Panel key={category.id} category={category} index={i} />
        ))}
      </div>
    </section>
  );
}

function Panel({ category, index }) {
  const [active, setActive] = useState(null);
  const words = category.title.split(" ");

  return (
    <article data-panel data-panel-tone={PANEL_TONE[category.id] ?? "steel"} className="stack-panel">
      <div data-panel-inner className="stack-panel__inner">
        <div className="stack-panel__top">
          <span>
            (04) Stack · {pad(index + 1)} / {pad(skillsCategories.length)}
          </span>
          <span>{pad(category.tags.length)} tools</span>
        </div>

        <h3 aria-label={category.title} className="stack-panel__title">
          {words.map((word, w) => (
            <Fragment key={w}>
              {/* the space sits between the word boxes: inside one it would collapse */}
              {w > 0 && " "}
              <span aria-hidden="true" className="inline-block whitespace-nowrap">
                {[...word].map((ch, c) => (
                  <span key={c} data-char className="inline-block">
                    {ch}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </h3>

        <ul aria-label={category.title} className="stack-panel__tools">
          {category.tags.map((tag) => {
            const icon = getSkillIcon(tag);
            return (
              <li
                key={tag}
                data-tool
                tabIndex={0}
                data-cursor="link"
                className="stack-tool"
                onPointerEnter={() => setActive(tag)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(tag)}
                onBlur={() => setActive(null)}
              >
                <span className="stack-tool__icon">
                  {icon ? (
                    <Image src={icon} alt="" width={40} height={40} draggable={false} />
                  ) : (
                    <span className="stack-tool__initials">{tag.slice(0, 2)}</span>
                  )}
                </span>
                {tag}
              </li>
            );
          })}
        </ul>

        <p className="stack-panel__note" aria-live="polite">
          {active ? (
            <>
              <strong>{active}</strong> — {skillNotes[active]}
            </>
          ) : (
            category.description
          )}
        </p>
      </div>
    </article>
  );
}

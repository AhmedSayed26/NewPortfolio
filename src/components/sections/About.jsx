"use client";

import { useRef } from "react";
import SplitReveal from "@/components/animations/SplitReveal";
import { EASE_OUT, gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { getPalette, paletteToCss } from "@/lib/tone";
import { useTheme } from "@/components/ui/ThemeToggle";
import { aboutData } from "@/data/about";
import { projects } from "@/data/projects";

const numbers = [
  { value: "2+", label: "Years building production SaaS" },
  { value: String(projects.length).padStart(2, "0"), label: "Projects shipped" },
  { value: "3.1", label: "GPA / 4 — B.Sc. CS & AI" },
  { value: String(aboutData.certificates.length).padStart(2, "0"), label: "Certificates" },
];

const spec = [
  { key: "Degree", value: aboutData.education.degree, aside: aboutData.education.period },
  { key: "School", value: aboutData.education.school, aside: aboutData.education.note },
  ...aboutData.certificates.map((c) => ({ key: "Certificate", value: c.name, aside: c.period })),
  { key: "Languages", value: aboutData.languages },
];

// The circle's colours: the cobalt tone, set on the layer itself so the page
// tone (ScrollSpy) can stay on the base colours around it.
const cobalt = paletteToCss(getPalette("light", "cobalt"));

export default function About() {
  const ref = useRef(null);
  const theme = useTheme();

  useGSAP(
    () => {
      const root = ref.current;
      const layer = root.querySelector("[data-about-circle]");
      const items = root.querySelectorAll("[data-about-item]");
      const rules = root.querySelectorAll("[data-about-rule]");
      const cols = root.querySelectorAll("[data-odo-col]");

      if (prefersReducedMotion()) {
        gsap.set(layer, { clipPath: "none" });
        gsap.set(items, { autoAlpha: 1 });
        return;
      }

      // Digits spin down to their value once (a column of 20 digits, 5% each).
      let spun = false;
      const spin = () => {
        if (spun) return;
        spun = true;
        gsap.fromTo(
          cols,
          { y: 0, yPercent: 0 }, // y: 0 drops the markup's static translateY
          {
            yPercent: (_, col) => -Number(col.dataset.target) * 5,
            duration: 1.8,
            ease: "power4.out",
            stagger: 0.08,
          }
        );
      };

      const mm = gsap.matchMedia();

      // Desktop: the stage holds while the circle opens from a dot under the
      // phrase to the whole screen, then the content inside lands.
      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom 200%", // the last screen of scroll belongs to the exit below
            scrub: true,
          },
        });
        tl.fromTo(
          layer,
          { clipPath: "circle(0% at 50% 76%)" },
          { clipPath: "circle(75% at 50% 50%)", duration: 1, ease: "power2.in" },
          0.08
        )
          .to("[data-about-phrase]", { scale: 0.88, autoAlpha: 0, duration: 0.6, ease: "power1.in" }, 0.25)
          .fromTo(items, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.04, ease: "power2.out" }, 0.95)
          .fromTo(rules, { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.03, ease: "power2.inOut" }, 1)
          .call(spin, [], 1.05)
          .to({}, { duration: 0.35 }); // hold the open section before Projects arrives

        // Exit: Projects slides up over the last screen of this section (its
        // negative margin) while the stage shrinks back and darkens.
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: root,
              start: "bottom 200%",
              end: "bottom bottom",
              scrub: true,
            },
          })
          .fromTo("[data-about-stage]", { scale: 1, borderRadius: 0 }, { scale: 0.7, borderRadius: 48 }, 0)
          .fromTo("[data-about-dim]", { opacity: 0 }, { opacity: 0.55 }, 0);
      });

      // Mobile: no hold; the circle opens over the content as it scrolls in.
      mm.add("(max-width: 767px)", () => {
        // Exit: the stage is taller than the screen, so it sticks once its bottom
        // edge is reached, then shrinks around the visible screen under Projects.
        const stage = root.querySelector("[data-about-stage]");
        const stick = () => {
          stage.style.top = `min(0px, calc(100svh - ${stage.offsetHeight}px))`;
        };
        stick();
        const resize = new ResizeObserver(stick);
        resize.observe(stage);
        gsap
          .timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: document.getElementById("projects"),
              start: "top bottom",
              end: "top top",
              scrub: true,
            },
          })
          .fromTo(
            stage,
            { scale: 1, borderRadius: 0 },
            { scale: 0.75, borderRadius: 32 },
            0
          )
          .fromTo("[data-about-dim]", { opacity: 0 }, { opacity: 0.55 }, 0);

        gsap.fromTo(
          layer,
          { clipPath: "circle(0% at 50% 8%)" },
          {
            clipPath: "circle(150% at 50% 8%)",
            ease: "power1.in",
            scrollTrigger: { trigger: layer, start: "top 90%", end: "top 15%", scrub: true },
          }
        );
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.06,
            duration: 1,
            ease: EASE_OUT,
            scrollTrigger: { trigger: layer, start: "top 40%", once: true, onEnter: spin },
          }
        );
        gsap.set(rules, { scaleX: 1 });

        return () => {
          resize.disconnect();
          stage.style.top = "";
        };
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section id="about" ref={ref} className="relative max-md:motion-safe:after:block max-md:motion-safe:after:h-svh max-md:motion-safe:after:content-[''] md:motion-safe:h-[360svh]">
      <div data-about-stage className="relative overflow-clip max-md:origin-[50%_calc(100%-50svh)] max-md:motion-safe:sticky md:sticky md:top-0 md:h-svh">
        {/* the phrase, on the page colours */}
        <div
          data-about-phrase
          className="container flex min-h-[70svh] flex-col items-center justify-center gap-8 py-24 text-center md:absolute md:inset-0 md:min-h-0 md:max-w-none md:py-0"
        >
          <p className="section-label">(01) About</p>
          <SplitReveal
            as="h2"
            type="chars"
            stagger={0.02}
            className="text-[clamp(3.25rem,10vw,10rem)] font-black uppercase leading-[0.86] tracking-[-0.035em] [font-stretch:80%] [&_.accent-word]:normal-case [&_.accent-word]:tracking-normal"
          >
            Who&apos;s behind <br />
            the <em className="accent-word">code?</em>
          </SplitReveal>
          <p className="section-label hidden md:block">Keep scrolling</p>
        </div>

        {/* the circle, and the about data inside it */}
        <div
          data-about-circle
          data-theme={theme}
          suppressHydrationWarning
          style={cobalt}
          className="relative bg-background text-foreground md:absolute md:inset-0"
        >
          <div className="container flex flex-col gap-10 py-20 md:h-full md:justify-center md:gap-[min(4vw,6svh)] md:py-24">
            <div
              data-about-item
              className="section-label flex justify-between gap-4 border-b border-line pb-4"
            >
              <span>(01) About — Ahmed Sayed</span>
              {aboutData.experience[0]?.company && (
                <span className="hidden sm:inline">Now at {aboutData.experience[0].company}</span>
              )}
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

                <dl className="flex flex-col">
                  {spec.map((row) => (
                    <div
                      key={row.value}
                      data-about-item
                      className="relative grid grid-cols-[6.5rem_1fr] gap-x-4 gap-y-0.5 py-2.5 text-sm"
                    >
                      <span
                        data-about-rule
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-px origin-left bg-line"
                      />
                      <dt className="section-label pt-0.5">{row.key}</dt>
                      <dd className="font-medium">
                        {row.value}
                        {row.aside && <span className="text-muted-foreground"> · {row.aside}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* darkens the stage as Projects covers it */}
        <div data-about-dim aria-hidden="true" className="pointer-events-none absolute inset-0 bg-black opacity-0" />
      </div>
    </section>
  );
}

// A number whose digits spin down to their value. Non-digits ("+", ".") stay put.
function Odometer({ value }) {
  return (
    <span
      role="img"
      aria-label={value}
      className="flex text-[clamp(2.75rem,min(5vw,8svh),4.75rem)] font-black leading-none tracking-[-0.03em] tabular-nums [font-stretch:80%]"
    >
      {[...value].map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden="true" className="relative h-[1em] overflow-clip">
            <span
              data-odo-col
              data-target={10 + Number(ch)}
              className="flex flex-col"
              style={{ transform: `translateY(-${(10 + Number(ch)) * 5}%)` }}
            >
              {Array.from({ length: 20 }, (_, d) => (
                <span key={d} className="h-[1em]">
                  {d % 10}
                </span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden="true" className="px-[0.05em] text-brand-text">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

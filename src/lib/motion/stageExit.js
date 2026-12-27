import { gsap } from "@/lib/gsap";

/**
 * A held stage shrinks into a rounded card and darkens while the next section
 * slides over it (About under Projects, Contact under the footer).
 */
export function stageExit({ stage, dim, scale, radius, scrollTrigger }) {
  return gsap
    .timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { scrub: true, ...scrollTrigger },
    })
    .fromTo(stage, { scale: 1, borderRadius: 0 }, { scale, borderRadius: radius }, 0)
    .fromTo(dim, { opacity: 0 }, { opacity: 0.55 }, 0);
}

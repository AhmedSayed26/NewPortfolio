import SectionHeading from "@/components/ui/SectionHeading";
import { skillsCategories, skillsMeta } from "@/data/skills";
import SkillPanel from "./SkillPanel";
import SkillsMotion from "./SkillsMotion";

const total = skillsCategories.reduce((sum, c) => sum + c.tags.length, 0);

/**
 * (04) Stack as stacking panels: one full-screen colour panel per category.
 * On desktop each panel holds while the next slides up over it, and the one
 * underneath shrinks back and darkens. As a panel arrives its title rises in
 * letter by letter and its tools pop in. Phones and reduced motion get the
 * same panels one after another.
 */
export default function Skills() {
  return (
    <SkillsMotion id="skills" aria-labelledby="skills-title" data-tone="graphite" className="relative pt-28 md:pt-40">
      <div className="container">
        <SectionHeading
          id="skills-title"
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
          <SkillPanel key={category.id} category={category} index={i} />
        ))}
      </div>
    </SkillsMotion>
  );
}

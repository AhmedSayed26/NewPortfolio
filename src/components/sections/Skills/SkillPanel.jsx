import { getSkillIcon, skillNotes, skillsCategories } from "@/data/skills";
import { pad } from "@/lib/format";
import SplitTitle from "./SplitTitle";
import ToolList from "./ToolList";

// One solid Swiss Poster colour per category panel (styles/stack.css).
const PANEL_TONE = {
  "frontend-engineering": "cobalt",
  mobile: "steel",
  "state-data": "yellow",
  "realtime-ai": "signal",
  "ai-tools": "cobalt",
  tooling: "steel",
};

export default function SkillPanel({ category, index }) {
  const tools = category.tags.map((name) => ({
    name,
    icon: getSkillIcon(name),
    note: skillNotes[name],
  }));

  return (
    <article data-panel data-panel-tone={PANEL_TONE[category.id] ?? "steel"} className="stack-panel">
      <div data-panel-inner className="stack-panel__inner">
        <div className="stack-panel__top">
          <span>
            (04) Stack · {pad(index + 1)} / {pad(skillsCategories.length)}
          </span>
          <span>{pad(tools.length)} tools</span>
        </div>

        <SplitTitle>{category.title}</SplitTitle>
        <ToolList label={category.title} tools={tools} description={category.description} />
      </div>
    </article>
  );
}

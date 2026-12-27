import { pad } from "@/lib/format";
import ChapterPanel from "./ChapterPanel";
import { chapters } from "./chapters";
import IntroPanel from "./IntroPanel";
import OutroPanel from "./OutroPanel";
import StoryMotion from "./StoryMotion";
import StoryProgress from "./StoryProgress";

/**
 * (03) Experience as a story told sideways: the section holds while its
 * chapters slide past horizontally, each with its year drifting behind it.
 * Phones and reduced motion get the same chapters, stacked / natively scrolled.
 */
export default function Experience() {
  const count = chapters.length + 1; // the outro is the last chapter
  const total = pad(count);

  return (
    <StoryMotion id="experience" aria-labelledby="experience-title" data-tone="yellow" className="relative">
      <div className="relative md:sticky md:top-0 md:flex md:h-svh md:flex-col md:overflow-clip">
        <div
          data-story-track
          className="flex flex-col md:h-full md:w-max md:flex-1 md:flex-row md:items-stretch motion-reduce:md:w-auto motion-reduce:md:overflow-x-auto"
        >
          <IntroPanel total={total} />
          {chapters.map((chapter, i) => (
            <ChapterPanel key={`${chapter.year}-${chapter.label}`} chapter={chapter} index={i + 1} />
          ))}
          <OutroPanel index={count} />
        </div>

        <StoryProgress marks={count} total={total} />
      </div>
    </StoryMotion>
  );
}

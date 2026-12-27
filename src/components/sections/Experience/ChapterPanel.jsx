import { pad } from "@/lib/format";
import JobChapter from "./JobChapter";

/** One chapter of the story: a job, or a short text for the years before it. */
export default function ChapterPanel({ chapter, index }) {
  const { exp, year, label } = chapter;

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
        {year}
      </span>

      <p data-story-item className="section-label relative flex items-center gap-3">
        <span className="tabular-nums">Ch. {pad(index)}</span>
        <span className="h-px w-8 bg-foreground" />
        <span>{year}</span>
        <span className="opacity-60">·</span>
        <span className="truncate">{exp ? exp.period : label}</span>
      </p>

      {exp ? <JobChapter exp={exp} /> : <StoryText chapter={chapter} />}
    </article>
  );
}

function StoryText({ chapter }) {
  return (
    <div data-story-item className="relative max-w-xl">
      <h3 className="text-[clamp(2.75rem,min(6vw,11svh),6.5rem)] font-black uppercase leading-[0.88] tracking-[-0.03em] [font-stretch:80%]">
        {chapter.title[0]}
        <br />
        <em className="accent-word normal-case tracking-normal">{chapter.title[1]}</em>
      </h3>
      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{chapter.text}</p>
    </div>
  );
}

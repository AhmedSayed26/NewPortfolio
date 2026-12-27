/** Progress line: one mark per chapter, and a fill that follows the track (StoryMotion). */
export default function StoryProgress({ marks, total }) {
  return (
    <div aria-hidden="true" className="container hidden pb-8 motion-safe:md:block">
      <div className="flex items-center gap-6">
        <span className="section-label whitespace-nowrap tabular-nums">
          Chapter <span data-story-counter>01</span> / {total}
        </span>
        <div className="relative h-px flex-1 bg-line">
          <span data-story-fill className="absolute inset-0 origin-left scale-x-0 bg-foreground" />
          <div className="absolute inset-0 flex justify-between">
            {Array.from({ length: marks }, (_, i) => (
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
  );
}

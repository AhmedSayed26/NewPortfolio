import { BUILD_LOG, progressBar } from "./buildLog";

const lineClass = (i) => {
  if (i === BUILD_LOG.length - 1) return "text-brand-text";
  return i === 0 ? "" : "text-muted-foreground";
};

/** The live build log (large screens). useHeroIntro prints it. */
export default function BuildLog() {
  return (
    <div data-hero-log aria-hidden="true" className="absolute right-0 top-0 z-20 hidden lg:block">
      <div
        data-intro
        className="rounded-xl border border-line bg-surface/85 px-4 py-3 sm:mt-5 font-mono text-[11px] leading-relaxed shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)] backdrop-blur-md"
      >
        {BUILD_LOG.map((line, i) => (
          <div key={line.text} data-build-line className={lineClass(i)}>
            {line.text}
          </div>
        ))}
        <div className="mt-1.5 flex items-center gap-2">
          <span data-build-bar className="tracking-[-0.1em] text-brand-text">
            {progressBar(0)}
          </span>
          <span data-build-pct className="tabular-nums">0%</span>
        </div>
      </div>
    </div>
  );
}

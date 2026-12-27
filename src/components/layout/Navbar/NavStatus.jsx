"use client";

import Clock from "@/components/ui/Clock";
import { menuItems } from "@/data/navigation";
import { heroData } from "@/data/personal";
import { pad } from "@/lib/format";
import { useActiveSection } from "@/lib/sectionSpy";

/** Middle of the header: the section in view, local time and availability. */
export default function NavStatus() {
  return (
    <div className="section-label hidden items-center gap-6 md:flex">
      <NowLabel />
      <span>
        {heroData.location}{" "}
        <time className="tabular-nums text-foreground">
          <Clock timeZone={heroData.timeZone} />
        </time>
      </span>
      {heroData.available && (
        <span className="hidden items-center gap-2 text-foreground xl:flex">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-70" />
            <span className="relative size-2 rounded-full bg-brand" />
          </span>
          Open to work
        </span>
      )}
    </div>
  );
}

function NowLabel() {
  const active = useActiveSection();
  const index = Math.max(0, menuItems.findIndex((item) => item.id === active));
  const name = index === 0 ? "Index" : menuItems[index].label;

  return (
    <span className="flex items-center gap-3 rounded-full border border-line px-3.5 py-1.5">
      <span className="flex items-center gap-2 text-foreground">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
        Now
      </span>
      <span aria-hidden="true">·</span>
      <span className="tabular-nums">{pad(index)}</span>
      <span className="now-label text-foreground">
        <span key={active} className="now-label__item">
          {name}
        </span>
      </span>
    </span>
  );
}

import { Lock, RotateCw } from "lucide-react";
import { pad } from "@/lib/format";

function splitUrl(url) {
  try {
    const u = new URL(url);
    return { domain: u.host.replace(/^www\./, ""), path: u.pathname === "/" ? "" : u.pathname };
  } catch {
    return { domain: "localhost:3000", path: "" };
  }
}

/** Browser chrome: traffic lights, the tab, and an address bar with the real URL. */
export default function WindowBar({ title, url, index, total }) {
  const { domain, path } = splitUrl(url);

  return (
    <div className="work-window__bar">
      <span aria-hidden="true" className="flex gap-1.5">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
      </span>
      <span aria-hidden="true" className="work-window__tab">
        <span className="size-2 rounded-full bg-brand" />
        <span className="truncate">{title}</span>
      </span>
      <span className="work-window__url">
        <span className="sr-only">Address: </span>
        <Lock size={12} aria-hidden="true" className="shrink-0" />
        <span className="truncate">
          <span className="text-foreground">{domain}</span>
          {path}
        </span>
        <RotateCw size={12} aria-hidden="true" className="ml-auto hidden shrink-0 sm:block" />
      </span>
      <span aria-hidden="true" className="section-label hidden tabular-nums lg:inline">
        {pad(index + 1)}/{pad(total)}
      </span>
    </div>
  );
}

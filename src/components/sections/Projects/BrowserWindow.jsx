import Image from "next/image";
import ExternalLink from "@/components/ui/ExternalLink";
import DetailsPanel from "./DetailsPanel";
import WindowBar from "./WindowBar";

/** One project as a browser window (styles/work.css). */
export default function BrowserWindow({ project, index, total }) {
  const url = project.liveUrl || project.githubUrl;

  return (
    <article data-window className="work-window">
      <WindowBar title={project.title} url={url} index={index} total={total} />

      <div className="work-window__body">
        {url ? (
          <ExternalLink
            href={url}
            data-cursor="view"
            data-cursor-label={project.liveUrl ? "Visit" : "Code"}
            aria-label={`Open ${project.title}`}
            className="group/screen relative block"
          >
            <Screen project={project} />
          </ExternalLink>
        ) : (
          <Screen project={project} />
        )}
        <DetailsPanel project={project} index={index} />
      </div>
    </article>
  );
}

function Screen({ project }) {
  return (
    <div className="work-window__screen">
      <Image
        src={project.image}
        alt={`${project.title} screenshot`}
        fill
        sizes="(max-width: 768px) 92vw, (max-width: 1440px) 62vw, 864px"
        className="object-cover object-top transition-transform duration-1000 ease-out group-hover/screen:scale-[1.03]"
      />
    </div>
  );
}

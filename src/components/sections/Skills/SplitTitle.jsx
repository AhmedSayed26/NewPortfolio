import { Fragment } from "react";

/** A panel title, one box per letter so SkillsMotion can raise them. */
export default function SplitTitle({ children: title }) {
  return (
    <h3 aria-label={title} className="stack-panel__title">
      {title.split(" ").map((word, w) => (
        <Fragment key={w}>
          {/* the space sits between the word boxes: inside one it would collapse */}
          {w > 0 && " "}
          <span aria-hidden="true" className="inline-block whitespace-nowrap">
            {[...word].map((ch, c) => (
              <span key={c} data-char className="inline-block">
                {ch}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </h3>
  );
}

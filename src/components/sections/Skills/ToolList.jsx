"use client";

import { useState } from "react";
import Image from "next/image";

/** A category's tools, and the line under them that explains the one in focus. */
export default function ToolList({ label, tools, description }) {
  const [active, setActive] = useState(null);

  return (
    <>
      <ul aria-label={label} className="stack-panel__tools">
        {tools.map((tool) => (
          <li key={tool.name} data-tool className="flex">
            <button
              type="button"
              className="stack-tool"
              onPointerEnter={() => setActive(tool)}
              onPointerLeave={() => setActive(null)}
              onClick={() => setActive(tool)} // a tap: some phones don't focus buttons
              onFocus={() => setActive(tool)}
              onBlur={() => setActive(null)}
            >
              <span className="stack-tool__icon">
                {tool.icon ? (
                  <Image src={tool.icon} alt="" width={40} height={40} draggable={false} />
                ) : (
                  <span aria-hidden="true" className="stack-tool__initials">{tool.name.slice(0, 2)}</span>
                )}
              </span>
              {tool.name}
            </button>
          </li>
        ))}
      </ul>

      <p className="stack-panel__note" aria-live="polite">
        {active ? (
          <>
            <strong>{active.name}</strong> — {active.note}
          </>
        ) : (
          description
        )}
      </p>
    </>
  );
}

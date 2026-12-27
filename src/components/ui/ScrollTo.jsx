"use client";

import { scrollToTarget } from "@/lib/scroll";

/** Smooth-scrolls to `to` ("#about"; "#home" is the top). A link by default, or as="button". */
export default function ScrollTo({ as: Tag = "a", to, children, ...rest }) {
  const props = Tag === "a" ? { href: to } : { type: "button" };
  return (
    <Tag
      {...props}
      {...rest}
      onClick={(e) => {
        e.preventDefault();
        scrollToTarget(to === "#home" ? 0 : to);
      }}
    >
      {children}
    </Tag>
  );
}

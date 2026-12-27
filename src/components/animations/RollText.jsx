import { cn } from "@/lib/utils";

/**
 * Text that rolls up on hover and is replaced by a copy of itself.
 * Hover is taken from the nearest <a>, <button> or .roll-trigger ancestor
 * (see .roll in globals.css). hoverClassName styles the incoming copy,
 * e.g. "accent-word" for the italic serif swap.
 */
export default function RollText({ children, className, hoverClassName }) {
  return (
    <span className={cn("roll", className)}>
      <span className="roll__item">{children}</span>
      <span aria-hidden="true" className={cn("roll__item roll__item--next", hoverClassName)}>
        {children}
      </span>
    </span>
  );
}

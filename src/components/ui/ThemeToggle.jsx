"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { getServerTheme, getTheme, setTheme, subscribeTheme } from "@/lib/theme";
import { syncTone } from "@/lib/tone";

export function useTheme() {
  return useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
}

export default function ThemeToggle({ className }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  const toggle = (event) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      syncTone();
      return;
    }

    // Circle grows out of the button until it covers the farthest corner.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => setTheme(next));
      syncTone(); // section-tone colours for the new theme, before the snapshot
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "cubic-bezier(0.76, 0, 0.24, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      data-cursor="link"
      className={cn(
        "relative grid size-9 place-items-center overflow-hidden rounded-full border border-line text-foreground transition-colors duration-300 hover:bg-brand hover:text-brand-ink hover:border-brand",
        className
      )}
    >
      <Sun
        size={16}
        aria-hidden="true"
        className={cn(
          "absolute transition-all duration-500",
          theme === "dark" ? "translate-y-0 rotate-0 opacity-100" : "translate-y-6 rotate-90 opacity-0"
        )}
      />
      <Moon
        size={16}
        aria-hidden="true"
        className={cn(
          "absolute transition-all duration-500",
          theme === "light" ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-6 -rotate-90 opacity-0"
        )}
      />
    </button>
  );
}

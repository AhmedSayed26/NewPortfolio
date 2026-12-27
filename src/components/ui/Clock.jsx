"use client";

import { useClock } from "@/hooks/useClock";

/** Live time as plain text. The only component that re-renders every second. */
export default function Clock({ timeZone }) {
  return useClock(timeZone) ?? "--:--:--";
}

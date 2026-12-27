"use client";

import { useSyncExternalStore } from "react";

// Live "HH:MM:SS" in a given time zone. null on the server / during hydration,
// so render a placeholder ("--:--") for that case.
const formatters = new Map();

function format(timeZone) {
  if (!formatters.has(timeZone)) {
    formatters.set(
      timeZone,
      new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      })
    );
  }
  return formatters.get(timeZone).format(new Date());
}

function subscribe(callback) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

export function useClock(timeZone) {
  return useSyncExternalStore(
    subscribe,
    () => format(timeZone),
    () => null
  );
}

// Which page section is in view. Written by components/layout/ScrollSpy,
// read with useActiveSection().

import { useSyncExternalStore } from "react";

let active = "home";
const listeners = new Set();

export function setActiveSection(id) {
  if (id === active) return;
  active = id;
  listeners.forEach((fn) => fn());
}

function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function useActiveSection() {
  return useSyncExternalStore(subscribe, () => active, () => "home");
}

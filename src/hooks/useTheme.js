"use client";

import { useSyncExternalStore } from "react";
import { getServerTheme, getTheme, subscribeTheme } from "@/lib/theme";

export function useTheme() {
  return useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
}

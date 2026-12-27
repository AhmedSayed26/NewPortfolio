"use client";

import { createContext, useContext } from "react";

/** { isLoaded }: true once the preloader curtain starts lifting (set by AppShell). */
export const LoadingContext = createContext({ isLoaded: false });

export function useLoading() {
  return useContext(LoadingContext);
}

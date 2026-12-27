"use client";

import { createContext, useCallback, useContext, useState } from "react";
import Loader from "@/components/ui/Loader";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Cursor from "@/components/animations/Cursor";
import Inspector from "@/components/animations/Inspector";

const LoadingContext = createContext({ isLoaded: false });

export function useLoading() {
  return useContext(LoadingContext);
}

export default function AppShell({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);

  const handleLoaderComplete = useCallback(() => setIsLoaded(true), []);
  const handleLoaderFinish = useCallback(() => setShowLoader(false), []);

  return (
    <LoadingContext.Provider value={{ isLoaded }}>
      <SmoothScroll />
      <Cursor />
      <Inspector />
      {showLoader && (
        <Loader onComplete={handleLoaderComplete} onFinish={handleLoaderFinish} />
      )}
      {children}
    </LoadingContext.Provider>
  );
}

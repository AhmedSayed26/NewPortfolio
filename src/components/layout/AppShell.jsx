"use client";

import { useCallback, useState } from "react";
import dynamic from "next/dynamic";
import Loader from "@/components/ui/Loader";
import SmoothScroll from "@/components/animations/SmoothScroll";
import { LoadingContext } from "@/hooks/useLoading";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { FINE_POINTER } from "@/lib/motion/media";

// Mouse-only extras: their code is never downloaded on touch devices.
const Cursor = dynamic(() => import("@/components/animations/Cursor"), { ssr: false });
const Inspector = dynamic(() => import("@/components/animations/Inspector"), { ssr: false });

export default function AppShell({ children }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const finePointer = useMediaQuery(FINE_POINTER);

  const handleLoaderComplete = useCallback(() => setIsLoaded(true), []);
  const handleLoaderFinish = useCallback(() => setShowLoader(false), []);

  return (
    <LoadingContext.Provider value={{ isLoaded }}>
      <SmoothScroll />
      {finePointer && <Cursor />}
      {finePointer && <Inspector />}
      {showLoader && (
        <Loader onComplete={handleLoaderComplete} onFinish={handleLoaderFinish} />
      )}
      {children}
    </LoadingContext.Provider>
  );
}

"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { subscribeAnimationFrame } from "@/lib/animation-frame";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1,
      smoothWheel: true,
    });

    const unsubscribe = subscribeAnimationFrame((time) => {
      lenis.raf(time);
    });

    return () => {
      unsubscribe();
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

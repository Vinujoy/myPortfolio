"use client";

import React, { useEffect } from "react";
import type Lenis from "lenis";
import "lenis/dist/lenis.css";

const QUERY = "(prefers-reduced-motion: reduce)";

/**
 * Eased wheel scrolling (lerp 0.1). Not created at all while the visitor asks for
 * reduced motion, and torn down if they switch it on mid-visit. Touch scrolling
 * stays native. Hash links keep their section offsets (Lenis reads scroll-margin-top).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    let lenis: Lenis | null = null;
    let gone = false;

    // Lenis is fetched after hydration, so it never sits on the path to first paint.
    const start = async () => {
      const { default: LenisClass } = await import("lenis");
      if (gone || lenis || mq.matches) return;
      lenis = new LenisClass({ lerp: 0.1, smoothWheel: true, anchors: true, autoRaf: true });
    };

    const sync = () => {
      if (mq.matches) {
        lenis?.destroy();
        lenis = null;
      } else {
        void start();
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      gone = true;
      mq.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}

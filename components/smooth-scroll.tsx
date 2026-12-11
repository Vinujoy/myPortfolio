"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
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

    const sync = () => {
      if (mq.matches) {
        lenis?.destroy();
        lenis = null;
      } else if (!lenis) {
        lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true, autoRaf: true });
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}

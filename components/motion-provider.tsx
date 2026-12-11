"use client";

import React from "react";
import { MotionConfig } from "framer-motion";

/** One switch for every framer-motion component: with prefers-reduced-motion, transform and layout animation is skipped. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

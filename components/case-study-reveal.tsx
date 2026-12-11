"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type CaseStudyRevealProps = {
  children: ReactNode;
  /** stagger position, 60ms per step (same as the home page Reveal) */
  step?: number;
  className?: string;
};

// --ease-out and --dur-lg / --stagger from globals.css, as numbers for framer-motion.
// Under prefers-reduced-motion, MotionConfig (components/motion-provider.tsx) drops the y travel.
export default function CaseStudyReveal({
  children,
  step = 0,
  className,
}: CaseStudyRevealProps) {
  return (
    <motion.section
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1], delay: step * 0.06 }}
    >
      {children}
    </motion.section>
  );
}

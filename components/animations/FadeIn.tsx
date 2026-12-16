"use client";

import { motion } from "motion/react";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Keep content fully opaque from the first paint (use for LCP text). */
  noFade?: boolean;
}

/**
 * Entrance animation for above-the-fold content (Motion).
 * Same markup on server and client; reduced motion is handled globally by
 * <MotionConfig reducedMotion="user"> (movement is skipped, fades remain).
 */
export function FadeIn({ children, className, delay = 0, y = 18, noFade = false }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: noFade ? 1 : 0, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

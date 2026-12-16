"use client";

import { motion } from "motion/react";

/**
 * Word-by-word masked reveal for the hero name. Text stays fully opaque
 * (only translated), so it is visible to crawlers and counts for LCP.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
 */
export function AnimatedName({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, i) => (
        <span key={word + i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span
            className="inline-block text-gradient"
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? <span className="inline-block w-[0.25em]" aria-hidden /> : null}
        </span>
      ))}
    </span>
  );
}

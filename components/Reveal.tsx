"use client";

import { MotionConfig, motion } from "framer-motion";
import { EASE, viewportOnce } from "@/lib/motion";

interface RevealProps {
  children: React.ReactNode;
  /** Extra delay in seconds, e.g. to stagger siblings. */
  delay?: number;
  className?: string;
}

/**
 * Scroll-triggered fade-up wrapper. Lets Server Component pages reveal
 * content on scroll without becoming Client Components themselves.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.55, ease: EASE, delay }}
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

import type { Variants } from "framer-motion";

/**
 * Shared motion language for the whole site (see Design.md → Motion).
 * Reuse these variants instead of inventing per-component animations.
 */

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Content group rising into place. Standard entrance/reveal. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE },
  },
};

/** Parent wrapper that staggers its fadeUp/scaleIn children. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

/** Subtle scale-in for cards and media. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

/** Default viewport settings for scroll-triggered reveals. */
export const viewportOnce = { once: true, margin: "-80px" } as const;

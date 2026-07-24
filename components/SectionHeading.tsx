"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  /** Center the heading block (defaults to left-aligned). */
  align?: "left" | "center";
  /** Render as h1 on page heroes (defaults to h2). */
  as?: "h1" | "h2";
  /** Use "light" on dark backgrounds so the heading/description stay legible. */
  tone?: "default" | "light";
}

export default function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  as: Tag = "h2",
  tone = "default",
}: SectionHeadingProps) {
  const isHero = Tag === "h1";
  const isLight = tone === "light";

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}
    >
      {eyebrow && (
        <motion.p
          variants={fadeUp}
          className="text-xs font-semibold uppercase tracking-[0.2em] text-sage"
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.div variants={fadeUp}>
        <Tag
          className={`mt-2 font-semibold tracking-tight ${
            isLight ? "text-cream" : "text-charcoal"
          } ${
            isHero
              ? "text-4xl sm:text-5xl lg:text-6xl"
              : "text-2xl sm:text-3xl"
          }`}
        >
          {heading}
        </Tag>
      </motion.div>
      {description && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 leading-relaxed ${
            isLight ? "text-cream/70" : "text-muted"
          } ${isHero ? "text-lg" : "text-base"}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  );
}

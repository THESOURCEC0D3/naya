"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductCategory } from "@/types/product";

interface CategoryCard {
  category: ProductCategory;
  image: string;
  blurb: string;
}

/**
 * Category cards for the homepage carousel. Each maps a category to an
 * editorial lifestyle image (free Unsplash photos, downloaded to
 * /public/images/categories) and a one-line blurb.
 */
const CATEGORY_CARDS: CategoryCard[] = [
  { category: "Skincare", image: "/images/categories/skincare.jpg", blurb: "Cleanse, brighten, hydrate, protect." },
  { category: "Hair Care", image: "/images/categories/hair-care.jpg", blurb: "From wash day to every day." },
  { category: "Body Care", image: "/images/categories/body-care.jpg", blurb: "Soft skin, all year round." },
  { category: "Fragrance", image: "/images/categories/fragrance.jpg", blurb: "Scents that feel like you." },
  { category: "Hygiene & Grooming", image: "/images/categories/hygiene-grooming.jpg", blurb: "The everyday essentials." },
];

const EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
const SLIDE_MS = 600; // track transition duration
const INTERVAL_MS = 3000; // auto-advance cadence

export default function CategoryCarousel() {
  const len = CATEGORY_CARDS.length;
  // Three copies so there's always a clone on both sides to slide into.
  const slides = [...CATEGORY_CARDS, ...CATEGORY_CARDS, ...CATEGORY_CARDS];

  // Start on the middle copy so prev/next both have room.
  const [active, setActive] = useState(len);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const trackRef = useRef<HTMLUListElement>(null);

  // Respect the user's reduced-motion preference (kills auto-advance).
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Auto-advance one card every INTERVAL_MS, unless paused or reduced-motion.
  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => {
      setAnimate(true);
      setActive((a) => a + 1);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, reduced]);

  // After each animated slide settles, snap the index back into the middle
  // copy's range [len, 2*len) with no transition — the clones make it seamless.
  const handleRest = (e: React.TransitionEvent) => {
    if (e.target !== trackRef.current || e.propertyName !== "transform") return;
    if (active >= 2 * len) {
      setAnimate(false);
      setActive((a) => a - len);
    } else if (active < len) {
      setAnimate(false);
      setActive((a) => a + len);
    }
  };

  const go = (delta: number) => {
    setAnimate(true);
    setActive((a) => a + delta);
  };

  const goToDot = (i: number) => {
    setAnimate(true);
    setActive(len + i);
  };

  const current = ((active % len) + len) % len;

  return (
    <div
      className="[--basis:80%] sm:[--basis:50%] lg:[--basis:33.3333%]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Product categories"
    >
      <div className="overflow-hidden">
        <ul
          ref={trackRef}
          className="flex w-full"
          style={{
            // One step left = one card, because both the card width and this
            // translate resolve as a percentage of the same container width.
            transform: "translateX(calc(var(--active) * var(--basis) * -1))",
            transitionProperty: "transform",
            transitionDuration: animate ? `${SLIDE_MS}ms` : "0ms",
            transitionTimingFunction: EASE_CSS,
            ["--active" as string]: active,
          }}
          onTransitionEnd={handleRest}
        >
          {slides.map((card, i) => {
            // Only the visible middle copy is exposed to assistive tech.
            const isClone = i < len || i >= 2 * len;
            return (
              <li
                key={`${card.category}-${i}`}
                className="shrink-0 grow-0 px-2 sm:px-3"
                style={{ width: "var(--basis)" }}
                aria-hidden={isClone}
              >
                <Link
                  href={`/products?category=${encodeURIComponent(card.category)}`}
                  tabIndex={isClone ? -1 : undefined}
                  className="group relative block h-[380px] overflow-hidden rounded-2xl bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 sm:h-[420px] lg:h-[460px]"
                >
                  <Image
                    src={card.image}
                    alt={card.category}
                    fill
                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Overlay behind the text for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="text-xl font-semibold text-cream sm:text-2xl">
                      {card.category}
                    </h3>
                    <p className="mt-1 text-sm text-cream/80">{card.blurb}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-cream transition-transform duration-200 group-hover:translate-x-1">
                      Browse
                      <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2" role="tablist" aria-label="Choose category slide">
          {CATEGORY_CARDS.map((card, i) => (
            <button
              key={card.category}
              type="button"
              role="tab"
              aria-selected={current === i}
              aria-label={`Go to ${card.category}`}
              onClick={() => goToDot(i)}
              className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 ${
                current === i ? "w-6 bg-charcoal" : "w-2 bg-line hover:bg-muted"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous category"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-charcoal transition-colors duration-200 hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            <ChevronLeft size={18} strokeWidth={1.75} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next category"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-charcoal transition-colors duration-200 hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            <ChevronRight size={18} strokeWidth={1.75} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}

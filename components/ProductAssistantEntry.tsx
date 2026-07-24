"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

/**
 * Entry point for the future AI Product Assistant.
 *
 * The assistant does NOT exist yet, so this deliberately does not fake one.
 * It establishes the visual home and the interaction point; clicking simply
 * discloses that it's coming soon and offers real human help via WhatsApp.
 * When the assistant ships, this button's onClick opens its panel/drawer.
 */
export default function ProductAssistantEntry() {
  const [open, setOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <section
        aria-labelledby="assistant-heading"
        className="rounded-2xl bg-charcoal p-8 text-center text-cream sm:p-12"
      >
        <Sparkles
          size={28}
          strokeWidth={1.5}
          aria-hidden
          className="mx-auto text-sage"
        />
        <h2
          id="assistant-heading"
          className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          Not sure which product is right for you?
        </h2>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-cream/70">
          Our Product Assistant will help you explore options, compare products,
          and build a routine that fits. It&apos;s coming soon.
        </p>

        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="assistant-note"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-7 text-sm font-medium text-charcoal transition-colors duration-200 hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            <Sparkles size={16} strokeWidth={1.75} aria-hidden />
            Chat with our Product Assistant
            <span className="rounded-full bg-sage-soft px-2 py-0.5 text-xs font-semibold text-charcoal">
              Soon
            </span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.p
                id="assistant-note"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden text-sm text-cream/70"
              >
                The assistant isn&apos;t ready yet — in the meantime, our team is
                happy to help.{" "}
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded font-medium text-sage underline underline-offset-2 transition-colors duration-200 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
                >
                  <MessageCircle size={14} strokeWidth={1.75} aria-hidden />
                  Chat with us on WhatsApp
                </a>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}

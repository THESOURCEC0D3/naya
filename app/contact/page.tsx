import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach NAYA directly on WhatsApp for orders, product questions, and delivery details.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Contact"
        heading="Talk to us directly."
        description="WhatsApp is the fastest way to reach us — for orders, product questions, or delivery arrangements. A real person replies, usually within the hour."
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <div className="flex h-full flex-col items-start justify-between gap-8 rounded-2xl bg-charcoal p-8 text-cream sm:p-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
                Fastest way to order
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                Chat with NAYA on WhatsApp
              </h2>
              <p className="mt-4 max-w-lg leading-relaxed text-cream/70">
                Tell us what you&rsquo;d like to order — or describe your skin
                or hair and we&rsquo;ll point you to the right products. We
                confirm
                availability, delivery, and payment in the chat.
              </p>
            </div>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-cream px-7 text-sm font-medium text-charcoal transition-colors duration-200 hover:bg-sage-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
              Open WhatsApp chat
            </a>
          </div>
        </Reveal>

        <div className="grid gap-4">
          <Reveal delay={0.08}>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <MapPin size={20} strokeWidth={1.75} aria-hidden className="text-sage" />
              <h2 className="mt-3 font-semibold text-charcoal">Based in Lagos</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                We deliver across Lagos and ship nationwide. Delivery details
                are confirmed with every order.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <Clock size={20} strokeWidth={1.75} aria-hidden className="text-sage" />
              <h2 className="mt-3 font-semibold text-charcoal">Response hours</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Monday to Saturday, 9am–7pm WAT. Messages sent outside these
                hours are answered the next morning.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "NAYA is a local personal-care brand built on a simple idea: everyone deserves products that work, honestly described and easy to order.",
};

const VALUES = [
  {
    title: "For everyone",
    body: "Skincare and grooming aren't gendered. Our products are made for every skin, every hair type, and everyone who wants to look after themselves.",
  },
  {
    title: "Honest claims",
    body: "We say what a product is designed to do and nothing more. No miracle cures, no impossible promises — just products that earn their place in your routine.",
  },
  {
    title: "Made for here",
    body: "Formulated with our climate in mind — heat, humidity, and harmattan included — with ingredients like unrefined West African shea butter.",
  },
  {
    title: "A conversation away",
    body: "Ordering shouldn't need an account and a checkout flow. Find what you want, send one WhatsApp message, and talk to a real person.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Our story"
        heading="Personal care, made personal."
        description="NAYA started with a simple frustration: shelves full of products with loud promises and little honesty. We built a small catalogue we actually believe in — and made ordering as easy as sending a message."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {VALUES.map((value, index) => (
          <Reveal key={value.title} delay={index * 0.06}>
            <div className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-charcoal">
                {value.title}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">{value.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14">
        <div className="rounded-2xl bg-sage-soft p-8 sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight text-charcoal">
            See what we make
          </h2>
          <p className="mt-2 max-w-xl text-muted">
            Fifteen products across five categories — every one of them
            described honestly.
          </p>
          <Link
            href="/products"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
          >
            Browse the catalogue
            <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}

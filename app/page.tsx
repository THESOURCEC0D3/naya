import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  LifeBuoy,
  ListPlus,
  MessageCircle,
  Repeat,
  Send,
  Sparkles,
} from "lucide-react";
import { featuredProducts } from "@/data/products";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { FEATURES } from "@/lib/features";
import CategoryCarousel from "@/components/CategoryCarousel";
import ProductAssistantEntry from "@/components/ProductAssistantEntry";
import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";

// Why-NAYA value points and ordering steps live as data so the JSX stays
// declarative and the icons are easy to swap.
const WHY_NAYA = [
  {
    icon: Sparkles,
    title: "Personal Care",
    text: "Products for skin, hair, body, hygiene, and fragrance — for everyone.",
  },
  {
    icon: Repeat,
    title: "Made for Real Routines",
    text: "Explore products that fit the way you actually care for yourself.",
  },
  {
    icon: MessageCircle,
    title: "Easy Ordering",
    text: "Build your order, or contact us directly on WhatsApp.",
  },
  {
    icon: LifeBuoy,
    title: "Help When You Need It",
    text: "Get guidance when you're not sure where to start.",
  },
];

const ORDER_STEPS = [
  {
    icon: Compass,
    title: "Browse",
    text: "Explore the catalogue and find what you need.",
  },
  {
    icon: ListPlus,
    title: "Build your order",
    text: "Add one or more products to your Order List as you go.",
  },
  {
    icon: Send,
    title: "Send your order",
    text: "Review your selection and send it to us on WhatsApp.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="Personal care for everyone"
              heading="Look after yourself, beautifully."
              description="NAYA brings together skincare, hair care, body care, fragrance, and everyday grooming essentials — thoughtfully made, honestly priced, and ordered in one WhatsApp message."
            />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
              >
                Shop all products
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
              </Link>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-7 text-sm font-medium text-charcoal transition-colors duration-200 hover:border-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
              >
                <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
                Chat on WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sage-soft lg:aspect-square">
              <Image
                src="/images/unisex-signature-perfume.webp"
                alt="NAYA Unisex Signature Fragrance bottle"
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-10"
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-charcoal">
                The Unisex Signature Fragrance
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="border-y border-line bg-sage-soft">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="Browse by category"
            heading="Whatever you're here for"
            description="Five categories covering the whole routine — for every skin, every hair type, and every gender."
          />
          <Reveal className="mt-10">
            <CategoryCarousel />
          </Reveal>
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Customer favourites"
            heading="Featured products"
            description="A few good places to start — the products we reach for ourselves."
          />
          <Reveal>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal underline decoration-sage decoration-2 underline-offset-4 transition-colors duration-200 hover:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
            >
              View all products
              <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
            </Link>
          </Reveal>
        </div>
        <div className="mt-10">
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* Why NAYA */}
      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            tone="light"
            eyebrow="Why NAYA"
            heading="Personal care that fits your life."
            description="Personal care isn't one-size-fits-all. NAYA is built to help you find what works for you — and order it the easy way."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_NAYA.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-cream p-6">
                    <Icon size={22} strokeWidth={1.75} aria-hidden className="text-sage" />
                    <h3 className="font-semibold text-charcoal">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product Assistant CTA — behind a feature flag (off by default) */}
      {FEATURES.productAssistant && (
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
            <ProductAssistantEntry />
          </Reveal>
        </section>
      )}

      {/* How ordering works — three steps */}
      <section className="border-t border-line bg-sage-soft">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            heading="Ordering is simple."
            description="No accounts, no checkout forms. Find what you need, then order the way that suits you."
          />
          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {ORDER_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title} delay={index * 0.08}>
                  <li className="flex h-full flex-col gap-3 rounded-2xl border border-line bg-cream p-6">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-semibold text-cream">
                        {index + 1}
                      </span>
                      <Icon size={20} strokeWidth={1.75} aria-hidden className="text-sage" />
                    </div>
                    <h3 className="font-semibold text-charcoal">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </li>
                </Reveal>
              );
            })}
          </ol>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
            Prefer to order a single item? You can send any product straight to
            us on WhatsApp from its own page — the Order List is there for when
            you want to send several at once.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:pb-20 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-line bg-sage-soft p-10 text-center sm:p-14">
            <h2 className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
              Ready to find what works for you?
            </h2>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">
              Browse skincare, hair care, body care, fragrance, and everyday
              essentials — all in one place.
            </p>
            <Link
              href="/products"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-charcoal px-7 text-sm font-medium text-cream transition-colors duration-200 hover:bg-charcoal/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
            >
              Explore Products
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}

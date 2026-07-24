import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/types/product";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-charcoal text-cream">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="max-w-xs">
            <p className="text-lg font-bold tracking-[0.25em]">NAYA</p>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              Personal care for everyone. Skincare, hair care, body care,
              fragrance, and everyday essentials — made simple, ordered on
              WhatsApp.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/products", label: "Products" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream/70 transition-colors duration-200 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Product categories">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Categories
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    href={`/products?category=${encodeURIComponent(category)}`}
                    className="text-cream/70 transition-colors duration-200 hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sage">
              Get in touch
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/70">
              Questions or ready to order? Chat with us directly.
            </p>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-sm font-medium transition-colors duration-200 hover:border-cream hover:bg-cream hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              <MessageCircle size={16} strokeWidth={1.75} aria-hidden />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <p className="mt-12 border-t border-cream/10 pt-6 text-xs text-cream/50">
          © {new Date().getFullYear()} NAYA. All rights reserved. A fictional
          brand built as a portfolio project.
        </p>
      </div>
    </footer>
  );
}

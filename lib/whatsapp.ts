import type { Product } from "@/types/product";

/**
 * NAYA business WhatsApp number, in international format — digits only
 * (country code + number, no "+", spaces, or dashes). Local number
 * 08065429005 → drop the leading 0 and prepend Nigeria's country code (234).
 */
export const WHATSAPP_NUMBER = "2348065429005";

/** Format a Naira price for display, e.g. ₦15,500. */
export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Build a wa.me link that opens a chat with a pre-filled message. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** WhatsApp link for ordering a single product directly from its card. */
export function getProductWhatsAppUrl(product: Product): string {
  const message = [
    "Hello NAYA, I would like to order the following product:",
    "",
    `Product: ${product.name}`,
    `Price: ${formatNaira(product.price)}`,
    "",
    "Please confirm availability and delivery details.",
  ].join("\n");
  return buildWhatsAppUrl(message);
}

/**
 * WhatsApp link for enquiring about an out-of-stock product. Used on the
 * product detail page when `inStock === false`, in place of a direct order.
 */
export function getAvailabilityWhatsAppUrl(product: Product): string {
  const message = [
    "Hello NAYA, I'm interested in this product and would like to know when it will be back in stock:",
    "",
    `Product: ${product.name}`,
    `Price: ${formatNaira(product.price)}`,
    "",
    "Please let me know about availability and delivery.",
  ].join("\n");
  return buildWhatsAppUrl(message);
}

/** General enquiry link used on the contact page and footer. */
export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    "Hello NAYA, I have a question about your products."
  );
}

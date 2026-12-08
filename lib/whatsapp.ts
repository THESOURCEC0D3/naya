import type { Product } from "@/types/product";
import type { OrderItem } from "@/types/order";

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

/**
 * WhatsApp link for a complete multi-product order from the Order List.
 * Built dynamically from the current items — nothing about products is
 * hardcoded. Each line shows unit price and line total (price × quantity);
 * the subtotal is the sum of line totals, matching the on-page subtotal.
 */
export function getOrderWhatsAppUrl(items: OrderItem[]): string {
  const lines: string[] = [
    "Hello NAYA,",
    "",
    "I would like to order the following products:",
    "",
  ];

  items.forEach((item, index) => {
    lines.push(`${index + 1}. ${item.name}`);
    lines.push(`Quantity: ${item.quantity}`);
    lines.push(`Unit price: ${formatNaira(item.price)}`);
    lines.push(`Line total: ${formatNaira(item.price * item.quantity)}`);
    lines.push("");
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  lines.push(`Subtotal: ${formatNaira(subtotal)}`);
  lines.push("");
  lines.push("Please confirm availability and delivery details.");
  lines.push("");
  lines.push("Thank you.");

  return buildWhatsAppUrl(lines.join("\n"));
}

/** General enquiry link used on the contact page and footer. */
export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    "Hello NAYA, I have a question about your products."
  );
}

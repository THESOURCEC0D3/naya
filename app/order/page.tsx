import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import OrderView from "@/components/order/OrderView";

export const metadata: Metadata = {
  title: "Your Order",
  description:
    "Review the products in your NAYA order, adjust quantities, and send the whole order to us on WhatsApp.",
};

// Server Component: static shell + metadata. The interactive, state-driven
// body is the client <OrderView />.
export default function OrderPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        as="h1"
        eyebrow="Order List"
        heading="Your Order"
        description="Review your selection, adjust quantities, then send the whole order to us in one WhatsApp message."
      />
      <div className="mt-10">
        <OrderView />
      </div>
    </div>
  );
}

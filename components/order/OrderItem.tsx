"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import type { OrderItem as OrderItemType } from "@/types/order";
import { formatNaira } from "@/lib/whatsapp";
import { useOrder } from "@/hooks/useOrder";
import QuantitySelector from "@/components/order/QuantitySelector";

export default function OrderItem({ item }: { item: OrderItemType }) {
  const { increaseQuantity, decreaseQuantity, removeItem } = useOrder();
  const lineTotal = item.price * item.quantity;

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-surface p-4 sm:flex-nowrap">
      {/* Thumbnail (links back to the product) */}
      <Link
        href={`/products/${item.slug}`}
        aria-label={`View ${item.name}`}
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="80px"
          className="object-contain p-2"
        />
      </Link>

      {/* Name + unit price (line total shown inline on mobile) */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-charcoal">
          <Link
            href={`/products/${item.slug}`}
            className="rounded transition-colors duration-200 hover:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
          >
            {item.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{formatNaira(item.price)} each</p>
        <p className="mt-1 font-semibold text-charcoal sm:hidden">
          {formatNaira(lineTotal)}
        </p>
      </div>

      {/* Quantity controls + remove */}
      <div className="flex items-center gap-3">
        <QuantitySelector
          quantity={item.quantity}
          onIncrease={() => increaseQuantity(item.id)}
          onDecrease={() => decreaseQuantity(item.id)}
          label={item.name}
        />
        <button
          type="button"
          onClick={() => removeItem(item.id)}
          aria-label={`Remove ${item.name} from order`}
          className="flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-sage-soft hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          <Trash2 size={16} strokeWidth={1.75} aria-hidden />
        </button>
      </div>

      {/* Line total (desktop, right-aligned) */}
      <p className="hidden w-24 shrink-0 text-right font-semibold text-charcoal sm:block">
        {formatNaira(lineTotal)}
      </p>
    </div>
  );
}

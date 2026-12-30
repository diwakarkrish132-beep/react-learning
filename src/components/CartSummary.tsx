"use client";

import Price from "./Price";
import { getProduct } from "@/data/products";
import { useCartStore } from "@/lib/cartStore";

export default function CartSummary() {
  const items = useCartStore((state) => state.items);

  if (items.length === 0) return null;

  // Add in cents to avoid decimal errors
  const subtotalCents = items.reduce((total, item) => {
    const price = getProduct(item.slug)?.price ?? 0;
    return total + Math.round(price * 100) * item.quantity;
  }, 0);

  const shippingCents = subtotalCents > 4000 ? 0 : 500;

  return (
    <dl className="space-y-2 border-t border-cream-200 pt-4">
      <div className="flex justify-between">
        <dt>Subtotal</dt>
        <dd>
          <Price amount={subtotalCents / 100} />
        </dd>
      </div>

      <div className="flex justify-between">
        <dt>Shipping</dt>
        <dd>
          {shippingCents === 0 ? "Free" : <Price amount={shippingCents / 100} />}
        </dd>
      </div>

      <div className="flex justify-between font-semibold">
        <dt>Total</dt>
        <dd>
          <Price amount={(subtotalCents + shippingCents) / 100} />
        </dd>
      </div>
    </dl>
  );
}
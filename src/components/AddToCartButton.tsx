"use client";

import { useCartStore } from "@/lib/cartStore";

export default function AddToCartButton({ slug }: { slug: string }) {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <button
      type="button"
      onClick={() => addItem(slug)}
      className="w-full cursor-pointer bg-coffee-950 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800"
    >
      Add to cart
    </button>
  );
}
"use client";

import { useState } from "react";
import CartDrawer from "./CartDrawer";
import { useCartStore } from "@/lib/cartStore";

export default function CartBadge() {
  const [isOpen, setIsOpen] = useState(false);
  const count = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="cursor-pointer text-sm font-medium text-coffee-950 hover:text-caramel"
      >
        Cart ({count})
      </button>

      {isOpen && <CartDrawer onClose={() => setIsOpen(false)} />}
    </>
  );
}
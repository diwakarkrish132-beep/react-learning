"use client";

import { useEffect } from "react";
import { useCartStore } from "@/lib/cartStore";

export default function CartHydration() {
  useEffect(() => {
    async function loadCart() {
      await useCartStore.persist.rehydrate();
      useCartStore.setState({ isHydrated: true });
    }

    loadCart();
  }, []);

  return null;
}
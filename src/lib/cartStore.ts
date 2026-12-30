 import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getProduct } from "@/data/products";

export type CartItem = {
  slug: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  isHydrated: boolean;
  addItem: (slug: string, quantity?: number) => void;
  increase: (slug: string) => void;
  decrease: (slug: string) => void;
  remove: (slug: string) => void;
};

// Keep only valid items from the saved data
function cleanItems(saved: unknown): CartItem[] {
  const items = (saved as { items?: unknown } | null | undefined)?.items;
  if (!Array.isArray(items)) return [];

  const clean: CartItem[] = [];

  for (const item of items) {
    const slug = item?.slug;
    const quantity = item?.quantity;

    if (
      typeof slug === "string" &&
      Number.isInteger(quantity) &&
      quantity > 0 &&
      getProduct(slug)?.inStock &&
      !clean.some((saved) => saved.slug === slug)
    ) {
      clean.push({ slug, quantity });
    }
  }

  return clean;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isHydrated: false,

      addItem: (slug, quantity = 1) =>
        set((state) => {
          // A sold out coffee cannot go into the cart
          if (!getProduct(slug)?.inStock) return state;

          const exists = state.items.some((item) => item.slug === slug);

          return {
            items: exists
              ? state.items.map((item) =>
                  item.slug === slug
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
                )
              : [...state.items, { slug, quantity }],
          };
        }),

      increase: (slug) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.slug === slug
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        })),

      decrease: (slug) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.slug === slug
              ? { ...item, quantity: Math.max(1, item.quantity - 1) }
              : item
          ),
        })),

      remove: (slug) =>
        set((state) => ({
          items: state.items.filter((item) => item.slug !== slug),
        })),
    }),
    {
      name: "blue-bottle-cart",
      skipHydration: true,
      partialize: (state) => ({ items: state.items }),
      merge: (saved, current) => ({ ...current, items: cleanItems(saved) }),
    }
  )
);

// import { create } from "zustand";
// import { persist } from "zustand/middleware";

// export type CartItem = {
//   slug: string;
//   quantity: number;
// };

// type CartState = {
//   items: CartItem[];
//   isHydrated: boolean;
//   addItem: (slug: string, quantity?: number) => void;
//   increase: (slug: string) => void;
//   decrease: (slug: string) => void;
//   remove: (slug: string) => void;
// };

// export const useCartStore = create<CartState>()(
//   persist(
//     (set) => ({
//       items: [],
//       isHydrated: false,

//       addItem: (slug, quantity = 1) =>
//         set((state) => {
//           const exists = state.items.some((item) => item.slug === slug);

//           return {
//             items: exists
//               ? state.items.map((item) =>
//                   item.slug === slug
//                     ? { ...item, quantity: item.quantity + quantity }
//                     : item
//                 )
//               : [...state.items, { slug, quantity }],
//           };
//         }),

//       increase: (slug) =>
//         set((state) => ({
//           items: state.items.map((item) =>
//             item.slug === slug
//               ? { ...item, quantity: item.quantity + 1 }
//               : item
//           ),
//         })),

//       decrease: (slug) =>
//         set((state) => ({
//           items: state.items.map((item) =>
//             item.slug === slug
//               ? { ...item, quantity: Math.max(1, item.quantity - 1) }
//               : item
//           ),
//         })),

//       remove: (slug) =>
//         set((state) => ({
//           items: state.items.filter((item) => item.slug !== slug),
//         })),
//     }),
//     {
//       name: "blue-bottle-cart",
//       skipHydration: true,
//       partialize: (state) => ({ items: state.items }),
//     }
//   )
// );
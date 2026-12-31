"use client";

import Image from "next/image";
import Link from "next/link";
import Price from "./Price";
import { getProduct } from "@/data/products";
import { useCartStore } from "@/lib/cartStore";

export default function CartLines() {
  const items = useCartStore((state) => state.items);
  const isHydrated = useCartStore((state) => state.isHydrated);
  const increase = useCartStore((state) => state.increase);
  const decrease = useCartStore((state) => state.decrease);
  const remove = useCartStore((state) => state.remove);

  // Wait until the saved cart is loaded
  if (!isHydrated) return null;

  if (items.length === 0) {
    return (
      <div className="text-center">
        <p className="mb-4 text-coffee-700">Your cart is empty</p>
        <Link href="/shop" className="text-coffee-950 underline">
          Go to the shop
        </Link>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-cream-200">
      {items.map((item) => {
        const product = getProduct(item.slug);
        if (!product) return null;

        return (
          <li key={item.slug} className="flex gap-4 py-4">
            <Image
              src={product.image}
              alt={`${product.name} coffee`}
              width={80}
              height={80}
              sizes="80px"
              className="h-20 w-20 shrink-0 rounded bg-cream-100 object-cover"
            />

            <div className="min-w-0 flex-1">
              <p className="font-semibold">{product.name}</p>
              <Price amount={product.price} />

              <div className="mt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => decrease(item.slug)}
                  disabled={item.quantity === 1}
                  aria-label={`Decrease quantity of ${product.name}`}
                  className="h-8 w-8 cursor-pointer border border-cream-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  type="button"
                  onClick={() => increase(item.slug)}
                  aria-label={`Increase quantity of ${product.name}`}
                  className="h-8 w-8 cursor-pointer border border-cream-200"
                >
                  +
                </button>

                <button
                  type="button"
                  onClick={() => remove(item.slug)}
                  className="ml-auto cursor-pointer text-sm text-coffee-700 underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// "use client";

// import Link from "next/link";
// import Price from "./Price";
// import { getProduct } from "@/data/products";
// import { useCartStore } from "@/lib/cartStore";

// export default function CartLines() {
//   const items = useCartStore((state) => state.items);
//   const isHydrated = useCartStore((state) => state.isHydrated);
//   const increase = useCartStore((state) => state.increase);
//   const decrease = useCartStore((state) => state.decrease);
//   const remove = useCartStore((state) => state.remove);

//   // Wait until the saved cart is loaded
//   if (!isHydrated) return null;

//   if (items.length === 0) {
//     return (
//       <div className="text-center">
//         <p className="mb-4 text-coffee-700">Your cart is empty</p>
//         <Link href="/shop" className="text-coffee-950 underline">
//           Go to the shop
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <ul className="divide-y divide-cream-200">
//       {items.map((item) => {
//         const product = getProduct(item.slug);
//         if (!product) return null;

//         return (
//           <li key={item.slug} className="flex gap-4 py-4">
//             <img
//               src={product.image}
//               alt={product.name}
//               className="h-20 w-20 shrink-0 rounded bg-cream-100 object-cover"
//             />

//             <div className="min-w-0 flex-1">
//               <p className="font-semibold">{product.name}</p>
//               <Price amount={product.price} />

//               <div className="mt-2 flex flex-wrap items-center gap-3">
//                 <button
//                   type="button"
//                   onClick={() => decrease(item.slug)}
//                   disabled={item.quantity === 1}
//                   aria-label={`Decrease quantity of ${product.name}`}
//                   className="h-8 w-8 cursor-pointer border border-cream-200 disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   −
//                 </button>
//                 <span>{item.quantity}</span>
//                 <button
//                   type="button"
//                   onClick={() => increase(item.slug)}
//                   aria-label={`Increase quantity of ${product.name}`}
//                   className="h-8 w-8 cursor-pointer border border-cream-200"
//                 >
//                   +
//                 </button>

//                 <button
//                   type="button"
//                   onClick={() => remove(item.slug)}
//                   className="ml-auto cursor-pointer text-sm text-coffee-700 underline"
//                 >
//                   Remove
//                 </button>
//               </div>
//             </div>
//           </li>
//         );
//       })}
//     </ul>
//   );
// }
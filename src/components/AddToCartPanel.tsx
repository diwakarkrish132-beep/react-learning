"use client";

import { useState } from "react";
import { useCartStore } from "@/lib/cartStore";

type AddToCartPanelProps = {
  slug: string;
  inStock: boolean;
};

export default function AddToCartPanel({ slug, inStock }: AddToCartPanelProps) {
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <label htmlFor="quantity">Quantity</label>

      <select
        id="quantity"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="border border-cream-200 bg-white px-4 py-3"
      >
        {[1, 2, 3, 4, 5].map((number) => (
          <option key={number} value={number}>
            {number}
          </option>
        ))}
      </select>

      <button
        type="button"
        disabled={!inStock}
        onClick={() => addItem(slug, quantity)}
        className="bg-coffee-950 px-8 py-3 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800 disabled:cursor-not-allowed disabled:bg-cream-200 disabled:text-coffee-600"
      >
        {inStock ? "Add to cart" : "Sold out"}
      </button>
    </div>
  );
}

// "use client";

// import { useState } from "react";

// type AddToCartPanelProps = {
//   name: string;
//   inStock: boolean;
// };

// export default function AddToCartPanel({ name, inStock }: AddToCartPanelProps) {
//   const [quantity, setQuantity] = useState(1);

//   return (
//     <div className="flex flex-wrap items-center gap-4">
//       <label htmlFor="quantity">Quantity</label>

//       <select
//         id="quantity"
//         value={quantity}
//         onChange={(e) => setQuantity(Number(e.target.value))}
//         className="border border-cream-200 bg-white px-4 py-3"
//       >
//         {[1, 2, 3, 4, 5].map((number) => (
//           <option key={number} value={number}>
//             {number}
//           </option>
//         ))}
//       </select>

//       <button
//         type="button"
//         disabled={!inStock}
//         onClick={() => alert(`Added ${quantity} × ${name} to cart`)}
//         className="bg-coffee-950 px-8 py-3 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800 disabled:cursor-not-allowed disabled:bg-cream-200 disabled:text-coffee-600"
//       >
//         {inStock ? "Add to cart" : "Sold out"}
//       </button>
//     </div>
//   );
// }
import type { Metadata } from "next";
import CartLines from "@/components/CartLines";
import CartSummary from "@/components/CartSummary";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the coffees in your cart and see your total.",
};

export default function CartPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-8 text-4xl font-semibold text-coffee-950">Cart</h1>
      <CartLines />
      <CartSummary />
    </div>
  );
}

// import CartLines from "@/components/CartLines";
// import CartSummary from "@/components/CartSummary";

// export default function CartPage() {
//   return (
//     <div className="mx-auto max-w-2xl px-6 py-16">
//       <h1 className="mb-8 text-4xl font-semibold text-coffee-950">Cart</h1>
//       <CartLines />
//       <CartSummary />
//     </div>
//   );
// }
import type { Metadata } from "next";
import { Suspense } from "react";
import ProductGrid from "@/components/ProductGrid";
import ShopFilters from "@/components/ShopFilters";
import { getProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse all our coffees and filter them by roast and type.",
};

export default function ShopPage() {
  const products = getProducts();

  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl p-8">
          <ProductGrid products={products} />
        </div>
      }
    >
      <ShopFilters products={products} />
    </Suspense>
  );
}

// import { Suspense } from "react";
// import ProductGrid from "@/components/ProductGrid";
// import ShopFilters from "@/components/ShopFilters";
// import { getProducts } from "@/data/products";

// export default function ShopPage() {
//   const products = getProducts();

//   return (
//     <Suspense
//       fallback={
//         <div className="mx-auto max-w-7xl p-8">
//           <ProductGrid products={products} />
//         </div>
//       }
//     >
//       <ShopFilters products={products} />
//     </Suspense>
//   );
// }

// import ShopFilters from "@/components/ShopFilters";
// import { getProducts } from "@/data/products";

// export default function ShopPage() {
//     console.log("shop-page");
//   return <ShopFilters products={getProducts()} />;
// }

// import products from "@/data/products.json";
// import ProductGrid from "@/components/ProductGrid";
// import type { Products } from "@/data/types";

// export default function ShopPage() {
//   return (
//     <div className="px-6 py-16 md:px-16 lg:px-24">
//       <ProductGrid products={products as Products[]} />
//     </div>
//   );
// }

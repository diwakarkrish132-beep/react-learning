import ShopFilters from "@/components/ShopFilters";
import { getProducts } from "@/data/products";

export default function ShopPage() {
    console.log("shop-page");
  return <ShopFilters products={getProducts()} />;
}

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

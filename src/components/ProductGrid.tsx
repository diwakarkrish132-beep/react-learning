import type { Products } from "@/data/types";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Products[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}

// import type { Products } from "@/data/types";
// import ProductCard from "./ProductCard";

// type ProductGridProps = {
//   products: Products[];
// };

// export default function ProductGrid({ products }: ProductGridProps) {
//   return (
//     <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
//       {products.map((product) => (
//         <ProductCard key={product.slug} product={product} />
//       ))}
//     </div>
//   );
// }

import type { Products } from "@/data/types";
import ProductCard from "./ProductCard";

type ProductGridProps = {
  products: Products[];
};

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <section className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </section>
  );
}

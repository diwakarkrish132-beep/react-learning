
import products from "@/data/products.json";
import ProductGrid from "@/components/ProductGrid";
import type { Products } from "@/data/types";

export default function CardsLabPage() {
  return <ProductGrid products={products as Products[]} />;
}


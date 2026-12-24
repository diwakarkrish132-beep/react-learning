
import type { Products } from "@/data/types";
import Tag from "./Tag";
import Price from "./Price";

type ProductCardProps = {
  product: Products;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />

      <h2>{product.name}</h2>

      <Tag label={product.roast} />
      <Tag label={product.type} />

      <Price amount={product.price} />

      {product.inStock ? (
        <button>Add to cart</button>
      ) : (
        <button disabled>Sold out</button>
      )}
    </article>
  );
}

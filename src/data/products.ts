import productsData from "./products.json";
import type { Products } from "./types";

export function getProducts(): Products[] {
  return productsData;
}

export function getProduct(slug: string): Products | undefined {
  return getProducts().find((product) => product.slug === slug);
}
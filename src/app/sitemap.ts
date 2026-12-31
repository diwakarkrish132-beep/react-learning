import type { MetadataRoute } from "next";
import { getProducts } from "@/data/products";

export const dynamic = "force-static";

const siteUrl = "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/about"];
  const productPages = getProducts().map((product) => `/shop/${product.slug}`);

  return [...pages, ...productPages].map((path) => ({
    url: `${siteUrl}${path}`,
  }));
}
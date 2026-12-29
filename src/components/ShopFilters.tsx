"use client";

import { useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import type { Products } from "@/data/types";
import { applyFilters, type FilterOptions } from "@/lib/filters";
import { useDebouncedValue } from "@/lib/useDebouncedValue";

type ShopFiltersProps = {
  products: Products[];
};


export default function ShopFilters({ products }: ShopFiltersProps) {

    
  // 1. Filter states
  const [roast, setRoast] = useState("all");
  const [type, setType] = useState("all");
  const [sort, setSort] =
    useState<FilterOptions["sort"]>("featured");
  const [query, setQuery] = useState("");

  // 2. Debounced search value
  const debouncedQuery = useDebouncedValue(query, 300);

  // 3. Derived data (NOT stored in state)
  const visibleProducts = applyFilters(products, {
    roast,
    type,
    sort,
    query: debouncedQuery,
  });

  // 4. Reset all filters
  function clearFilters() {
    setRoast("all");
    setType("all");
    setSort("featured");
    setQuery("");
  }

  return (
    <div className="mx-auto max-w-7xl p-8">
      <h1>Shop Coffee</h1>

      {/* Search */}
      <input
        type="search"
        placeholder="Search coffees..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-5 w-full p-2.5"
      />

      {/* Roast buttons */}
      <section className="mb-5">
        <h3>Roast</h3>

        {["all", "light", "medium", "dark"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRoast(item)}
            className={`mr-2 px-4 py-2.5 ${
              roast === item ? "bg-[#333] text-white" : "bg-[#eee] text-[#333]"
            }`}
          >
            {item === "all"
              ? "All"
              : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </section>

      {/* Type buttons */}
      <section className="mb-5">
        <h3>Type</h3>

        {["all", "blend", "single origin"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            className={`mr-2 px-4 py-2.5 ${
              type === item ? "bg-[#333] text-white" : "bg-[#eee] text-[#333]"
            }`}
          >
            {item === "all"
              ? "All"
              : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </section>

      {/* Sort dropdown */}
      <section className="mb-5">
        <label htmlFor="sort">Sort by: </label>

        <select
          id="sort"
          value={sort}
          onChange={(e) =>
            setSort(e.target.value as FilterOptions["sort"])
          }
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name</option>
        </select>
      </section>

      {/* Result count */}
      <p>
        Showing {visibleProducts.length} of {products.length} coffees
      </p>

      {/* Products */}
      {visibleProducts.length > 0 ? (
        <ProductGrid products={visibleProducts} />
      ) : (
        // Empty state
        <div className="p-[30px] text-center">
          <h2>No coffees found!</h2>
          <p>Try changing your filters or search.</p>

          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
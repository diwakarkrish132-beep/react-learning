
"use client";

import { useEffect, useState } from "react";
import productsData from "@/data/products.json";
import {
  applyFilters,
  type Product,
  type FilterOptions,
} from "@/lib/filters";

// Custom debounce hook
function useDebouncedValue<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

const products = productsData as Products[];

export default function FiltersPage() {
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
    <main style={{ padding: "32px", maxWidth: "1000px", margin: "auto" }}>
      <h1>Coffee Filters Lab</h1>

      {/* Search */}
      <input
        type="search"
        placeholder="Search coffees..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "100%", marginBottom: "20px" }}
      />

      {/* Roast buttons */}
      <section style={{ marginBottom: "20px" }}>
        <h3>Roast</h3>

        {["all", "light", "medium", "dark"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRoast(item)}
            style={{
              padding: "10px 16px",
              marginRight: "8px",
              background: roast === item ? "#333" : "#eee",
              color: roast === item ? "#fff" : "#333",
              border: "none",
              cursor: "pointer",
            }}
          >
            {item === "all"
              ? "All"
              : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </section>

      {/* Type buttons */}
      <section style={{ marginBottom: "20px" }}>
        <h3>Type</h3>

        {["all", "blend", "single origin"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setType(item)}
            style={{
              padding: "10px 16px",
              marginRight: "8px",
              background: type === item ? "#333" : "#eee",
              color: type === item ? "#fff" : "#333",
              border: "none",
              cursor: "pointer",
            }}
          >
            {item === "all"
              ? "All"
              : item.charAt(0).toUpperCase() + item.slice(1)}
          </button>
        ))}
      </section>

      {/* Sort dropdown */}
      <section style={{ marginBottom: "20px" }}>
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
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
          }}
        >
          {visibleProducts.map((product) => (
            <article
              key={product.slug}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "16px",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                }}
              />

              <h3>{product.name}</h3>
              <p>Roast: {product.roast}</p>
              <p>Type: {product.type}</p>
              <p>Price: ${product.price}</p>
            </article>
          ))}
        </div>
      ) : (
        // Empty state
        <div style={{ textAlign: "center", padding: "30px" }}>
          <h2>No coffees found!</h2>
          <p>Try changing your filters or search.</p>

          <button type="button" onClick={clearFilters}>
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductGrid from "@/components/ProductGrid";
import type { Products } from "@/data/types";
import { applyFilters, type FilterOptions } from "@/lib/filters";
import { useDebouncedValue } from "@/lib/useDebouncedValue";

type ShopFiltersProps = {
  products: Products[];
};

export default function ShopFilters({ products }: ShopFiltersProps) {
  // 1. Filter values come from the URL
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const roast = searchParams.get("roast") ?? "all";
  const type = searchParams.get("type") ?? "all";
  const sortParam = searchParams.get("sort");
  const sort: FilterOptions["sort"] =
    sortParam === "price-low" ||
    sortParam === "price-high" ||
    sortParam === "name"
      ? sortParam
      : "featured";
  const urlQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(urlQuery);
  const savedQuery = useRef(urlQuery);

  function updateUrl(key: string, value: string) {
    const params = new URLSearchParams(window.location.search);

    if (value === "" || value === "all" || value === "featured") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    const text = params.toString();
    router.replace(text ? `${pathname}?${text}` : pathname, { scroll: false });
  }

  // 2. Debounced search value
  const debouncedQuery = useDebouncedValue(query, 300);

  // Save the search text in the URL after typing stops
  useEffect(() => {
    if (debouncedQuery !== query || debouncedQuery === savedQuery.current) return;

    savedQuery.current = debouncedQuery;
    updateUrl("q", debouncedQuery);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  // Update the search box if the URL changes another way (Back, Shop link)
  useEffect(() => {
    if (urlQuery === savedQuery.current) return;

    savedQuery.current = urlQuery;
    setQuery(urlQuery);
  }, [urlQuery]);

  // 3. Derived data (NOT stored in state)
  const visibleProducts = applyFilters(products, {
    roast,
    type,
    sort,
    query: debouncedQuery,
  });

  // 4. Reset all filters
  function clearFilters() {
    savedQuery.current = "";
    setQuery("");
    router.replace(pathname, { scroll: false });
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
            onClick={() => updateUrl("roast", item)}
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
            onClick={() => updateUrl("type", item)}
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
            updateUrl("sort", e.target.value)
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

// "use client";

// import { useState } from "react";
// import ProductGrid from "@/components/ProductGrid";
// import type { Products } from "@/data/types";
// import { applyFilters, type FilterOptions } from "@/lib/filters";
// import { useDebouncedValue } from "@/lib/useDebouncedValue";

// type ShopFiltersProps = {
//   products: Products[];
// };


// export default function ShopFilters({ products }: ShopFiltersProps) {

    
//   // 1. Filter states
//   const [roast, setRoast] = useState("all");
//   const [type, setType] = useState("all");
//   const [sort, setSort] =
//     useState<FilterOptions["sort"]>("featured");
//   const [query, setQuery] = useState("");

//   // 2. Debounced search value
//   const debouncedQuery = useDebouncedValue(query, 300);

//   // 3. Derived data (NOT stored in state)
//   const visibleProducts = applyFilters(products, {
//     roast,
//     type,
//     sort,
//     query: debouncedQuery,
//   });

//   // 4. Reset all filters
//   function clearFilters() {
//     setRoast("all");
//     setType("all");
//     setSort("featured");
//     setQuery("");
//   }

//   return (
//     <div className="mx-auto max-w-7xl p-8">
//       <h1>Shop Coffee</h1>

//       {/* Search */}
//       <input
//         type="search"
//         placeholder="Search coffees..."
//         value={query}
//         onChange={(e) => setQuery(e.target.value)}
//         className="mb-5 w-full p-2.5"
//       />

//       {/* Roast buttons */}
//       <section className="mb-5">
//         <h3>Roast</h3>

//         {["all", "light", "medium", "dark"].map((item) => (
//           <button
//             key={item}
//             type="button"
//             onClick={() => setRoast(item)}
//             className={`mr-2 px-4 py-2.5 ${
//               roast === item ? "bg-[#333] text-white" : "bg-[#eee] text-[#333]"
//             }`}
//           >
//             {item === "all"
//               ? "All"
//               : item.charAt(0).toUpperCase() + item.slice(1)}
//           </button>
//         ))}
//       </section>

//       {/* Type buttons */}
//       <section className="mb-5">
//         <h3>Type</h3>

//         {["all", "blend", "single origin"].map((item) => (
//           <button
//             key={item}
//             type="button"
//             onClick={() => setType(item)}
//             className={`mr-2 px-4 py-2.5 ${
//               type === item ? "bg-[#333] text-white" : "bg-[#eee] text-[#333]"
//             }`}
//           >
//             {item === "all"
//               ? "All"
//               : item.charAt(0).toUpperCase() + item.slice(1)}
//           </button>
//         ))}
//       </section>

//       {/* Sort dropdown */}
//       <section className="mb-5">
//         <label htmlFor="sort">Sort by: </label>

//         <select
//           id="sort"
//           value={sort}
//           onChange={(e) =>
//             setSort(e.target.value as FilterOptions["sort"])
//           }
//         >
//           <option value="featured">Featured</option>
//           <option value="price-low">Price: Low to High</option>
//           <option value="price-high">Price: High to Low</option>
//           <option value="name">Name</option>
//         </select>
//       </section>

//       {/* Result count */}
//       <p>
//         Showing {visibleProducts.length} of {products.length} coffees
//       </p>

//       {/* Products */}
//       {visibleProducts.length > 0 ? (
//         <ProductGrid products={visibleProducts} />
//       ) : (
//         // Empty state
//         <div className="p-[30px] text-center">
//           <h2>No coffees found!</h2>
//           <p>Try changing your filters or search.</p>

//           <button type="button" onClick={clearFilters}>
//             Clear filters
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }
import type { Products } from "@/data/types";

export type Product = Products;

export type FilterOptions = {
  roast: string;
  type: string;
  sort: "featured" | "price-low" | "price-high" | "name";
  query: string;
};

export function applyFilters(
  products: Product[],
  filters: FilterOptions
): Product[] {
  const searchText = filters.query.trim().toLowerCase();

  const result = products.filter((product) => {
    const matchesRoast =
      filters.roast === "all" ||
      product.roast === filters.roast;

    const matchesType =
      filters.type === "all" ||
      product.type === filters.type;

    const matchesSearch =
      product.name.toLowerCase().includes(searchText) ||
      product.notes.some((note) =>
        note.toLowerCase().includes(searchText)
      );

    return matchesRoast && matchesType && matchesSearch;
  });

  if (filters.sort === "price-low") {
    result.sort((a, b) => a.price - b.price);
  } else if (filters.sort === "price-high") {
    result.sort((a, b) => b.price - a.price);
  } else if (filters.sort === "name") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  }

  return result;
}


// export type Product = {
//   id: string;
//   name: string;
//   price: number;
//   roast: string;
//   type: string;
//   origin: string;
//   notes: string[];
//   description: string;
//   image: string;
//   inStock: boolean;
// };

// export type FilterOptions = {
//   roast: string;
//   type: string;
//   sort: "featured" | "price-low" | "price-high" | "name";
//   query: string;
// };

// export function applyFilters(
//   products: Product[],
//   filters: FilterOptions
// ): Product[] {
//   const searchText = filters.query.trim().toLowerCase();

//   const result = products.filter((product) => {
//     const matchesRoast =
//       filters.roast === "all" ||
//       product.roast === filters.roast;

//     const matchesType =
//       filters.type === "all" ||
//       product.type === filters.type;

//     const matchesSearch =
//       product.name.toLowerCase().includes(searchText) ||
//       product.notes.some((note) =>
//         note.toLowerCase().includes(searchText)
//       );

//     return matchesRoast && matchesType && matchesSearch;
//   });

//   if (filters.sort === "price-low") {
//     result.sort((a, b) => a.price - b.price);
//   } else if (filters.sort === "price-high") {
//     result.sort((a, b) => b.price - a.price);
//   } else if (filters.sort === "name") {
//     result.sort((a, b) => a.name.localeCompare(b.name));
//   }

//   return result;
// }

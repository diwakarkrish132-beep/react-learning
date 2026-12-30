import products from "@/data/products.json";
import ProductGrid from "@/components/ProductGrid";
import type { Products } from "@/data/types";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

export default function HomePage() {
  const featuredProducts = (products as Products[]).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-cream-100 px-6 py-20 md:px-16 lg:px-24">
        <div className="max-w-xl">
          <h1 className="mb-6 text-5xl font-semibold leading-tight text-coffee-950 md:text-6xl">
            Coffee worth waking up for.
          </h1>

          <p className="mb-8 max-w-lg text-lg leading-8 text-coffee-700">
            Thoughtfully sourced coffee, roasted with care, for the rituals
            that make your day.
          </p>

          <Link
            href="/shop"
            className="inline-block bg-coffee-950 px-8 py-4 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800"
          >
            Shop coffee
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <ProductGrid products={featuredProducts} />
      </section>

      {/* Newsletter */}
      <section className="bg-cream-100 px-6 py-16 text-center">
        <NewsletterForm />
      </section>
    </div>
  );
}

// import products from "@/data/products.json";
// import ProductGrid from "@/components/ProductGrid";
// import type { Products } from "@/data/types";
// import Link from "next/link";

// export default function HomePage() {
//   const featuredProducts = (products as Products[]).slice(0, 4);

//   return (
//     <div>
//       {/* Hero */}
//       <section className="bg-cream-100 px-6 py-20 md:px-16 lg:px-24">
//         <div className="max-w-xl">
//           <h1 className="mb-6 text-5xl font-semibold leading-tight text-coffee-950 md:text-6xl">
//             Coffee worth waking up for.
//           </h1>

//           <p className="mb-8 max-w-lg text-lg leading-8 text-coffee-700">
//             Thoughtfully sourced coffee, roasted with care, for the rituals
//             that make your day.
//           </p>

//           <Link
//             href="/shop"
//             className="inline-block bg-coffee-950 px-8 py-4 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800"
//           >
//             Shop coffee
//           </Link>
//         </div>
//       </section>

//       {/* Featured Products */}
//       <section className="px-6 py-24 md:px-16 lg:px-24">
//         <ProductGrid products={featuredProducts} />
//       </section>
//     </div>
//   );
// }

// // import products from "@/data/products.json";
// // import ProductGrid from "@/components/ProductGrid";
// // import type { Products } from "@/data/types";
// // import Link from "next/link";

// // export default function HomePage() {
// //   const featuredProducts = (products as Products[]).slice(0, 4);

// //   return (
// //     <div>
// //       {/* Hero */}
// //       <section className="bg-cream-100 px-6 py-20 md:px-16 lg:px-24">
// //         <div className="max-w-xl">
// //           <h1 className="mb-6 text-5xl font-semibold leading-tight text-coffee-950 md:text-6xl">
// //             Coffee worth waking up for.
// //           </h1>

// //           <p className="mb-8 max-w-lg text-lg leading-8 text-coffee-700">
// //             Thoughtfully sourced coffee, roasted with care, for the rituals
// //             that make your day.
// //           </p>

// //           <Link
// //             href="/shop"
// //             className="inline-block bg-coffee-950 px-8 py-4 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800"
// //           >
// //             Shop coffee
// //           </Link>
// //         </div>
// //       </section>

// //       {/* Featured Products */}
// //       <section className="px-6 py-24 md:px-16 lg:px-24">
// //         <ProductGrid products={featuredProducts} />
// //       </section>
// //     </div>
// //   );
// // }
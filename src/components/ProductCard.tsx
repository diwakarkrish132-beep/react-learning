import Image from "next/image";
import Link from "next/link";
import type { Products } from "@/data/types";
import AddToCartButton from "./AddToCartButton";
import Tag from "./Tag";
import Price from "./Price";

type ProductCardProps = {
  product: Products;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border border-cream-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-square overflow-hidden bg-cream-100">
        <Link href={`/shop/${product.slug}`} className="block h-full">
          <Image
            src={product.image}
            alt={`${product.name} coffee`}
            width={800}
            height={800}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition duration-500 hover:scale-105"
          />
        </Link>
      </div>

      <div className="p-6">
        <h2 className="mb-3 text-xl font-semibold text-coffee-950">
          <Link href={`/shop/${product.slug}`}>{product.name}</Link>
        </h2>

        <div className="mb-4 flex flex-wrap gap-2">
          <Tag label={product.roast} />
          <Tag label={product.type} />
        </div>

        <div className="mb-5">
          <Price amount={product.price} />
        </div>

        {product.inStock ? (
          <AddToCartButton slug={product.slug} />
        ) : (
          <button
            disabled
            className="w-full cursor-not-allowed bg-cream-200 px-5 py-3 text-sm font-semibold text-coffee-600"
          >
            Sold out
          </button>
        )}
      </div>
    </article>
  );
}

// import Link from "next/link";
// import type { Products } from "@/data/types";
// import AddToCartButton from "./AddToCartButton";
// import Tag from "./Tag";
// import Price from "./Price";

// type ProductCardProps = {
//   product: Products;
// };

// export default function ProductCard({ product }: ProductCardProps) {
//   return (
//     <article className="overflow-hidden rounded-lg border border-cream-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
//       <div className="aspect-square overflow-hidden bg-cream-100">
//         <Link href={`/shop/${product.slug}`} className="block h-full">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="h-full w-full object-cover transition duration-500 hover:scale-105"
//           />
//         </Link>
//       </div>

//       <div className="p-6">
//         <h2 className="mb-3 text-xl font-semibold text-coffee-950">
//           <Link href={`/shop/${product.slug}`}>{product.name}</Link>
//         </h2>

//         <div className="mb-4 flex flex-wrap gap-2">
//           <Tag label={product.roast} />
//           <Tag label={product.type} />
//         </div>

//         <div className="mb-5">
//           <Price amount={product.price} />
//         </div>

//         {product.inStock ? (
//           <AddToCartButton slug={product.slug} />
//         ) : (
//           <button
//             disabled
//             className="w-full cursor-not-allowed bg-cream-200 px-5 py-3 text-sm font-semibold text-coffee-600"
//           >
//             Sold out
//           </button>
//         )}
//       </div>
//     </article>
//   );
// }

// import Link from "next/link";
// import type { Products } from "@/data/types";
// import Tag from "./Tag";
// import Price from "./Price";

// type ProductCardProps = {
//   product: Products;
// };

// export default function ProductCard({ product }: ProductCardProps) {
//   return (
//     <article className="overflow-hidden rounded-lg border border-cream-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
//       <div className="aspect-square overflow-hidden bg-cream-100">
//         <Link href={`/shop/${product.slug}`} className="block h-full">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="h-full w-full object-cover transition duration-500 hover:scale-105"
//           />
//         </Link>
//       </div>

//       <div className="p-6">
//         <h2 className="mb-3 text-xl font-semibold text-coffee-950">
//           <Link href={`/shop/${product.slug}`}>{product.name}</Link>
//         </h2>

//         <div className="mb-4 flex flex-wrap gap-2">
//           <Tag label={product.roast} />
//           <Tag label={product.type} />
//         </div>

//         <div className="mb-5">
//           <Price amount={product.price} />
//         </div>

//         {product.inStock ? (
//           <button className="w-full bg-coffee-950 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800">
//             Add to cart
//           </button>
//         ) : (
//           <button
//             disabled
//             className="w-full cursor-not-allowed bg-cream-200 px-5 py-3 text-sm font-semibold text-coffee-600"
//           >
//             Sold out
//           </button>
//         )}
//       </div>
//     </article>
//   );
// }
// import Link from "next/link";
// import type { Products } from "@/data/types";
// import Tag from "./Tag";
// import Price from "./Price";

// type ProductCardProps = {
//   product: Products;
// };

// export default function ProductCard({ product }: ProductCardProps) {
//   return (
//     <article className="overflow-hidden rounded-lg border border-cream-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg">
//       <div className="aspect-square overflow-hidden bg-cream-100">
//         <Link href={`/shop/${product.slug}`} className="block h-full">
//           <img
//             src={product.image}
//             alt={product.name}
//             className="h-full w-full object-cover transition duration-500 hover:scale-105"
//           />
//         </Link>
//       </div>

//       <div className="p-6">
//         <h2 className="mb-3 text-xl font-semibold text-coffee-950">
//           <Link href={`/shop/${product.slug}`}>{product.name}</Link>
//         </h2>

//         <div className="mb-4 flex flex-wrap gap-2">
//           <Tag label={product.roast} />
//           <Tag label={product.type} />
//         </div>

//         <div className="mb-5">
//           <Price amount={product.price} />
//         </div>

//         {product.inStock ? (
//           <button className="w-full bg-coffee-950 px-5 py-3 text-sm font-semibold text-cream-50 transition hover:bg-coffee-800">
//             Add to cart
//           </button>
//         ) : (
//           <button
//             disabled
//             className="w-full cursor-not-allowed bg-cream-200 px-5 py-3 text-sm font-semibold text-coffee-600"
//           >
//             Sold out
//           </button>
//         )}
//       </div>
//     </article>
//   );
//}
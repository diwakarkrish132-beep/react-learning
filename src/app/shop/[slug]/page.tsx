import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartPanel from "@/components/AddToCartPanel";
import Price from "@/components/Price";
import Tag from "@/components/Tag";
import { getProduct, getProducts } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2">
      <Image
        src={product.image}
        alt={`${product.name} coffee, ${product.roast} roast`}
        width={800}
        height={800}
        sizes="(min-width: 768px) 50vw, 100vw"
        loading="eager"
        fetchPriority="high"
        className="aspect-square w-full rounded-lg bg-cream-100 object-cover"
      />

      <div>
        <h1 className="mb-4 text-4xl font-semibold text-coffee-950">
          {product.name}
        </h1>

        <div className="mb-6 flex flex-wrap gap-2">
          <Tag label={product.roast} />
          <Tag label={product.type} />
        </div>

        <p className="mb-3 text-coffee-700">Origin: {product.origin}</p>
        <p className="mb-6 text-coffee-700">
          Tasting notes: {product.notes.join(", ")}
        </p>
        <p className="mb-6 leading-8 text-coffee-700">{product.description}</p>

        <div className="mb-6">
          <Price amount={product.price} />
        </div>

        <AddToCartPanel
          key={product.slug}
          slug={product.slug}
          inStock={product.inStock}
        />
      </div>
    </div>
  );
}

// import { notFound } from "next/navigation";
// import AddToCartPanel from "@/components/AddToCartPanel";
// import Price from "@/components/Price";
// import Tag from "@/components/Tag";
// import { getProduct, getProducts } from "@/data/products";

// export const dynamicParams = false;

// export function generateStaticParams() {
//   return getProducts().map((product) => ({ slug: product.slug }));
// }

// export default async function ProductPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;
//   const product = getProduct(slug);

//   if (!product) {
//     notFound();
//   }

//   return (
//     <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="aspect-square w-full rounded-lg bg-cream-100 object-cover"
//       />

//       <div>
//         <h1 className="mb-4 text-4xl font-semibold text-coffee-950">
//           {product.name}
//         </h1>

//         <div className="mb-6 flex flex-wrap gap-2">
//           <Tag label={product.roast} />
//           <Tag label={product.type} />
//         </div>

//         <p className="mb-3 text-coffee-700">Origin: {product.origin}</p>
//         <p className="mb-6 text-coffee-700">
//           Tasting notes: {product.notes.join(", ")}
//         </p>
//         <p className="mb-6 leading-8 text-coffee-700">{product.description}</p>

//         <div className="mb-6">
//           <Price amount={product.price} />
//         </div>

//         <AddToCartPanel
//           key={product.slug}
//           slug={product.slug}
//           inStock={product.inStock}
//         />
//       </div>
//     </div>
//   );
// }

// import { notFound } from "next/navigation";
// import AddToCartPanel from "@/components/AddToCartPanel";
// import Price from "@/components/Price";
// import Tag from "@/components/Tag";
// import { getProduct, getProducts } from "@/data/products";

// export const dynamicParams = false;

// export function generateStaticParams() {
//   return getProducts().map((product) => ({ slug: product.slug }));
// }

// export default async function ProductPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   const { slug } = await params;
//   const product = getProduct(slug);

//   if (!product) {
//     notFound();
//   }

//   return (
//     <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="aspect-square w-full rounded-lg bg-cream-100 object-cover"
//       />

//       <div>
//         <h1 className="mb-4 text-4xl font-semibold text-coffee-950">
//           {product.name}
//         </h1>

//         <div className="mb-6 flex flex-wrap gap-2">
//           <Tag label={product.roast} />
//           <Tag label={product.type} />
//         </div>

//         <p className="mb-3 text-coffee-700">Origin: {product.origin}</p>
//         <p className="mb-6 text-coffee-700">
//           Tasting notes: {product.notes.join(", ")}
//         </p>
//         <p className="mb-6 leading-8 text-coffee-700">{product.description}</p>

//         <div className="mb-6">
//           <Price amount={product.price} />
//         </div>

//         <AddToCartPanel
//           key={product.slug}
//           name={product.name}
//           inStock={product.inStock}
//         />
//       </div>
//     </div>
//   );
// }
// import { Suspense } from "react";

// async function Slug({ params }: { params: Promise<{ slug: string }> }) {
//   const { slug } = await params;

//   return <p className="text-2xl text-coffee-950">{slug}</p>;
// }

// export default function ProductPage({
//   params,
// }: {
//   params: Promise<{ slug: string }>;
// }) {
//   return (
//     <div className="px-6 py-20 text-center">
//       <Suspense fallback={<p className="text-coffee-700">Loading...</p>}>
//         <Slug params={params} />
//       </Suspense>
//     </div>
//   );
// }

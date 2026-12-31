import Link from "next/link";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="px-6 py-24 text-center">
      <h1 className="mb-6 text-4xl font-semibold text-coffee-950">
        Page not found
      </h1>

      <Link href="/shop" className="text-coffee-700 underline">
        Go to the shop
      </Link>
    </div>
  );
}

// import Link from "next/link";
// export default function NotFound() {
//   return (
//     <div className="px-6 py-24 text-center">
//       <h1 className="mb-6 text-4xl font-semibold text-coffee-950">
//         Page not found
//       </h1>

//       <Link href="/shop" className="text-coffee-700 underline">
//         Go to the shop
//       </Link>
//     </div>
//   );
// }

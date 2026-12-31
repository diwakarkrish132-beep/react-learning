import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-coffee-950 px-6 py-12 text-cream-50">

      {/* Footer Header */}
      <div className="mx-auto mb-12 flex max-w-7xl items-center gap-3">
        <Image
          src="/images/blue-bottle-icon.png"
          alt="Blue Bottle Coffee logo"
          width={162}
          height={120}
          sizes="54px"
          className="h-10 w-auto"
        />
        <h3 className="text-xl font-semibold">
          Blue Bottle Coffee
        </h3>
      </div>

      {/* Footer Main Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Company */}
        <div className="flex flex-col gap-3">
          <h3 className="mb-2 text-sm font-bold tracking-widest">
            COMPANY
          </h3>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Locations</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Careers</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Accessibility</Link>
        </div>

        {/* Learn */}
        <div className="flex flex-col gap-3">
          <h3 className="mb-2 text-sm font-bold tracking-widest">
            LEARN
          </h3>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Brew Guides</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Our Brand</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Our Coffee</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Sustainability</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Virtual Classes</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Blue Bottle Studio</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Find Blue Bottle in Store</Link>
        </div>

        {/* More */}
        <div className="flex flex-col gap-3">
          <h3 className="mb-2 text-sm font-bold tracking-widest">
            MORE
          </h3>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Contact Us</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Help Center</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">FAQs</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Gift Cards</Link>
          <Link href="#" className="text-sm text-cream-200 hover:text-white">Gift Subscriptions</Link>
        </div>

        {/* Newsletter */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-bold tracking-widest">
            SUBSCRIBE AND STAY UPDATED
          </h3>

          <p className="text-sm leading-6 text-cream-200">
            Join our email newsletter for exclusive offers,
            Blue Bottle news, events, and first access to
            our most exciting releases.
          </p>

          <div className="flex border-b border-cream-200">
            <input
              type="email"
              placeholder="Enter your email address"
              aria-label="Email address"
              className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-cream-400"
            />

            <button
              type="button"
              aria-label="Submit email"
              className="px-3 text-xl hover:text-caramel"
            >
              →
            </button>
          </div>

          <Link
            href="#"
            className="text-xs tracking-widest text-cream-200 hover:text-white"
          >
            PRIVACY POLICY & TERMS
          </Link>

          {/* Social Links */}
          <div className="mt-3 flex items-center gap-5">
            <Link href="#" aria-label="Facebook" className="text-xl hover:text-caramel">f</Link>
            <Link href="#" aria-label="Twitter" className="text-xl hover:text-caramel">♥</Link>
            <Link href="#" aria-label="Instagram" className="text-xl hover:text-caramel">◎</Link>
            <Link href="#" aria-label="YouTube" className="text-xl hover:text-caramel">▶</Link>
          </div>
        </div>

      </div>

      {/* Footer Bottom */}
      <hr className="mx-auto my-10 max-w-7xl border-cream-700" />

      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-xs tracking-wider text-cream-200 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <Link href="#" className="hover:text-white">TERMS OF USE</Link>
        <Link href="#" className="hover:text-white">PRIVACY POLICY</Link>
        <Link href="#" className="hover:text-white">NOTICE AT COLLECTION</Link>
        <Link href="#" className="hover:text-white">YOUR PRIVACY CHOICES</Link>
        <span>©2026 Blue Bottle Coffee</span>
      </div>

    </footer>
  );
}

// import Link from "next/link";

// export default function Footer() {
//   return (
//     <footer className="bg-coffee-950 px-6 py-12 text-cream-50">

//       {/* Footer Header */}
//       <div className="mx-auto mb-12 flex max-w-7xl items-center gap-3">
//         <img
//           src="/images/blue-bottle-icon.png"
//           alt="Blue Bottle Coffee"
//           className="h-10 w-auto"
//         />
//         <h3 className="text-xl font-semibold">
//           Blue Bottle Coffee
//         </h3>
//       </div>

//       {/* Footer Main Content */}
//       <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

//         {/* Company */}
//         <div className="flex flex-col gap-3">
//           <h3 className="mb-2 text-sm font-bold tracking-widest">
//             COMPANY
//           </h3>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Locations</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Careers</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Accessibility</Link>
//         </div>

//         {/* Learn */}
//         <div className="flex flex-col gap-3">
//           <h3 className="mb-2 text-sm font-bold tracking-widest">
//             LEARN
//           </h3>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Brew Guides</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Our Brand</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Our Coffee</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Sustainability</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Virtual Classes</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Blue Bottle Studio</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Find Blue Bottle in Store</Link>
//         </div>

//         {/* More */}
//         <div className="flex flex-col gap-3">
//           <h3 className="mb-2 text-sm font-bold tracking-widest">
//             MORE
//           </h3>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Contact Us</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Help Center</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">FAQs</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Gift Cards</Link>
//           <Link href="#" className="text-sm text-cream-200 hover:text-white">Gift Subscriptions</Link>
//         </div>

//         {/* Newsletter */}
//         <div className="flex flex-col gap-4">
//           <h3 className="text-sm font-bold tracking-widest">
//             SUBSCRIBE AND STAY UPDATED
//           </h3>

//           <p className="text-sm leading-6 text-cream-200">
//             Join our email newsletter for exclusive offers,
//             Blue Bottle news, events, and first access to
//             our most exciting releases.
//           </p>

//           <div className="flex border-b border-cream-200">
//             <input
//               type="email"
//               placeholder="Enter your email address"
//               aria-label="Email address"
//               className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-cream-400"
//             />

//             <button
//               type="button"
//               aria-label="Submit email"
//               className="px-3 text-xl hover:text-caramel"
//             >
//               →
//             </button>
//           </div>

//           <Link
//             href="#"
//             className="text-xs tracking-widest text-cream-200 hover:text-white"
//           >
//             PRIVACY POLICY & TERMS
//           </Link>

//           {/* Social Links */}
//           <div className="mt-3 flex items-center gap-5">
//             <Link href="#" aria-label="Facebook" className="text-xl hover:text-caramel">f</Link>
//             <Link href="#" aria-label="Twitter" className="text-xl hover:text-caramel">♥</Link>
//             <Link href="#" aria-label="Instagram" className="text-xl hover:text-caramel">◎</Link>
//             <Link href="#" aria-label="YouTube" className="text-xl hover:text-caramel">▶</Link>
//           </div>
//         </div>

//       </div>

//       {/* Footer Bottom */}
//       <hr className="mx-auto my-10 max-w-7xl border-cream-700" />

//       <div className="mx-auto flex max-w-7xl flex-col gap-5 text-xs tracking-wider text-cream-200 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
//         <Link href="#" className="hover:text-white">TERMS OF USE</Link>
//         <Link href="#" className="hover:text-white">PRIVACY POLICY</Link>
//         <Link href="#" className="hover:text-white">NOTICE AT COLLECTION</Link>
//         <Link href="#" className="hover:text-white">YOUR PRIVACY CHOICES</Link>
//         <span>©2026 Blue Bottle Coffee</span>
//       </div>

//     </footer>
//   );
// }

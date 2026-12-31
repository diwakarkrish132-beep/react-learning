import Image from "next/image";
import Link from "next/link";
import CartBadge from "./CartBadge";
import NavLink from "./NavLink";

export default function Header() {
  return (
    <header className="w-full border-b border-cream-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Left Navigation */}
        <div className="flex items-center gap-8">
          <NavLink href="/shop">
            SHOP
          </NavLink>

          <NavLink href="/about">
            ABOUT
          </NavLink>
        </div>

        {/* Center Logo and Shop Name */}
        <Link
          href="/"
          aria-label="Blue Bottle Coffee Home"
          className="flex items-center gap-2"
        >
          <Image
            src="/images/blue-bottle-icon.png"
            alt="Blue Bottle Coffee logo"
            width={162}
            height={120}
            sizes="54px"
            loading="eager"
            className="h-10 w-auto object-contain"
          />

          <span className="hidden text-sm font-semibold tracking-wider text-coffee-950 sm:block">
            BLUE BOTTLE COFFEE
          </span>
        </Link>

        {/* Right Navigation */}
        <div className="flex items-center gap-5">
          <Link
            href="/shop"
            aria-label="Shop coffee"
            className="text-coffee-950 hover:text-caramel"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-6 w-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </Link>

          <CartBadge />
        </div>

      </nav>
    </header>
  );
}

// import Link from "next/link";
// import CartBadge from "./CartBadge";
// import NavLink from "./NavLink";

// export default function Header() {
//   return (
//     <header className="w-full border-b border-cream-200 bg-white">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

//         {/* Left Navigation */}
//         <div className="flex items-center gap-8">
//           <NavLink href="/shop">
//             SHOP
//           </NavLink>

//           <NavLink href="/about">
//             ABOUT
//           </NavLink>
//         </div>

//         {/* Center Logo and Shop Name */}
//         <Link
//           href="/"
//           aria-label="Blue Bottle Coffee Home"
//           className="flex items-center gap-2"
//         >
//           <img
//             src="/images/blue-bottle-icon.png"
//             alt="Blue Bottle Coffee"
//             className="h-10 w-auto object-contain"
//           />

//           <span className="hidden text-sm font-semibold tracking-wider text-coffee-950 sm:block">
//             BLUE BOTTLE COFFEE
//           </span>
//         </Link>

//         {/* Right Navigation */}
//         <div className="flex items-center gap-5">
//           <Link
//             href="/shop"
//             aria-label="Shop coffee"
//             className="text-coffee-950 hover:text-caramel"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//               className="h-6 w-6"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
//               />
//             </svg>
//           </Link>

//           <CartBadge />
//         </div>

//       </nav>
//     </header>
//   );
// }

// import Link from "next/link";
// import NavLink from "./NavLink";

// export default function Header() {
//   return (
//     <header className="w-full border-b border-cream-200 bg-white">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

//         {/* Left Navigation */}
//         <div className="flex items-center gap-8">
//           <NavLink href="/shop">
//             SHOP
//           </NavLink>

//           <NavLink href="/about">
//             ABOUT
//           </NavLink>
//         </div>

//         {/* Center Logo and Shop Name */}
//         <Link
//           href="/"
//           aria-label="Blue Bottle Coffee Home"
//           className="flex items-center gap-2"
//         >
//           <img
//             src="/images/blue-bottle-icon.png"
//             alt="Blue Bottle Coffee"
//             className="h-10 w-auto object-contain"
//           />

//           <span className="hidden text-sm font-semibold tracking-wider text-coffee-950 sm:block">
//             BLUE BOTTLE COFFEE
//           </span>
//         </Link>

//         {/* Right Navigation */}
//         <div className="flex items-center gap-5">
//           <Link
//             href="/shop"
//             aria-label="Shop coffee"
//             className="text-coffee-950 hover:text-caramel"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//               className="h-6 w-6"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
//               />
//             </svg>
//           </Link>

//           <Link
//             href="/shop"
//             className="text-sm font-medium text-coffee-950 hover:text-caramel"
//           >
//             Cart (0)
//           </Link>
//         </div>

//       </nav>
//     </header>
//   );
// }


// import Link from "next/link";

// export default function Header() {
//   return (
//     <header className="w-full border-b border-cream-200 bg-white">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

//         {/* Left Navigation */}
//         <div className="flex items-center gap-8">
//           <Link
//             href="/shop"
//             className="text-sm font-medium tracking-widest text-coffee-950 hover:text-caramel"
//           >
//             SHOP
//           </Link>

//           <Link
//             href="/about"
//             className="text-sm font-medium tracking-widest text-coffee-950 hover:text-caramel"
//           >
//             ABOUT
//           </Link>
//         </div>

//         {/* Center Logo and Shop Name */}
//         <Link
//           href="/"
//           aria-label="Blue Bottle Coffee Home"
//           className="flex items-center gap-2"
//         >
//           <img
//             src="/images/blue-bottle-icon.png"
//             alt="Blue Bottle Coffee"
//             className="h-10 w-auto object-contain"
//           />

//           <span className="hidden text-sm font-semibold tracking-wider text-coffee-950 sm:block">
//             BLUE BOTTLE COFFEE
//           </span>
//         </Link>

//         {/* Right Navigation */}
//         <div className="flex items-center gap-5">
//           <Link
//             href="/shop"
//             aria-label="Shop coffee"
//             className="text-coffee-950 hover:text-caramel"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               fill="none"
//               viewBox="0 0 24 24"
//               strokeWidth={1.5}
//               stroke="currentColor"
//               className="h-6 w-6"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
//               />
//             </svg>
//           </Link>

//           <Link
//             href="/shop"
//             className="text-sm font-medium text-coffee-950 hover:text-caramel"
//           >
//             Cart (0)
//           </Link>
//         </div>

//       </nav>
//     </header>
//   );
// }
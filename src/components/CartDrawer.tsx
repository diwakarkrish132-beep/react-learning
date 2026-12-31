"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import CartLines from "./CartLines";
import CartSummary from "./CartSummary";

type CartDrawerProps = {
  onClose: () => void;
};

export default function CartDrawer({ onClose }: CartDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    // Remember the Cart button so focus can go back to it
    const opener = document.activeElement as HTMLElement | null;
    const oldOverflow = document.documentElement.style.overflow;

    dialog?.showModal();
    // Stop the page behind the drawer from scrolling
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = oldOverflow;
      dialog?.close();
      opener?.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Cart"
      // Esc key
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (!dialogRef.current?.open) onClose();
      }}
      // A click on the backdrop has the dialog itself as its target
      onClick={(e) => {
        const target = e.target as Element;
        if (target === dialogRef.current || target.closest("a")) onClose();
      }}
      className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-[90%] max-w-md bg-white p-0 text-coffee-950 backdrop:bg-black/40"
    >
      <div className="flex min-h-full flex-col gap-6 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Your cart</h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart"
            className="cursor-pointer px-2 text-2xl"
          >
            ×
          </button>
        </div>

        <CartLines />
        <CartSummary />

        <Link href="/cart" className="text-center text-coffee-700 underline">
          View cart
        </Link>
      </div>
    </dialog>
  );
}

// "use client";

// import { useEffect, useRef } from "react";
// import Link from "next/link";
// import CartLines from "./CartLines";
// import CartSummary from "./CartSummary";

// type CartDrawerProps = {
//   onClose: () => void;
// };

// export default function CartDrawer({ onClose }: CartDrawerProps) {
//   const dialogRef = useRef<HTMLDialogElement>(null);

//   useEffect(() => {
//     const dialog = dialogRef.current;
//     const oldOverflow = document.documentElement.style.overflow;

//     dialog?.showModal();
//     // Stop the page behind the drawer from scrolling
//     document.documentElement.style.overflow = "hidden";

//     return () => {
//       document.documentElement.style.overflow = oldOverflow;
//       dialog?.close();
//     };
//   }, []);

//   return (
//     <dialog
//       ref={dialogRef}
//       aria-label="Cart"
//       // Esc key
//       onCancel={(e) => {
//         e.preventDefault();
//         onClose();
//       }}
//       onClose={() => {
//         if (!dialogRef.current?.open) onClose();
//       }}
//       // A click on the backdrop has the dialog itself as its target
//       onClick={(e) => {
//         const target = e.target as Element;
//         if (target === dialogRef.current || target.closest("a")) onClose();
//       }}
//       className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-[90%] max-w-md bg-white p-0 text-coffee-950 backdrop:bg-black/40"
//     >
//       <div className="flex min-h-full flex-col gap-6 p-6">
//         <div className="flex items-center justify-between">
//           <h2 className="text-2xl font-semibold">Your cart</h2>

//           <button
//             type="button"
//             onClick={onClose}
//             aria-label="Close cart"
//             className="cursor-pointer px-2 text-2xl"
//           >
//             ×
//           </button>
//         </div>

//         <CartLines />
//         <CartSummary />

//         <Link href="/cart" className="text-center text-coffee-700 underline">
//           View cart
//         </Link>
//       </div>
//     </dialog>
//   );
// }
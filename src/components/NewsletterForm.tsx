"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  if (isSubscribed) {
    return <p role="status">Thank you for subscribing!</p>;
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        if (email.trim() === "") {
          setError("Please enter your email address.");
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
          setError("Please enter a valid email address.");
        } else {
          setIsSubscribed(true);
        }
      }}
      noValidate
      className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"
    >
      <input
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          setError("");
        }}
        placeholder="Enter your email address"
        aria-label="Email address"
        className="w-full border border-cream-200 bg-white px-4 py-3 sm:max-w-sm"
      />

      <button
        type="submit"
        className="cursor-pointer bg-coffee-950 px-8 py-3 text-sm font-semibold text-cream-50 hover:bg-coffee-800"
      >
        Subscribe
      </button>

      {error && (
        <p role="alert" className="w-full text-red-700">
          {error}
        </p>
      )}
    </form>
  );
}

// "use client";

// import { useState } from "react";

// export default function NewsletterForm() {
//   const [email, setEmail] = useState("");
//   const [isSubscribed, setIsSubscribed] = useState(false);

//   if (isSubscribed) {
//     return <p role="status">Thank you for subscribing!</p>;
//   }

//   return (
//     <form
//       onSubmit={(e) => {
//         e.preventDefault();
//         setIsSubscribed(true);
//       }}
//       className="flex flex-col justify-center gap-3 sm:flex-row"
//     >
//       <input
//         type="email"
//         required
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Enter your email address"
//         aria-label="Email address"
//         className="w-full border border-cream-200 bg-white px-4 py-3 sm:max-w-sm"
//       />

//       <button
//         type="submit"
//         className="cursor-pointer bg-coffee-950 px-8 py-3 text-sm font-semibold text-cream-50 hover:bg-coffee-800"
//       >
//         Subscribe
//       </button>
//     </form>
//   );
// }
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn how Blue Bottle Coffee sources and roasts its coffee.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="mb-8 text-4xl font-semibold text-coffee-950">About us</h1>

      <p className="mb-5 leading-8 text-coffee-700">
        Blue Bottle Coffee is all about making a good cup part of your day.
      </p>

      <p className="mb-5 leading-8 text-coffee-700">
        We work with farmers and producers to source our coffee carefully.
      </p>

      <p className="leading-8 text-coffee-700">
        Every coffee is roasted to bring out its own character.
      </p>
    </div>
  );
}

// export default function AboutPage() {
//   return (
//     <div className="mx-auto max-w-2xl px-6 py-20">
//       <h1 className="mb-8 text-4xl font-semibold text-coffee-950">About us</h1>

//       <p className="mb-5 leading-8 text-coffee-700">
//         Blue Bottle Coffee is all about making a good cup part of your day.
//       </p>

//       <p className="mb-5 leading-8 text-coffee-700">
//         We work with farmers and producers to source our coffee carefully.
//       </p>

//       <p className="leading-8 text-coffee-700">
//         Every coffee is roasted to bring out its own character.
//       </p>
//     </div>
//   );
// }

// export default function AboutPage() {
//   return (
//     <div className="mx-auto max-w-2xl px-6 py-20">
//       <h1 className="mb-8 text-4xl font-semibold text-coffee-950">About us</h1>

//       <p className="mb-5 leading-8 text-coffee-700">
//         Blue Bottle Coffee is all about making a good cup part of your day.
//       </p>

//       <p className="mb-5 leading-8 text-coffee-700">
//         We work with farmers and producers to source our coffee carefully.
//       </p>

//       <p className="leading-8 text-coffee-700">
//         Every coffee is roasted to bring out its own character.
//       </p>
//     </div>
//   );
// }

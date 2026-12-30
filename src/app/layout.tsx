import type { Metadata } from "next";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartHydration from "@/components/CartHydration";

export const metadata: Metadata = {
  title: "Blue Bottle Coffee",
  description: "Discover and shop specialty coffee from Blue Bottle Coffee.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col">
        <CartHydration />
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

// import type { Metadata } from "next";
// import "./globals.css";

// import Header from "@/components/Header";
// import Footer from "@/components/Footer";

// export const metadata: Metadata = {
//   title: "Blue Bottle Coffee",
//   description: "Discover and shop specialty coffee from Blue Bottle Coffee.",
// };

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en">
//       <body className="flex min-h-screen flex-col">
//         <Header />

//         <main className="flex-1">
//           {children}
//         </main>

//         <Footer />
//       </body>
//     </html>
//   );
//}


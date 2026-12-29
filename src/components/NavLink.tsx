"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className={`text-sm font-medium tracking-widest hover:text-caramel ${
        isActive ? "text-caramel" : "text-coffee-950"
      }`}
    >
      {children}
    </Link>
  );
}
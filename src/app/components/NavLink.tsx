"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import clsx from "clsx"
import type { NavLinkProps } from "@/app/types/index"


export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname()

  const isActive = pathname === href

  return (
    <li>
      <Link
        href={href}
        className={clsx(
          "transition-colors duration-200 hover:text-print-gray",
          isActive && "underline text-orange-accent"
        )}
      >
        {children}
      </Link>
    </li>
  )
}
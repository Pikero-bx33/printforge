import type { ReactNode } from "react"

import type { ComponentPropsWithoutRef } from "react"

export type PillProps = ComponentPropsWithoutRef<"span">

export type NavLinkProps = {
  href: string
  children: ReactNode
  exact?: boolean
}
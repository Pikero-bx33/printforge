import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faFigma } from "@fortawesome/free-brands-svg-icons"
import NavLink from "@/app/components/NavLink"
import Link from "next/link"

export default function Header() {

  return (
    <header className="flex h-20 justify-between items-center px-4 md:px-8 lg:px-12">
      <Link href="/" className="flex items-center gap-3 md:gap-4 " >
        <FontAwesomeIcon icon={faFigma} className="w-7 md:w-7.5" />
        <span className="text-xl font-bold md:text-3xl">PrintForge</span>
      </Link>

      <nav aria-label="Navigation principale">
        <ul className="flex gap-3 text-sm font-semibold text-print-gray md:gap-6 md:text-base">
          <NavLink href="/3d-models">
            3D MODELS
          </NavLink>

          <NavLink href="/about">
            ABOUT
          </NavLink>

          {/* <NavLink href="/posts">
            POSTS
          </NavLink> */}
        </ul>
      </nav>

    </header>
  )
}
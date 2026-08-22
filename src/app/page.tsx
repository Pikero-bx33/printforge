import Image from "next/image"
import Link from "next/link"
import heroImage from "@/assets/images/hero-img.jpg"

export default function Home() {
  return (
    <>
      <section className="
            mx-auto
            flex
            max-w-7xl
            flex-col
            items-center
            gap-12
            px-6
            py-12
            lg:flex-row
            lg:justify-between
            lg:gap-16
            lg:px-12
            lg:py-20
            xl:px-16">
        <div className="w-full max-w-150">
          <p className="my-4 text-base uppercase text-print-dark md:text-xl lg:text-2xl">Your go-to platform for 3D printing files</p>
          <h1 className="text-4xl font-bold leading-tight text-print-dark md:text-5xl lg:text-hero lg:leading-16">
            Discover what’s possible with 3D printing
          </h1>
          <p className="my-8 text-base text-print-dark md:my-10 md:text-lg lg:my-12">Join our community of creators and explore a vast library of user-submitted models.</p>
          <Link
            href="/3d-models"
            className="
                inline-block
                rounded-2xl
                border-4
                border-print-dark
                px-6
                py-3
                text-base
                font-normal
                uppercase
                text-print-dark
                transition-all
                duration-300
                ease-in-out
                hover:scale-105
                hover:bg-print-dark
                hover:text-white
                hover:shadow-lg
                md:px-8
                md:py-4
                md:text-lg
              "
          >
            Browse models
          </Link>
        </div>
        <div className="w-full max-w-125 lg:max-w-150">
          <Image
            src={heroImage}
            alt="Modèle de robot imprimé en 3D"
            className="h-auto w-full rounded-full"
            priority
          />
        </div>
      </section>
    </>
  )
}


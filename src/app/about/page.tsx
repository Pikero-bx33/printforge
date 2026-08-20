import Image from "next/image"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import aboutImg from "@/assets/images/about-img.jpg"
import {
  faGear,
  faGlobe,
  faMeteor,
} from "@fortawesome/free-solid-svg-icons";

export default function AboutPage() {
  return (
    <>
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-12 lg:py-20 xl:px-16">
        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="mx-auto w-full max-w-lg lg:max-w-none">
            <Image
              src={aboutImg}
              alt="Modèle de tête de robot imprimé en 3D"
              className="h-auto w-full rounded-3xl object-cover"
              priority
            />
          </div>

          <div>
            <p className="mb-4 text-lg font-semibold uppercase tracking-wide text-print-gray">
              About PrintForge
            </p>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-print-dark md:text-5xl">
              Empowering makers worldwide
            </h1>

            <div className="space-y-5 text-base leading-relaxed text-print-dark md:text-lg">
              <p>
                Founded in 2023, PrintForge has quickly become the go-to
                platform for 3D printing enthusiasts, makers, and professional
                designers to share and discover amazing STL files for 3D
                printing.
              </p>

              <p>
                Our mission is to foster a vibrant community where creativity
                meets technology, enabling anyone to bring their ideas to life
                through 3D printing.
              </p>
            </div>
          </div>
        </section>

        <hr className="my-16 border-print-gray/30 lg:my-24" />

        <section aria-labelledby="features-title">
          <h2 id="features-title" className="sr-only">
            PrintForge key features
          </h2>

          <div className="grid gap-10 md:grid-cols-3">
            <article>
              <div className="mb-4 flex items-center gap-4">
                <FontAwesomeIcon
                  icon={faGear}
                  className="w-7 text-print-dark"
                />

                <h3 className="text-2xl font-semibold text-print-dark">
                  100K+ Models
                </h3>
              </div>

              <p className="leading-relaxed text-print-gray">
                Access our vast library of community-created 3D models, from
                practical tools to artistic creations.
              </p>
            </article>

            <article>
              <div className="mb-4 flex items-center gap-4">
                <FontAwesomeIcon
                  icon={faGlobe}
                  className="w-7 text-print-dark"
                />

                <h3 className="text-2xl font-semibold text-print-dark">
                  Active Community
                </h3>
              </div>

              <p className="leading-relaxed text-print-gray">
                Join thousands of makers who share tips, provide feedback, and
                collaborate on projects.
              </p>
            </article>

            <article>
              <div className="mb-4 flex items-center gap-4">
                <FontAwesomeIcon
                  icon={faMeteor}
                  className="w-7 text-print-dark"
                />

                <h3 className="text-2xl font-semibold text-print-dark">
                  Free to Use
                </h3>
              </div>

              <p className="leading-relaxed text-print-gray">
                Most models are free to download, with optional premium
                features for power users.
              </p>
            </article>
          </div>
        </section>

        <hr className="my-16 border-print-gray/30 lg:my-24" />

        <section className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-3xl font-bold text-print-dark md:text-4xl">
            Our vision
          </h2>

          <div className="space-y-6 text-base leading-relaxed text-print-dark md:text-lg">
            <p>
              At PrintForge, we believe that 3D printing is revolutionizing the
              way we create, prototype, and manufacture. Our platform serves as
              a bridge between designers and makers, enabling the sharing of
              knowledge and creativity that pushes the boundaries of what&apos;s
              possible with 3D printing.
            </p>

            <p>
              Whether you&apos;re a hobbyist looking for your next weekend
              project, an educator seeking teaching materials, or a
              professional designer wanting to share your creations,
              PrintForge provides the tools and community to support your
              journey in 3D printing.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
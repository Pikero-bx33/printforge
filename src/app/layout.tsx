import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";
import { ReactNode } from "react" // ReactNode représente tout ce que React sait afficher.
import Header from "@/app/components/Header"

export const metadata: Metadata = {
  title: "PrintForge",
  description: "Discover and share 3D-printable models."
}


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

type RootLayoutProps = {
  children: ReactNode
}


export default function RootLayout({ children }: RootLayoutProps) {

  return (
    <html lang="en">
      <body className={poppins.className}>
        <Header />
        {children}
      </body>
    </html>
  )
}
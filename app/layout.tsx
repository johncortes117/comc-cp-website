import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "COMC & CP",
  description:
    "Join our community of passionate students exploring the frontiers of mathematical optimization and programming Únete a nuestra comunidad de estudiantes apasionados por explorar las fronteras de de optimización Matemática y la Pogramación",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  )
}


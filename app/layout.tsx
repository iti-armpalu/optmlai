import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

import Footer from "@/components/footer/footer"
import Navbar from "@/components/navbar/nav-bar"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "optml.ai - Content Optimization with Smart Heatmapping",
  description:
    "Optimize your content with AI-powered heatmapping and analytics. Seamlessly integrate with your favorite content creation tools.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
       <body className={inter.className} >
       <Navbar />
        {children}
        {/* <Toaster position="top-right" /> */}
        <Footer />
      </body>
    </html>
  );
}

import type React from "react"
import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import "./globals.css"

import Footer from "@/components/footer/footer"
import Navbar from "@/components/navbar/nav-bar"

// Optml design system: Inter (with display optical sizes) + Geist Mono for the data voice.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], axes: ["opsz"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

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
    <html lang="en" className={`${inter.variable} ${geistMono.variable}`}>
       <body className="font-sans antialiased">
       <Navbar />
        {children}
        {/* <Toaster position="top-right" /> */}
        <Footer />
      </body>
    </html>
  );
}

"use client"

import { useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { OptmlLogo } from "@/components/brand/optml-mark"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Product", href: "/product" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
]

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/")

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-border bg-surface-overlay backdrop-blur-overlay">
      <div className="mx-auto flex h-16 w-full max-w-wide items-center justify-between gap-6 px-6 md:px-16">
        <Link href="/" className="flex items-center gap-2.5 text-foreground no-underline" aria-label="optml.ai home">
          <OptmlLogo size={28} />
          <span className="text-xl font-bold tracking-[-0.03em]">
            optml<span className="text-zinc-400">.ai</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn("text-sm transition-colors", isActive(item.href) ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/schedule-demo" className="text-sm font-medium text-foreground hover:text-muted-foreground">
            Book a demo
          </Link>
          <Link
            href="/#waitlist"
            className="inline-flex min-h-10 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Join the waitlist
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <Link href="/#waitlist" className="inline-flex min-h-10 items-center rounded-md bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            Join the waitlist
          </Link>
          <button
            type="button"
            className="min-h-10 rounded-md px-3 text-sm font-medium text-foreground hover:bg-muted"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
            className="border-t border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {[...navItems, { label: "Book a demo", href: "/schedule-demo" }].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn("py-2.5 text-base", isActive(item.href) ? "font-medium text-foreground" : "text-muted-foreground")}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar

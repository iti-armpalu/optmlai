import Link from "next/link"
import { OptmlLogo } from "@/components/brand/optml-mark"
import Year from "./year"

const links = [
  { label: "Product", href: "/product" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Pricing", href: "/pricing" },
  { label: "Book a demo", href: "/schedule-demo" },
]

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-800 bg-zinc-900">
      <div className="mx-auto flex w-full max-w-wide flex-wrap items-center justify-between gap-6 px-6 py-10 md:px-16">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline" aria-label="optml.ai home">
          <OptmlLogo size={24} inverted />
          <span className="text-base font-bold tracking-[-0.03em]">
            optml<span className="text-zinc-500">.ai</span>
          </span>
        </Link>
        <nav className="flex flex-wrap gap-6 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-zinc-400 hover:text-white">
              {l.label}
            </Link>
          ))}
        </nav>
        <p className="m-0 text-body-sm text-zinc-400">
          © <Year /> optml.ai. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

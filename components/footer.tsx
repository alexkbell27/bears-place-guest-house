"use client"

import { Mail, Phone } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Footer() {
  const pathname = usePathname()
  const isGerman = pathname === "/de" || pathname?.startsWith("/de/")
  const langLink = isGerman
    ? { href: "/", label: "English" }
    : { href: "/de", label: "Deutsch" }

  return (
    <footer id="contact" className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-lg font-semibold">
              {"Bears' Place Guest House"}
            </p>
            <p className="mt-1 text-sm text-primary-foreground/80">
              Kailua-Kona, Hawaii
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <a
              href="mailto:bearsplacekona@yahoo.com"
              className="flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
            >
              <Mail className="h-4 w-4" />
              bearsplacekona@yahoo.com
            </a>
            <a
              href="tel:+18089901383"
              className="flex items-center gap-2 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
            >
              <Phone className="h-4 w-4" />
              (808) 990-1383
            </a>
            <Link
              href={langLink.href}
              className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
            >
              {langLink.label}
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/20 pt-6 text-center text-xs leading-relaxed text-primary-foreground/60">
          <p>Registered Vacation Rental:</p>
          <p>STVR # 19-361554, NUC-00869 TA-206-032-4864-01</p>
          <p className="mt-3">
            {"© 2026 Bears' Place Guest House. All rights reserved."}
          </p>
        </div>
      </div>
    </footer>
  )
}

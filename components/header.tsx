"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { BookButton } from "@/components/book-button"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/guest-reviews", label: "Guest Reviews" },
  { href: "/location", label: "Location" },
]

const BOOKING_URL = "https://via.eviivo.com/BearsPlaceGuestHouse96740"

export function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isGerman = pathname === "/de" || pathname?.startsWith("/de/")
  const langLink = isGerman
    ? { href: "/", label: "English" }
    : { href: "/de", label: "Deutsch" }

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-balance font-serif text-lg font-semibold leading-tight text-primary sm:text-xl md:text-2xl">
          {"Bears' Place Guest House"}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-1 text-[15px] font-semibold transition-colors hover:text-primary after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform ${
                pathname === link.href
                  ? "text-primary after:scale-x-100"
                  : "text-muted-foreground after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={langLink.href}
            className="py-1 text-[15px] font-semibold text-muted-foreground transition-colors hover:text-primary"
          >
            {langLink.label}
          </Link>
          <BookButton
            href={BOOKING_URL}
            location="header-desktop"
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:-translate-y-px hover:bg-primary/90 hover:shadow-md"
          >
            Check Availability
          </BookButton>
        </nav>

        {/* Mobile: always-visible Book button + hamburger */}
        <div className="flex shrink-0 items-center gap-2.5 md:hidden">
          <BookButton
            href={BOOKING_URL}
            location="header-mobile-bar"
            className="whitespace-nowrap rounded-full bg-primary px-3.5 py-1.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {isGerman ? "Buchen" : "Book"}
          </BookButton>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-6 w-6 text-foreground" />
            ) : (
              <Menu className="h-6 w-6 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-border bg-card px-4 pb-4 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-3 pt-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent ${
                  pathname === link.href
                    ? "bg-accent text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={langLink.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent"
            >
              {langLink.label}
            </Link>
            <BookButton
              href={BOOKING_URL}
              location="header-mobile"
              onClick={() => setMobileOpen(false)}
              className="rounded-full bg-primary px-5 py-2 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Check Availability
            </BookButton>
          </div>
        </nav>
      )}
    </header>
  )
}

"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { X } from "lucide-react"
import posthog from "posthog-js"

const BOOKING_URL = "https://via.eviivo.com/BearsPlaceGuestHouse96740"


function buildUrl(checkIn: string, checkOut: string, guests: string) {
  const params = new URLSearchParams()
  if (checkIn) { params.set("arrival", checkIn); params.set("startdate", checkIn) }
  if (checkOut) { params.set("departure", checkOut); params.set("enddate", checkOut) }
  params.set("guests", guests)
  params.set("adults1", guests)
  params.set("children1", "0")
  return `${BOOKING_URL}?${params.toString()}`
}

const inputClass =
  "rounded-md border border-border bg-card px-2.5 py-1.5 text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"

const mobileInputClass =
  "rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring"

const guestOptions = Array.from({ length: 8 }, (_, i) => i + 1)

const labels = {
  en: {
    open: "Book Direct and Save",
    title: "Check Availability",
    submit: "Check Availability",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    guest: (n: number) => `${n} ${n === 1 ? "guest" : "guests"}`,
    close: "Close booking form",
  },
  de: {
    open: "Direkt buchen und sparen",
    title: "Verfügbarkeit prüfen",
    submit: "Verfügbarkeit prüfen",
    checkIn: "Anreise",
    checkOut: "Abreise",
    guests: "Gäste",
    guest: (n: number) => `${n} ${n === 1 ? "Gast" : "Gäste"}`,
    close: "Buchungsformular schließen",
  },
}

/** Shared date/guest state and submit handler for both booking bars. */
function useBookingForm(location: string) {
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")
  const [today, setToday] = useState("")

  useEffect(() => setToday(new Date().toISOString().split("T")[0]), [])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    posthog.capture("booking_bar_submitted", {
      check_in: checkIn || null,
      check_out: checkOut || null,
      guests: Number(guests),
      location,
    })
    window.open(buildUrl(checkIn, checkOut, guests), "_blank", "noopener,noreferrer")
  }

  return { checkIn, setCheckIn, checkOut, setCheckOut, guests, setGuests, today, handleSubmit }
}

interface BookingBarProps {
  buttonLabel?: string
  location?: string
}

/** Inline date/guest bar for desktop. On mobile, MobileBookingBar (in the root layout) is used instead. */
export function BookingBar({ buttonLabel = "Check Availability", location = "booking-bar" }: BookingBarProps) {
  const { checkIn, setCheckIn, checkOut, setCheckOut, guests, setGuests, today, handleSubmit } =
    useBookingForm(location)

  return (
    <div className="hidden border-y border-border bg-card md:block">
      <form
        onSubmit={handleSubmit}
        className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-4"
      >
        <label className="flex items-center gap-2">
          <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">
            Check-in
          </span>
          <input
            type="date"
            value={checkIn}
            min={today}
            onChange={(e) => setCheckIn(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="flex items-center gap-2">
          <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">
            Check-out
          </span>
          <input
            type="date"
            value={checkOut}
            min={checkIn || today}
            onChange={(e) => setCheckOut(e.target.value)}
            className={inputClass}
          />
        </label>

        <label className="flex items-center gap-2">
          <span className="whitespace-nowrap text-xs font-medium text-muted-foreground">
            Guests
          </span>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className={inputClass}
          >
            {guestOptions.map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="ml-auto rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {buttonLabel}
        </button>
      </form>
    </div>
  )
}

/**
 * Sticky booking bar fixed to the bottom of the screen on mobile, shown on every page.
 * Collapsed it is a single button; tapping it expands a date/guest form.
 * The root layout adds a matching spacer below the footer so it never hides content.
 */
export function MobileBookingBar() {
  const pathname = usePathname()
  const t = pathname === "/de" || pathname?.startsWith("/de/") ? labels.de : labels.en
  const [open, setOpen] = useState(false)
  const { checkIn, setCheckIn, checkOut, setCheckOut, guests, setGuests, today, handleSubmit } =
    useBookingForm("mobile-sticky")

  // Collapse the form when the visitor navigates to another page.
  useEffect(() => setOpen(false), [pathname])

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      {open ? (
        <div className="border-t border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="text-sm font-semibold text-foreground">{t.title}</span>
            <button onClick={() => setOpen(false)} aria-label={t.close}>
              <X className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 px-4 pt-4" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">{t.checkIn}</span>
              <input
                type="date"
                value={checkIn}
                min={today}
                onChange={(e) => setCheckIn(e.target.value)}
                className={mobileInputClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">{t.checkOut}</span>
              <input
                type="date"
                value={checkOut}
                min={checkIn || today}
                onChange={(e) => setCheckOut(e.target.value)}
                className={mobileInputClass}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-muted-foreground">{t.guests}</span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={mobileInputClass}
              >
                {guestOptions.map((n) => (
                  <option key={n} value={n}>
                    {t.guest(n)}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              className="mt-1 rounded-full bg-primary py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {t.submit}
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-primary px-4 py-3" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
          <button
            onClick={() => {
              setOpen(true)
              posthog.capture("mobile_booking_bar_opened", { location: "mobile-sticky" })
            }}
            className="w-full rounded-full bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
          >
            {t.open}
          </button>
        </div>
      )}
    </div>
  )
}

import Image from "next/image"
import { BookButton } from "@/components/book-button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/home/homephoto.jpg"
          alt="Bears' Place Guest House"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-foreground/50" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-20 text-center">
        {/* Eyebrow — location context before the name */}
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
          Kailua-Kona, Hawaii
        </p>

        {/* Primary headline */}
        <h1 className="mt-3 font-serif text-4xl font-bold text-white sm:text-5xl md:text-6xl lg:text-7xl text-balance">
          {"Bears' Place Guest House"}
        </h1>

        {/* Thin divider */}
        <div className="mx-auto mt-6 h-px w-16 bg-white/30" />

        {/* Tagline */}
        <p className="mx-auto mt-6 max-w-md text-base text-white/90 md:text-lg">
          Beautiful vacation studios. Your home away from home.
        </p>

        {/* CTA */}
        <BookButton
          href="https://via.eviivo.com/BearsPlaceGuestHouse96740"
          location="hero"
          className="mt-8 inline-block rounded-full bg-primary px-10 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Book Direct and Save
        </BookButton>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1 text-card/70">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5 animate-bounce"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}

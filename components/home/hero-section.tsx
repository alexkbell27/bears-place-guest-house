import Image from "next/image"
import { BookButton } from "@/components/book-button"

export function HeroSection() {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden md:min-h-[82vh]">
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
      {/* Keep the photo bright: darken mostly behind the text and at the edges */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/25 to-black/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.25)_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 py-20 text-center [text-shadow:0_2px_16px_rgba(0,0,0,0.35)]">
        {/* Eyebrow — location context before the name */}
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/85 sm:text-sm">
          Kailua-Kona, Hawaii
        </p>

        {/* Primary headline */}
        <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl text-balance">
          {"Bears' Place Guest House"}
        </h1>

        {/* Thin divider */}
        <div className="mx-auto mt-7 h-px w-20 bg-white/50" />

        {/* Tagline */}
        <p className="mx-auto mt-7 max-w-lg text-balance font-serif text-lg italic text-white md:text-xl">
          Beautiful vacation studios. Your home away from home.
        </p>

        {/* CTA */}
        <BookButton
          href="https://via.eviivo.com/BearsPlaceGuestHouse96740"
          location="hero"
          className="mt-9 inline-block rounded-full bg-primary-foreground px-10 py-4 text-base font-bold text-primary shadow-xl shadow-black/20 transition-all [text-shadow:none] hover:-translate-y-0.5 hover:bg-white hover:shadow-2xl"
        >
          Book Direct and Save
        </BookButton>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-card/80 sm:flex">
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

"use client"

import { useState, useEffect, useCallback } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react"
import posthog from "posthog-js"

interface ImageCarouselProps {
  images: { src: string; alt: string }[]
  sizes?: string
  roomName?: string
}

// Room card photo column is md:w-2/5 of a max-w-5xl card (~400px), but it stretches to the
// text column's height on desktop, so object-cover renders 4:3 photos wider than the slot.
// 520px keeps desktop photos sharp without requesting 1920px variants.
const DEFAULT_SIZES = "(min-width: 1024px) 520px, (min-width: 768px) 50vw, 100vw"

// Only mount the visible slide, plus its neighbours once the visitor has started browsing.
// Hidden (opacity-0) slides still download, so mounting all of them loads every photo up front.
function isNear(i: number, active: number, length: number, includeNeighbours: boolean) {
  if (i === active) return true
  if (!includeNeighbours) return false
  return i === (active + 1) % length || i === (active - 1 + length) % length
}

export function ImageCarousel({ images, sizes = DEFAULT_SIZES, roomName }: ImageCarouselProps) {
  const [current, setCurrent] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation()
    setInteracted(true)
    setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
    posthog.capture("photo_carousel_navigated", { direction: "prev", ...(roomName && { room_name: roomName }) })
  }
  const next = (e: React.MouseEvent) => {
    e.stopPropagation()
    setInteracted(true)
    setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))
    posthog.capture("photo_carousel_navigated", { direction: "next", ...(roomName && { room_name: roomName }) })
  }

  const openLightbox = () => {
    setLightboxIndex(current)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const lbPrev = useCallback(
    () => setLightboxIndex((i) => (i === 0 ? images.length - 1 : i - 1)),
    [images.length]
  )
  const lbNext = useCallback(
    () => setLightboxIndex((i) => (i === images.length - 1 ? 0 : i + 1)),
    [images.length]
  )

  useEffect(() => {
    if (!lightboxOpen) return
    document.body.style.overflow = "hidden"
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowLeft") lbPrev()
      if (e.key === "ArrowRight") lbNext()
    }
    window.addEventListener("keydown", handler)
    return () => {
      window.removeEventListener("keydown", handler)
      document.body.style.overflow = ""
    }
  }, [lightboxOpen, lbPrev, lbNext])

  return (
    <>
      {/* ── Carousel ─────────────────────────────────────── */}
      <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full">
        <div
          className="group absolute inset-0 cursor-zoom-in"
          onClick={openLightbox}
          role="button"
          aria-label="Open photo gallery"
        >
          {images.map((img, i) =>
            isNear(i, current, images.length, interacted) ? (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                fill
                sizes={sizes}
                className={`object-cover transition-opacity duration-500 ${i === current ? "opacity-100" : "opacity-0"}`}
              />
            ) : null
          )}

          <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/15" />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="rounded-full bg-white/80 p-2.5 shadow-md backdrop-blur-sm">
              <ZoomIn className="h-5 w-5 text-gray-800" />
            </div>
          </div>
        </div>

        <button
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card/80 text-foreground shadow hover:bg-card"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next image"
          className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-card/80 text-foreground shadow hover:bg-card"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-1 left-1/2 z-10 flex -translate-x-1/2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={(e) => { e.stopPropagation(); setInteracted(true); setCurrent(i) }}
              aria-label={`Go to image ${i + 1}`}
              className="flex h-8 w-8 items-center justify-center"
            >
              <span className={`block h-2 rounded-full shadow transition-all ${i === current ? "w-5 bg-card" : "w-2 bg-card/60"}`} />
            </button>
          ))}
        </div>
      </div>

      {/* ── Lightbox ─────────────────────────────────────── */}
      {lightboxOpen && mounted && createPortal(
        <div
          className="fixed inset-0 z-[9999] flex flex-col bg-black/95"
          onClick={closeLightbox}
        >
          <div className="flex shrink-0 items-center justify-between px-5 py-3">
            <span className="text-sm font-medium text-white/70">
              {lightboxIndex + 1} / {images.length}
            </span>
            <button
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-14">
            <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
              {images.map((img, i) =>
                isNear(i, lightboxIndex, images.length, true) ? (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    fill
                    // Image is object-contain inside (viewport − header − thumbnails), so on
                    // landscape desktops it's height-limited to roughly 70% of the width.
                    sizes="(min-width: 768px) 75vw, 100vw"
                    className={`object-contain ${i === lightboxIndex ? "opacity-100" : "opacity-0"}`}
                  />
                ) : null
              )}
            </div>
            <button
              onClick={(e) => { e.stopPropagation(); lbPrev() }}
              aria-label="Previous photo"
              className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); lbNext() }}
              aria-label="Next photo"
              className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          <div
            className="shrink-0 overflow-x-auto px-4 py-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center gap-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  aria-label={`View photo ${i + 1}`}
                  className={`relative h-14 w-14 shrink-0 overflow-hidden rounded ${
                    i === lightboxIndex ? "ring-2 ring-white opacity-100" : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image src={img.src} alt={img.alt} fill sizes="56px" className="object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  )
}

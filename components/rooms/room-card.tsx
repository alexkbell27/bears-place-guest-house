import Image from "next/image"
import { Check } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"
import { ImageCarousel } from "@/components/rooms/image-carousel"
import { BookButton } from "@/components/book-button"

const BOOKING_URL = "https://via.eviivo.com/BearsPlaceGuestHouse96740"

interface RoomCardProps {
  name: string
  image?: string
  images?: { src: string; alt: string }[]
  description: string
  amenities: string[]
  quote?: { text: string; attribution: string }
}

export function RoomCard({ name, image, images, description, amenities, quote }: RoomCardProps) {
  return (
    <FadeInSection>
      <article className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/5">
            {images ? (
              <ImageCarousel images={images} roomName={name} />
            ) : (
              <div className="relative h-64 w-full md:h-full">
                <Image
                  src={image!}
                  alt={name}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>
          <div className="flex flex-col justify-between p-6 md:w-3/5">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">
                {name}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {description}
              </p>

              <ul className="mt-4 grid grid-cols-2 gap-2">
                {amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <Check className="h-4 w-4 flex-shrink-0 text-primary" />
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            {quote && (
              <blockquote className="mt-5 border-l-2 border-primary/30 pl-4">
                <p className="text-sm italic leading-relaxed text-muted-foreground">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer className="mt-1 text-xs text-muted-foreground/70">
                  — {quote.attribution}
                </footer>
              </blockquote>
            )}

            <div className="mt-6">
              <BookButton
                href={BOOKING_URL}
                location={`room-card-${name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                className="inline-block rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Make a Reservation
              </BookButton>
            </div>
          </div>
        </div>
      </article>
    </FadeInSection>
  )
}

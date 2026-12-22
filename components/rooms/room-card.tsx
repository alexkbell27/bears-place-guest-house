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
      <article className="overflow-hidden rounded-2xl bg-card shadow-md shadow-black/5 ring-1 ring-black/5">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-[45%]">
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
          <div className="flex flex-col justify-between p-6 md:w-[55%] md:p-8">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                {name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {description}
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {amenities.map((amenity) => (
                  <li
                    key={amenity}
                    className="flex items-center gap-2 text-sm font-semibold text-foreground/80"
                  >
                    <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                    </span>
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>

            {quote && (
              <blockquote className="mt-6 rounded-xl bg-sand px-5 py-4">
                <p className="font-serif text-[15px] italic leading-relaxed text-foreground/80">
                  &ldquo;{quote.text}&rdquo;
                </p>
                <footer className="mt-2 text-xs font-bold text-primary">
                  — {quote.attribution}
                </footer>
              </blockquote>
            )}

            <div className="mt-6">
              <BookButton
                href={BOOKING_URL}
                location={`room-card-${name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}`}
                className="inline-block rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground shadow-md shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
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

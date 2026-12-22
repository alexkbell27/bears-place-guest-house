"use client"

import Link from "next/link"
import Image from "next/image"
import posthog from "posthog-js"
import { ArrowRight } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"

const rooms = [
  {
    name: "Orchid Suite",
    image: { src: "/images/rooms/Orchid/1.jpg", alt: "Orchid Suite" },
    description:
      "Beautiful, top floor ocean view suite with vaulted ceilings and a well equipped full kitchen.",
  },
  {
    name: "Plumeria Suite",
    image: { src: "/images/rooms/Plumeria/1.jpg", alt: "Plumeria Suite" },
    description:
      "Spacious, top floor ocean view suite with vaulted ceilings, bedroom, and living room.",
  },
  {
    name: "Garden View Studio",
    image: { src: "/images/rooms/Garden/1.jpg", alt: "Garden View Studio" },
    description:
      "Lovely, large first floor studio with a wonderful garden view.",
  },
  {
    name: "Ginger Room",
    image: { src: "/images/rooms/Ginger/1.JPG", alt: "Ginger Room" },
    description:
      "Charming, garden view room on the first floor with queen bed.",
  },
]

function toSlug(name: string) {
  return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")
}

export function AccommodationsPreview() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <h2 className="text-center font-serif text-4xl font-semibold text-foreground md:text-5xl">
            Explore Our Rooms
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-muted-foreground md:text-[17px]">
            We offer several beautiful vacation studios with <strong className="text-foreground">ocean or garden views</strong>. Most have <strong className="text-foreground">kitchenettes or a full kitchen</strong>, spacious covered lanai, private bath, TV and free WiFi, onsite parking, beach towels and chairs, coolers and boogie boards.
          </p>
        </FadeInSection>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
          {rooms.map((room, i) => (
            <FadeInSection key={room.name} delay={i * 100}>
              <Link
                href={`/rooms#${toSlug(room.name)}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                onClick={() => posthog.capture("room_learn_more_clicked", { room_name: room.name })}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={room.image.src}
                    alt={room.image.alt}
                    fill
                    sizes="(min-width: 1024px) 484px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col items-start p-6">
                  <h3 className="font-serif text-2xl font-semibold text-foreground">
                    {room.name}
                  </h3>
                  <p className="mt-2 mb-5 text-base leading-relaxed text-muted-foreground">
                    {room.description}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 rounded-full border border-primary px-5 py-2 text-sm font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    Learn More
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </FadeInSection>
          ))}
        </div>

      </div>
    </section>
  )
}

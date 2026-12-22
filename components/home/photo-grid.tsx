import Image from "next/image"
import { FadeInSection } from "@/components/fade-in-section"

const gridImages = [
  { src: "/images/home/grid/1konasusnet.jpg", alt: "Golden sunset over the Kona coast" },
  { src: "/images/home/grid/2plumerialanai.jpg", alt: "Plumeria Suite lanai" },
  { src: "/images/home/grid/3oceanviewfromorchid.jpg", alt: "Ocean view from the Orchid Suite" },
  { src: "/images/home/grid/4horsesonAliidriveforKingKamehamehaparade.jpg", alt: "Horses on Ali'i Drive for the King Kamehameha Parade" },
  { src: "/images/home/grid/5plumeriasuitelivingroom.jpg", alt: "Plumeria Suite living room" },
  { src: "/images/home/grid/6exteriorofhouse.jpg", alt: "Bears' Place Guest House exterior" },
  { src: "/images/home/grid/7parkinglog.JPG", alt: "On-site parking at Bears' Place" },
  { src: "/images/home/grid/8localbeaches15minutedrive.jpg", alt: "Local beaches just 15 minutes away" },
  { src: "/images/home/grid/9papayasingarden.JPG", alt: "Pick Papayas from the Lanai" },
]

/**
 * Magazine-style gallery: the first photo is featured (2×2 on desktop, full width on mobile),
 * the rest fill a 2-column (mobile) / 3-column (desktop) grid. Captions sit on the photo.
 */
export function PhotoGrid() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {gridImages.map((img, i) => {
              const featured = i === 0
              return (
                <figure
                  key={img.src}
                  className={`group relative overflow-hidden rounded-xl shadow-sm ${
                    featured
                      ? "col-span-2 aspect-[3/2] md:row-span-2 md:aspect-auto"
                      : "aspect-square"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={
                      featured
                        ? "(min-width: 1024px) 660px, (min-width: 768px) 66vw, 100vw"
                        : "(min-width: 1024px) 330px, (min-width: 768px) 33vw, 50vw"
                    }
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-3 pt-10 text-sm font-semibold leading-snug text-white sm:block">
                    {img.alt}
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

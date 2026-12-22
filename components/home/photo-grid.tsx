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

export function PhotoGrid() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <div className="mt-0 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {gridImages.map((img, i) => (
              <div key={i} className="overflow-hidden rounded-lg bg-card shadow-sm">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 330px, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <p className="hidden px-3 py-2 text-center text-xs italic leading-snug text-muted-foreground sm:block">
                  {img.alt}
                </p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

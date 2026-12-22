import Image from "next/image"
import { Waves, UtensilsCrossed, Wifi, Car, WashingMachine, Wind } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"

const amenities = [
  { icon: UtensilsCrossed, label: "Kitchenettes or a full kitchen" },
  { icon: Waves, label: "Beach towels, chairs, coolers and boogie boards" },
  { icon: Wind, label: "Spacious covered lanai" },
  { icon: Wifi, label: "TV and free WiFi" },
  { icon: Car, label: "Onsite parking" },
  { icon: WashingMachine, label: "Laundry facilities" },
]

export function AboutSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-4 flex flex-col gap-14 md:gap-20">

        {/* Row 1: photo left, location text right */}
        <FadeInSection>
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <div className="relative h-60 w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80 md:w-1/2">
              <Image
                src="/images/about/lanai-ocean-view.jpg"
                alt="Covered lanai with ocean view at Bears' Place"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="font-serif text-3xl font-semibold text-foreground md:text-4xl">
                A Relaxing Kona Retreat
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                {"Bears' Place Guest House is a great home-base for exploring the Big Island of Hawaii. We are centrally located on the hillside "}
                <strong className="text-foreground">7 miles north of downtown Kailua-Kona</strong>
                {", at a comfortable elevation of 1,600 feet. Our quiet neighborhood is only a "}
                <strong className="text-foreground">10-minute drive</strong>
                {" from Kailua Town, the beautiful beaches along the "}
                <strong className="text-foreground">Kona-Kohala Coast</strong>
                {", and the airport (no noise). We are half a mile from the picturesque "}
                <strong className="text-foreground">Makalei Hawaii Golf Course</strong>
                {". Hilo is only an hour and twenty minutes away, and "}
                <strong className="text-foreground">Hawai'i Volcanoes National Park</strong>
                {" makes a great day trip."}
              </p>
            </div>
          </div>
        </FadeInSection>

        {/* Row 2: accommodations text left, photo right */}
        <FadeInSection>
          <div className="flex flex-col items-center gap-8 md:flex-row-reverse md:gap-12">
            <div className="relative h-60 w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80 md:w-1/2">
              <Image
                src="/images/about/beachgearnew.jpg"
                alt="Beach gear available for guests at Bears' Place"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <p className="text-base leading-relaxed text-muted-foreground md:text-[17px]">
                Our house is surrounded by nature — a beautiful garden filled with <strong className="text-foreground">hibiscus, plumeria, palms, papayas and bananas</strong>. Wake up to birdsong and enjoy <strong className="text-foreground">sunset views of the coastline</strong> from your lanai.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                All studios have comfortable <strong className="text-foreground">queen size beds</strong>, and one or two sleeper sofas for extra guests. The <strong className="text-foreground">Plumeria Suite</strong> also has a separate living room and walk-in closet. <strong className="text-foreground">Laundry facilities</strong> are available.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
                {amenities.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-sm font-semibold text-foreground/80">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-4 w-4 text-primary" />
                    </span>
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* Row 3: hosts photo left, text right */}
        <FadeInSection>
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            {/* TODO: Replace with photo of Anne and Nanette */}
            <div className="relative h-60 w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80 md:w-1/2">
              <Image
                src="/images/about/CIMG2307.JPG"
                alt="Your hosts Anne and Nanette at Bears' Place"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-left"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="font-serif text-3xl font-semibold text-foreground md:text-4xl">
                Your Hosts
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                Anne Stockel and daughter, Nanette, have lived in Kona for over 35 years and have explored the Big Island extensively. We will be glad to help you plan your daily adventures.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                We especially enjoy our European visitors, as we both speak German.
              </p>
              <p className="mt-5 rounded-xl border-l-4 border-primary bg-sand px-4 py-3 text-base font-semibold text-primary">
                We typically respond within the hour and provide easy, self-guided check-in instructions — so you can arrive on your own schedule, stress-free.
              </p>
            </div>
          </div>
        </FadeInSection>

      </div>
    </section>
  )
}

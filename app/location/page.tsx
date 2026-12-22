import type { Metadata } from "next"
import Image from "next/image"
import { MapPin, Plane, Building2, Mountain } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"

export const metadata: Metadata = {
  title: "Location",
  description:
    "Find Bears' Place Guest House in Kailua-Kona, Hawaii. Directions from Kona International Airport and area information.",
  alternates: { canonical: "/location" },
  openGraph: {
    title: "Location | Bears' Place Guest House",
    description:
      "Find Bears' Place Guest House in Kailua-Kona, Hawaii. Directions from Kona International Airport and area information.",
    url: "/location",
  },
}

export default function LocationPage() {
  return (
    <div className="pt-14 pb-20 md:pt-20 md:pb-28">
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="text-center font-serif text-4xl font-semibold text-foreground text-balance md:text-5xl">
          Location
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-muted-foreground md:text-lg">
          {"Centrally located on the hillside 10 minutes from the airport (KOA), 7 miles north of downtown Kailua-Kona, at a comfortable elevation of 1,600 feet on Hawaii's Big Island."}
        </p>

        {/* Address & Map */}
        <FadeInSection>
          <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-stretch">
            <div className="flex flex-col justify-center rounded-2xl bg-sand p-6 md:w-2/5 md:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif text-xl font-semibold text-foreground">
                    {"Bears' Place Guest House"}
                  </p>
                  <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                    72-1071 Pu'ukala Rd
                    <br />
                    Kailua-Kona, HI 96740
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl shadow-md ring-1 ring-black/5 md:w-3/5">
              <iframe
                title="Bears' Place Guest House location map"
                src="https://maps.google.com/maps?q=72-1071+Pu%27ukala+Rd,+Kailua-Kona,+HI+96740&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </FadeInSection>

        {/* Directions from Airport */}
        <FadeInSection>
          <div className="mt-16 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-black/5 md:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Plane className="h-5 w-5 text-primary" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Directions from Kona International Airport (KOA)
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:pl-[60px]">
              Exit Keahole Airport to Highway 19 (Queen Kaahumanu Highway) and turn right
              towards Kailua Kona. The first traffic light you come to (in about a half a
              mile) is Kaiminani Drive. Turn left and go 3.7 miles all the way uphill to
              the end and turn left on Highway 190 (also known as Mamalahoa Highway). In
              about 1.4 miles, take the first left after Makalei Drive (across from the
              fire station sign). This is Puukala Street (just past 32 mile marker on
              left). Go downhill 0.2 miles and bear right at fork (do not turn right on
              side road). We are the third driveway on the right after the fork &ndash;
              number 72-1071.
            </p>
          </div>
        </FadeInSection>

        {/* Directions from Kailua-Kona */}
        <FadeInSection>
          <div className="mt-6 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-black/5 md:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Directions from Kailua-Kona
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:pl-[60px]">
              Take Palani Road uphill for about 7 miles. Go past the Holualoa turnoff
              (Highway 180), past the Hina Lani Street traffic light, and past the
              Matsuyama Store (on the right). About 1.4 miles after you pass the Matsuyama
              Store, take the first left after Makalei Drive (across from the fire station
              sign). This is Puukala Street (just past 32 mile marker on left). Go downhill
              0.2 miles and bear right at fork (do not turn right on side road). We are the
              third driveway on the right after the fork &ndash; number 72-1071.
            </p>
          </div>
        </FadeInSection>

        {/* Directions from Hilo */}
        <FadeInSection>
          <div className="mt-6 rounded-2xl bg-card p-6 shadow-sm ring-1 ring-black/5 md:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Mountain className="h-5 w-5 text-primary" aria-hidden="true" />
              </span>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Directions from Hilo
              </h2>
            </div>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:pl-[60px]">
              Take the Daniel K. Inouye Highway (200) to the west side of the island. When
              it merges into Highway 190, turn left (south) towards Kailua. In about 15
              minutes, start watching for the 31 mile marker on the right. Shortly after
              you pass the Makalei Golf Course entrance on the left, watch for the Puukala
              Street sign. Turn right on Puukala Street. Go downhill 0.2 miles and bear
              right at fork (do not turn right on side road). We are the third driveway on
              the right after the fork &ndash; number 72-1071.
            </p>
          </div>
        </FadeInSection>

        {/* Coastline image banner */}
        <FadeInSection>
          <div className="relative mt-12 h-64 overflow-hidden rounded-2xl shadow-md md:h-80">
            <Image
              src="/images/location/honu.jpg"
              alt="Green sea turtle resting at Kukio Beach near Bears' Place"
              fill
              sizes="(min-width: 1024px) 992px, 100vw"
              className="object-cover"
            />
          </div>
        </FadeInSection>
      </div>
    </div>
  )
}

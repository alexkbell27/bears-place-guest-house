import Image from "next/image"
import { FadeInSection } from "@/components/fade-in-section"

export function MemberLogos() {
  return (
    <section className="bg-sand pt-6 pb-20 md:pb-24">
      <div className="mx-auto max-w-3xl px-4">
        <FadeInSection>
          <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-6">
            <div className="flex h-16 items-center rounded-xl bg-white px-3 shadow-sm ring-1 ring-black/5 sm:h-20 sm:px-5">
              <Image
                src="/images/members/member-hawaii-bureau.jpg"
                alt="Hawaii Visitors and Convention Bureau Member"
                width={120}
                height={48}
                unoptimized
                className="h-8 w-auto object-contain sm:h-12"
              />
            </div>
            <div className="flex h-16 items-center rounded-xl bg-white px-3 shadow-sm ring-1 ring-black/5 sm:h-20 sm:px-5">
              <Image
                src="/images/members/member-tripadvisor.png"
                alt="Rated Excellent on TripAdvisor and FlipKey"
                width={120}
                height={48}
                unoptimized
                className="h-8 w-auto object-contain sm:h-12"
              />
            </div>
            <div className="flex h-16 items-center rounded-xl bg-white px-3 shadow-sm ring-1 ring-black/5 sm:h-20 sm:px-5">
              <Image
                src="/images/members/member-lonely-planet.jpg"
                alt="Recommended by Lonely Planet"
                width={120}
                height={40}
                unoptimized
                className="h-7 w-auto object-contain sm:h-10"
              />
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

import Image from "next/image"
import { FadeInSection } from "@/components/fade-in-section"

export function MemberLogos() {
  return (
    <section className="bg-card py-10">
      <div className="mx-auto max-w-3xl px-4">
        <FadeInSection>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <Image
              src="/images/members/member-hawaii-bureau.jpg"
              alt="Hawaii Visitors and Convention Bureau Member"
              width={120}
              height={48}
              unoptimized
              className="h-12 w-auto object-contain"
            />
            <Image
              src="/images/members/member-tripadvisor.png"
              alt="Rated Excellent on TripAdvisor and FlipKey"
              width={120}
              height={48}
              unoptimized
              className="h-12 w-auto object-contain"
            />
            <Image
              src="/images/members/member-lonely-planet.jpg"
              alt="Recommended by Lonely Planet"
              width={120}
              height={40}
              unoptimized
              className="h-10 w-auto object-contain"
            />
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

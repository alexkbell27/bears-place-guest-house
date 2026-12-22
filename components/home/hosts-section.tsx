import Image from "next/image"
import { FadeInSection } from "@/components/fade-in-section"

export function HostsSection() {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <div className="flex flex-col items-center gap-8 md:flex-row">
            {/* TODO: Replace with photo of Anne and Nanette */}
            <div className="relative h-56 w-full overflow-hidden rounded-lg md:w-1/2">
              <Image
                src="/images/about/CIMG2307.JPG"
                alt="Your hosts Anne and Nanette at Bears' Place"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover object-left"
              />
            </div>
            <div className="w-full md:w-1/2">
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Your Hosts
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Anne Stockel and daughter, Nanette, have lived in Kona for over 35 years and have explored the Big Island extensively. We will be glad to help you plan your daily adventures.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                We especially enjoy our European visitors, as we both speak German.
              </p>
              <p className="mt-3 text-sm font-medium text-primary">
                We typically respond within the hour and provide easy, self-guided check-in instructions — so you can arrive on your own schedule, stress-free.
              </p>
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

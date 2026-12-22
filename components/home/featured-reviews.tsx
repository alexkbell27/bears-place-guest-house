import { Quote } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"

const reviews = [
  {
    quote:
      "Nanette's place was squeaky clean and had great amenities. We would recommend and visit again.",
    name: "Anthony",
  },
  {
    quote:
      "It's 10 minutes from the airport, the area is very quiet, you can hear nature to the fullest! I loved the place.",
    name: "Aurora, Mexico City",
  },
  {
    quote:
      "Peaceful, clean, and well equipped room. Nanette was very helpful and friendly. Would stay again when visiting the island.",
    name: "Jennifer, Wisconsin",
  },
]

export function FeaturedReviews() {
  return (
    <section className="bg-sand pt-20 pb-10 md:pt-24">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
            {reviews.map((review) => (
              <figure
                key={review.name}
                className="relative flex flex-col gap-4 rounded-2xl bg-card p-7 shadow-sm ring-1 ring-black/5"
              >
                <Quote className="h-7 w-7 fill-primary/15 text-primary/40" aria-hidden="true" />
                <blockquote className="flex-1 font-serif text-lg italic leading-relaxed text-foreground/85">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
                <figcaption className="text-sm font-bold text-primary">— {review.name}</figcaption>
              </figure>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

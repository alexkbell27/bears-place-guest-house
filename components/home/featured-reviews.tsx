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
    <section className="pt-8 pb-16">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {reviews.map((review) => (
              <div
                key={review.name}
                className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5 shadow-sm"
              >
                <p className="flex-1 text-sm italic leading-relaxed text-muted-foreground">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="text-sm font-medium text-foreground">— {review.name}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

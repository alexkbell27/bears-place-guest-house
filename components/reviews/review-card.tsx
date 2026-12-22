import { Quote } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"

interface ReviewCardProps {
  quote: string
  name: string
  index: number
}

export function ReviewCard({ quote, name, index }: ReviewCardProps) {
  return (
    <FadeInSection delay={(index % 3) * 60}>
      <figure className="rounded-2xl bg-card p-6 shadow-sm ring-1 ring-black/5">
        <Quote className="h-5 w-5 fill-primary/15 text-primary/40" aria-hidden="true" />
        <blockquote className="mt-3 text-[15px] leading-relaxed text-foreground/85">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <figcaption className="mt-4 text-sm font-bold text-primary">
          &ndash; {name}
        </figcaption>
      </figure>
    </FadeInSection>
  )
}

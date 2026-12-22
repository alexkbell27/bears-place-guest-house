import { FadeInSection } from "@/components/fade-in-section"

interface ReviewCardProps {
  quote: string
  name: string
  index: number
}

export function ReviewCard({ quote, name, index }: ReviewCardProps) {
  return (
    <FadeInSection delay={index * 60}>
      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <blockquote className="italic leading-relaxed text-foreground">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <p className="mt-3 text-sm font-medium text-muted-foreground">
          &ndash; {name}
        </p>
      </div>
    </FadeInSection>
  )
}

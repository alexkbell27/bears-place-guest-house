import { FadeInSection } from "@/components/fade-in-section"

export function TestimonialSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <FadeInSection>
          <blockquote className="font-serif text-2xl italic leading-relaxed text-foreground md:text-3xl text-balance">
            &ldquo;You have a beautiful place here. Once people stay here, how can they ever want to stay elsewhere.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-muted-foreground">
            {"– R&K V, Mesa, AZ"}
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}

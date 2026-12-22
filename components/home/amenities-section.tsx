import { Waves, WashingMachine, UtensilsCrossed, Car, Wifi } from "lucide-react"
import { FadeInSection } from "@/components/fade-in-section"

const amenities = [
  {
    icon: Waves,
    label: "Beach Gear",
    sub: "Chairs, cooler & ice packs, boogie boards & towels",
  },
  { icon: UtensilsCrossed, label: "Kitchenette", sub: "In select units" },
  { icon: WashingMachine, label: "Laundry Room", sub: "On-site, shared" },
  { icon: Car, label: "Free Parking", sub: "On the property" },
  { icon: Wifi, label: "Free Wi-Fi", sub: "Fast & reliable" },
]

export function AmenitiesSection() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4">
        <FadeInSection>
          <h2 className="text-center font-serif text-3xl font-bold text-foreground">
            Everything You Need
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-muted-foreground">
            Every stay includes these extras at no charge — no need to rent or pack them.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {amenities.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-5 text-center shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-sm font-semibold text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground">{sub}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}

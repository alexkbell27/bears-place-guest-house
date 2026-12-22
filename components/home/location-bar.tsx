import { Plane, Waves, MapPin, Thermometer } from "lucide-react"

const highlights = [
  {
    icon: Plane,
    label: "10 min from Kona Airport (KOA)",
    sub: "No noise, easy arrivals",
  },
  {
    icon: Waves,
    label: "15 min to Beaches",
    sub: "Kona-Kohala Coast",
  },
  {
    icon: MapPin,
    label: "10 min to Downtown",
    sub: "Kailua-Kona town & dining",
  },
  {
    icon: Thermometer,
    label: "1,600 ft on Mount Hualālai",
    sub: "Cool, private & garden-filled",
  },
]

export function LocationBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-4 py-5">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {highlights.map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex flex-col items-center gap-1 text-center">
              <Icon className="h-5 w-5 opacity-80" />
              <span className="text-sm font-semibold">{label}</span>
              <span className="text-xs text-primary-foreground/70">{sub}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs font-medium text-primary-foreground/80">
          Wir sprechen Deutsch. We especially enjoy our European visitors, as both hosts speak German.
        </p>
      </div>
    </div>
  )
}

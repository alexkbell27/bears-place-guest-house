import type { Metadata } from "next"
import { RoomCard } from "@/components/rooms/room-card"
import { BookingBar } from "@/components/booking-bar"
import { BookButton } from "@/components/book-button"
import { RoomsPageTracker } from "@/components/rooms/rooms-page-tracker"

export const metadata: Metadata = {
  title: "Rooms & Rates",
  description:
    "Explore our vacation studios in Kailua-Kona, Hawaii. Ocean views, full kitchens, private lanais, and tropical garden settings.",
  alternates: { canonical: "/rooms" },
  openGraph: {
    title: "Rooms & Rates | Bears' Place Guest House",
    description:
      "Explore our vacation studios in Kailua-Kona, Hawaii. Ocean views, full kitchens, private lanais, and tropical garden settings.",
    url: "/rooms",
  },
}

const BOOKING_URL = "https://via.eviivo.com/BearsPlaceGuestHouse96740"

const rooms = [
  {
    name: "Orchid Suite",
    images: [
      { src: "/images/rooms/Orchid/1.jpg", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/2.jpg", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/3.JPG", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/4.JPG", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/5.JPG", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/6.jpg", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/7.JPG", alt: "Orchid Suite" },
      { src: "/images/rooms/Orchid/8.JPG", alt: "Orchid Suite" },
    ],
    description:
      "Our Orchid Suite is a beautiful, top floor ocean view suite (over 600 ft²) with vaulted ceilings and a well equipped full kitchen. It has a queen bed, 2 sleeper sofas, full bath, spacious, covered private lanai, TV, and free WiFi.",
    amenities: [
      "Ocean view",
      "Full kitchen",
      "Queen bed",
      "2 sleeper sofas",
      "Private lanai",
      "Full bath",
      "Free Wi-Fi",
    ],
    quote: {
      text: "The view overlooking the ocean was breathtaking! Our accommodations exceeded our expectations, as did the gracious hospitality.",
      attribution: "C & J H, Arkansas",
    },
  },
  {
    name: "Plumeria Suite",
    images: [
      { src: "/images/rooms/Plumeria/1.jpg", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/2.JPG", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/3.JPG", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/4.JPG", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/5.JPG", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/6.jpg", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/7.jpg", alt: "Plumeria Suite" },
      { src: "/images/rooms/Plumeria/8.JPG", alt: "Plumeria Suite" },
    ],
    description:
      "Our Plumeria Suite is a spacious, top floor ocean view suite (over 600 ft²) with vaulted ceilings. It has a queen bed in the bedroom and two sleeper sofas in the living room. There is also a full bath, walk-in closet, spacious, covered lanai, kitchenette, TV, and free WiFi.",
    amenities: [
      "Ocean view",
      "Kitchenette",
      "Queen bed",
      "2 sleeper sofas",
      "Private lanai",
      "Walk-in closet",
      "Full bath",
      "Free Wi-Fi",
    ],
    quote: {
      text: "It was so lovely staying in the Plumeria Suite! This has been our best vacation ever thanks to this fabulous setting and all the considerate extras.",
      attribution: "C & S, Oregon",
    },
  },
  {
    name: "Garden View Studio",
    images: [
      { src: "/images/rooms/Garden/1.jpg", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/2.JPG", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/3.jpg", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/4.jpg", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/5.JPG", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/6.jpg", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/7.jpg", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/8.JPG", alt: "Garden View Studio" },
      { src: "/images/rooms/Garden/9.JPG", alt: "Garden View Studio" },
    ],
    description:
      "Our Garden View Studio is a lovely, large, first floor studio with queen bed, sleeper sofa, full bath, large, covered lanai, kitchenette, TV, and free WiFi. It has a wonderful garden view and the papaya and banana trees are so close you can sometimes pick the fruit from the lanai.",
    amenities: [
      "Garden view",
      "Kitchenette",
      "Queen bed",
      "Sleeper sofa",
      "Private lanai",
      "Full bath",
      "Free Wi-Fi",
    ],
    quote: {
      text: "We ate breakfast on the spacious lanai every morning — a truly Hawaiian experience. The neighborhood was exactly what we desired.",
      attribution: "JR, San Francisco",
    },
  },
  {
    name: "Ginger Room",
    images: [
      { src: "/images/rooms/Ginger/1.JPG", alt: "Ginger Room" },
      { src: "/images/rooms/Ginger/2.JPG", alt: "Ginger Room" },
      { src: "/images/rooms/Ginger/3.JPG", alt: "Ginger Room" },
      { src: "/images/rooms/Ginger/4.JPG", alt: "Ginger Room" },
      { src: "/images/rooms/Ginger/5.JPG", alt: "Ginger Room" },
      { src: "/images/rooms/Ginger/6.JPG", alt: "Ginger Room" },
    ],
    description:
      "The charming, garden view Ginger Room, on the first floor, has a queen bed, sleeper sofa, full bath, TV, refrigerator, coffeepot, microwave, hot water pot, small lanai, and free WiFi.",
    amenities: [
      "Garden view",
      "Queen bed",
      "Sleeper sofa",
      "Refrigerator",
      "Microwave",
      "Coffeepot",
      "Full bath",
      "Free Wi-Fi",
    ],
    quote: {
      text: "The Ginger Room was very clean, with great natural light. Nanette was eager to give tips and directed me to a wonderful beach.",
      attribution: "AH",
    },
  },
]

export default function RoomsPage() {
  return (
    <div className="py-16">
      <RoomsPageTracker />
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="text-center font-serif text-3xl font-bold text-foreground text-balance sm:text-4xl">
          {"Rooms & Rates"}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          The spacious Orchid and Plumeria Suites are on the top floor and have an ocean
          view of the Kona Coast. The Garden View Studio and Ginger Room are on the first
          floor and have lovely garden views. All accommodations are non-smoking. We
          provide high quality sheets, fluffy towels, a selection of pillows, hairdryers,
          beach chairs/towels, coolers/icepacks, and boogie boards.
        </p>

        {/* Discount banner */}
        <div className="mt-12 rounded-xl bg-primary/10 px-6 py-5 text-center ring-1 ring-primary/20">
          <p className="font-serif text-lg font-semibold text-primary">
            Stay longer, save more
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-foreground">
            <span><strong>10% off</strong> weekly stays</span>
            <span><strong>15% off</strong> two-week stays</span>
            <span><strong>30% off</strong> monthly stays</span>
          </div>
        </div>

        {/* Winter Special banner */}
        <div className="mt-4 rounded-xl bg-amber-50 px-6 py-3 text-center ring-1 ring-amber-200">
          <p className="text-sm font-semibold text-amber-800">
            Winter Special — 20% off daily rates for all stays through December 19th, 2026
          </p>
        </div>

        <div className="mt-4">
          <BookingBar buttonLabel="Book Direct and Save" location="rooms-bar" />
        </div>

        <div className="mt-10 flex flex-col gap-10">
          {rooms.map((room) => (
            <div
              key={room.name}
              id={room.name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}
              className="scroll-mt-24"
            >
              <RoomCard {...room} />
            </div>
          ))}
        </div>

        {/* Discounts & Rate Info */}
        <div className="mt-8 rounded-lg border border-border bg-card p-8 shadow-sm">
          <h2 className="text-center font-serif text-2xl font-bold text-foreground">
            Stay Longer and Save!
          </h2>
          <div className="mt-4 flex flex-col items-center gap-2 text-center text-muted-foreground">
            <p>10% weekly discount, 15% two week discount, 30% monthly</p>
            <p className="text-sm italic">
              (Stays must be consecutive nights in the same studio, so early booking is
              recommended.)
            </p>
          </div>

          <div className="mt-6 text-center">
            <p className="font-semibold text-foreground">
              Winter Special! 20% off daily rates for all stays through December 19th, 2026
            </p>
          </div>

          <ul className="mt-6 flex flex-col gap-2 text-sm text-muted-foreground">
            <li>
              * Minimum Stay varies by studio and season. All rates are subject to Hawaii
              GE tax of 4.71% and TA tax of 14.00%.
            </li>
            <li>
              * 3rd and 4th Guests in any studio, including children, $35/night each extra.
              Children must be at least 2 years of age.
            </li>
            <li>
              * Guests who find it necessary to arrive late or depart early are still
              responsible for the full amount of their reservation.
            </li>
            <li>* There is a $79 cleaning fee per stay.</li>
          </ul>

          <div className="mt-8 text-center">
            <BookButton
              href={BOOKING_URL}
              location="rooms-page-bottom"
              className="inline-block rounded-full bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Check Availability
            </BookButton>
          </div>
        </div>

      </div>
    </div>
  )
}

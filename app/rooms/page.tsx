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
    <div className="pt-14 pb-20 md:pt-20 md:pb-28">
      <RoomsPageTracker />
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="text-center font-serif text-4xl font-semibold text-foreground text-balance md:text-5xl">
          {"Rooms & Rates"}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-left text-base leading-relaxed text-muted-foreground sm:text-center md:text-lg">
          The spacious Orchid and Plumeria Suites are on the top floor and have an ocean
          view of the Kona Coast. The Garden View Studio and Ginger Room are on the first
          floor and have lovely garden views. All accommodations are non-smoking. We
          provide high quality sheets, fluffy towels, a selection of pillows, hairdryers,
          beach chairs/towels, coolers/icepacks, and boogie boards.
        </p>

        {/* Discount banner */}
        <div className="mt-12 rounded-2xl bg-primary px-6 py-7 text-center text-primary-foreground shadow-lg shadow-primary/20">
          <p className="font-serif text-2xl font-semibold italic">
            Stay longer, save more
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm [&>span]:rounded-full [&>span]:bg-primary-foreground/15 [&>span]:px-4 [&>span]:py-1.5 [&>span]:ring-1 [&>span]:ring-primary-foreground/25">
            <span><strong>10% off</strong> weekly stays</span>
            <span><strong>15% off</strong> two-week stays</span>
            <span><strong>30% off</strong> monthly stays</span>
          </div>
        </div>

        <div className="mt-4">
          <BookingBar buttonLabel="Book Direct and Save" location="rooms-bar" />
        </div>

        <div className="mt-12 flex flex-col gap-10 md:gap-12">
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
        <div className="mt-12 rounded-2xl bg-sand p-8 md:p-12">
          <h2 className="text-center font-serif text-3xl font-semibold text-foreground md:text-4xl">
            Stay Longer and Save!
          </h2>
          <div className="mt-4 flex flex-col items-center gap-2 text-center text-base text-muted-foreground md:text-lg">
            <p>10% weekly discount, 15% two week discount, 30% monthly</p>
            <p className="text-sm italic">
              (Stays must be consecutive nights in the same studio, so early booking is
              recommended.)
            </p>
          </div>

          <ul className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-xl bg-card p-6 text-sm leading-relaxed text-muted-foreground shadow-sm ring-1 ring-black/5">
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
              className="inline-block rounded-full bg-primary px-10 py-4 text-base font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
            >
              Check Availability
            </BookButton>
          </div>
        </div>

      </div>
    </div>
  )
}

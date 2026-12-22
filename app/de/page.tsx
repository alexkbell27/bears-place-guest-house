import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { FadeInSection } from "@/components/fade-in-section"
import { BookButton } from "@/components/book-button"
import { SITE_URL } from "@/lib/site"

const OG_IMAGE = "/images/home/grid/6exteriorofhouse.jpg"
const BOOKING_URL = "https://via.eviivo.com/BearsPlaceGuestHouse96740"

const TITLE = "Ferienstudios in Kailua-Kona, Hawaii | Bears' Place – Deutschsprachige Gastgeber"
const DESCRIPTION =
  "Gemütliche Ferienstudios mit Meerblick in Kailua-Kona auf Big Island, Hawaii. Deutschsprachige Gastgeberinnen, voll ausgestattete Küchen, ruhige Lage am Hang. Direkt buchen und sparen."

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/de",
    languages: {
      en: SITE_URL,
      de: `${SITE_URL}/de`,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    locale: "de_DE",
    title: TITLE,
    description: DESCRIPTION,
    url: "/de",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Außenansicht des Bears' Place Guest House in Kailua-Kona",
      },
    ],
  },
}

const rooms = [
  {
    slug: "orchid-suite",
    name: "Orchid Suite",
    description:
      "Helle Suite im Obergeschoss mit Meerblick, hohen Decken und voll ausgestatteter Küche.",
  },
  {
    slug: "plumeria-suite",
    name: "Plumeria Suite",
    description:
      "Geräumige Suite im Obergeschoss mit Meerblick, separatem Schlafzimmer und Wohnzimmer.",
  },
  {
    slug: "garden-view-studio",
    name: "Garden View Studio",
    description: "Großes Studio im Erdgeschoss mit herrlichem Gartenblick.",
  },
  {
    slug: "ginger-room",
    name: "Ginger Room",
    description: "Charmantes Zimmer im Erdgeschoss mit Gartenblick und Queensize-Bett.",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LodgingBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Bears' Place Guest House",
      url: `${SITE_URL}/de`,
      image: [`${SITE_URL}${OG_IMAGE}`],
      telephone: "+18089901383",
      email: "bearsplacekona@yahoo.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "72-1071 Pu'ukala Rd",
        addressLocality: "Kailua-Kona",
        addressRegion: "HI",
        postalCode: "96740",
        addressCountry: "US",
      },
      availableLanguage: ["English", "German"],
      knowsLanguage: ["en", "de"],
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/de#webpage`,
      url: `${SITE_URL}/de`,
      name: TITLE,
      inLanguage: "de",
      isPartOf: { "@id": `${SITE_URL}/#business` },
      about: { "@id": `${SITE_URL}/#business` },
    },
  ],
}

export default function GermanLandingPage() {
  return (
    <div lang="de" className="pt-14 pb-20 md:pt-20 md:pb-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-5xl px-4">
        <h1 className="text-center font-serif text-4xl font-semibold text-foreground text-balance md:text-5xl">
          Ferienstudios in Kailua-Kona, Hawaii – Ihre deutschsprachigen Gastgeberinnen auf
          Big Island
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-left text-base leading-relaxed text-muted-foreground sm:text-center md:text-lg">
          Herzlich willkommen im Bears&apos; Place Guest House! Wir vermieten gemütliche
          Ferienstudios mit Meerblick oder Gartenblick in Kailua-Kona auf Big Island,
          Hawaii – und das Beste: Wir sprechen Deutsch. Anne und Nanette leben seit über
          35 Jahren auf Hawaii und helfen Ihnen gerne bei der Planung Ihrer Ausflüge – auf
          Deutsch, per E-Mail oder Telefon. Buchen Sie direkt bei uns und sparen Sie die
          Vermittlungsgebühren der großen Buchungsportale.
        </p>

        {/* Exterior banner */}
        <FadeInSection>
          <div className="relative mt-12 h-64 overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80">
            <Image
              src="/images/home/grid/6exteriorofhouse.jpg"
              alt="Außenansicht des Bears' Place Guest House in Kailua-Kona"
              fill
              sizes="(min-width: 1024px) 992px, 100vw"
              className="object-cover"
            />
          </div>
        </FadeInSection>

        {/* Location */}
        <FadeInSection>
          <div className="mt-20 flex flex-col gap-8 md:flex-row md:gap-12 md:items-center">
            <div className="md:w-1/2">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Ruhige Lage mit Meerblick – 10 Minuten von Kailua-Kona
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                Unser Gästehaus liegt am Hang, etwa 11 km nördlich von Kailua-Kona, auf
                angenehmen 490 Metern Höhe – tagsüber warm, nachts angenehm kühl zum
                Schlafen, ganz ohne Klimaanlage nötig. Die Strände der
                Kona-Kohala-Küste, die Altstadt von Kailua und der Flughafen (ohne
                Fluglärm!) sind nur 10 Autominuten entfernt. Der malerische
                Makalei-Golfplatz liegt gleich um die Ecke. Hilo erreichen Sie in etwa 80
                Minuten, und der Hawai&apos;i-Volcanoes-Nationalpark ist ein wunderbarer
                Tagesausflug. Unser Haus ist von einem tropischen Garten mit Hibiskus,
                Plumeria, Palmen, Papayas und Bananen umgeben. Genießen Sie den
                Sonnenuntergang über der Küste von Ihrer eigenen überdachten Lanai
                (Veranda).
              </p>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80 md:w-1/2">
              <Image
                src="/images/home/grid/1konasusnet.jpg"
                alt="Sonnenuntergang über der Küste von Kona, Hawaii"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </FadeInSection>

        {/* Studios & Suiten */}
        <FadeInSection>
          <div className="mt-20 flex flex-col gap-8 md:flex-row md:gap-12-reverse md:items-center">
            <div className="md:w-1/2">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Unsere Studios und Suiten
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                Alle Studios haben bequeme Queensize-Betten, ein eigenes Bad, TV und
                kostenloses WLAN. Die meisten verfügen über eine Küchenzeile oder eine
                voll ausgestattete Küche – ideal für einen längeren Hawaii-Urlaub.
                Waschmaschine und Trockner stehen zur Verfügung, Parkplätze direkt am
                Haus.
              </p>

              <ul className="mt-6 flex flex-col gap-3">
                {rooms.map((room) => (
                  <li key={room.slug}>
                    <Link
                      href={`/rooms#${room.slug}`}
                      className="block rounded-xl bg-card p-4 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-0.5 hover:shadow-md hover:ring-primary/30"
                    >
                      <p className="font-serif text-xl font-semibold text-foreground">
                        {room.name}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {room.description}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80 md:w-1/2">
              <Image
                src="/images/home/grid/3oceanviewfromorchid.jpg"
                alt="Meerblick von der Orchid Suite"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </FadeInSection>

        {/* Kostenlos für unsere Gäste */}
        <FadeInSection>
          <div className="mt-16 overflow-hidden rounded-2xl bg-sand md:flex md:items-center">
            <div className="relative h-48 w-full md:h-56 md:w-2/5">
              <Image
                src="/images/about/lanai-ocean-view.jpg"
                alt="Überdachte Lanai mit Meerblick im Bears' Place Gästehaus"
                fill
                sizes="(min-width: 1024px) 400px, (min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="p-6 md:w-3/5">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Kostenlos für unsere Gäste
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                Strandtücher, Strandstühle, Kühlboxen und Boogie-Boards leihen wir Ihnen
                gerne kostenlos aus – so sparen Sie sich Gepäck und Ausleihgebühren.
              </p>
            </div>
          </div>
        </FadeInSection>

        {/* Tipps für Gäste aus D-A-CH */}
        <FadeInSection>
          <div className="mt-20 flex flex-col gap-8 md:flex-row md:items-center md:gap-12">
            <div className="md:w-1/2">
              <h2 className="font-serif text-3xl font-semibold text-foreground">
                Tipps für Gäste aus Deutschland, Österreich und der Schweiz
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-[17px]">
                Anreise: Die meisten unserer europäischen Gäste fliegen über Los Angeles,
                San Francisco oder Seattle nach Kona (Flughafen KOA). Ein Mietwagen ist
                auf Big Island sehr zu empfehlen – die Insel ist so groß wie Korsika und
                es gibt viel zu entdecken. Gut zu wissen: In den USA benötigen Sie einen
                Reiseadapter (Typ A/B, 110 Volt). Die Zeitverschiebung zu Mitteleuropa
                beträgt 11 bis 12 Stunden. ESTA nicht vergessen! Wir schicken Ihnen vor
                der Anreise eine ausführliche Wegbeschreibung und ermöglichen einen
                unkomplizierten Self-Check-in – Sie können also unabhängig von der
                Uhrzeit ankommen. Bei Fragen zur Reiseplanung helfen wir gerne –
                schreiben Sie uns einfach auf Deutsch!
              </p>
            </div>
            <div className="relative h-64 w-full overflow-hidden rounded-2xl shadow-lg shadow-black/10 md:h-80 md:w-1/2">
              <Image
                src="/images/home/grid/9papayasingarden.JPG"
                alt="Tropischer Garten mit Papayas am Gästehaus"
                fill
                sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </FadeInSection>

        {/* Direkt buchen */}
        <FadeInSection>
          <div className="mt-16 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground shadow-lg shadow-primary/20">
            <h2 className="font-serif text-3xl font-semibold text-primary-foreground md:text-4xl">
              Direkt buchen und sparen
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-primary-foreground/85">
              Prüfen Sie die Verfügbarkeit und buchen Sie direkt – ohne Portalgebühren:
            </p>
            <div className="mt-6">
              <BookButton
                href={BOOKING_URL}
                location="de-page-booking"
                className="inline-block rounded-full bg-primary-foreground px-8 py-4 text-base font-bold text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Verfügbarkeit prüfen &amp; direkt buchen
              </BookButton>
            </div>
            <p className="mt-6 text-sm text-primary-foreground/80">
              Oder schreiben Sie uns auf Deutsch:{" "}
              <a
                href="mailto:bearsplacekona@yahoo.com"
                className="font-bold text-primary-foreground underline-offset-2 hover:underline"
              >
                bearsplacekona@yahoo.com
              </a>{" "}
              · Telefon:{" "}
              <a href="tel:+18089901383" className="font-bold text-primary-foreground underline-offset-2 hover:underline">
                +1 (808) 990-1383
              </a>
            </p>
          </div>
        </FadeInSection>
      </div>
    </div>
  )
}

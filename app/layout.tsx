import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { GoogleAnalytics } from '@next/third-parties/google'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { MobileBookingBar } from '@/components/booking-bar'
import { PostHogProvider } from '@/components/posthog-provider'
import { SITE_URL } from '@/lib/site'

import { Fraunces, Nunito_Sans } from 'next/font/google'
import './globals.css'

// Headings: a warm, soft serif. Body: a friendly, highly legible sans.
const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  style: ['normal', 'italic'],
  axes: ['opsz', 'SOFT'],
  variable: '--font-serif',
  display: 'swap',
})
const nunitoSans = Nunito_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-sans',
  display: 'swap',
})

const OG_IMAGE = '/images/home/grid/6exteriorofhouse.jpg'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bears' Place Guest House | Kailua-Kona, Hawaii",
    template: "%s | Bears' Place Guest House",
  },
  description:
    "Beautiful vacation studios in Kailua-Kona, Hawaii. Ocean views, tropical gardens, full kitchens, and warm Hawaiian hospitality. Book direct and save.",
  keywords: [
    "Kailua-Kona vacation rental",
    "Big Island Hawaii guest house",
    "Kona studio rental",
    "Hawaii bed and breakfast",
    "ocean view studio Hawaii",
    "Bears Place Guest House",
  ],
  authors: [{ name: "Bears' Place Guest House" }],
  creator: "Bears' Place Guest House",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["de_DE"],
    url: SITE_URL,
    siteName: "Bears' Place Guest House",
    title: "Bears' Place Guest House | Kailua-Kona, Hawaii",
    description:
      "Beautiful vacation studios in Kailua-Kona, Hawaii. Ocean views, tropical gardens, full kitchens, and warm Hawaiian hospitality.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Bears' Place Guest House exterior in Kailua-Kona, Hawaii",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bears' Place Guest House | Kailua-Kona, Hawaii",
    description:
      "Beautiful vacation studios in Kailua-Kona, Hawaii. Ocean views, tropical gardens, and warm Hawaiian hospitality.",
    images: [OG_IMAGE],
  },
  alternates: {
    canonical: "/",
    languages: {
      en: SITE_URL,
      de: `${SITE_URL}/de`,
      "x-default": SITE_URL,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Bears' Place Guest House",
  url: SITE_URL,
  description:
    "Beautiful vacation studios in Kailua-Kona, Hawaii. Ocean views, tropical gardens, full kitchens, and warm Hawaiian hospitality.",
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
  geo: {
    "@type": "GeoCoordinates",
    latitude: 19.6535,
    longitude: -155.9986,
  },
  image: [`${SITE_URL}${OG_IMAGE}`],
  priceRange: "$$",
  numberOfRooms: 4,
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Kitchen", value: true },
    { "@type": "LocationFeatureSpecification", name: "Private Lanai", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
    { "@type": "LocationFeatureSpecification", name: "Laundry", value: true },
    { "@type": "LocationFeatureSpecification", name: "Beach Equipment", value: true },
  ],
  checkinTime: "15:00",
  checkoutTime: "11:00",
  currenciesAccepted: "USD",
  paymentAccepted: "Credit Card",
  availableLanguage: ["English", "German"],
  knowsLanguage: ["en", "de"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${nunitoSans.variable}`}>
      <body className="font-sans antialiased">
        <PostHogProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Header />
          <main id="main-content" aria-label="Main content">
            {children}
          </main>
          <Footer />
          {/* Mobile: sticky booking bar on every page, plus a spacer so it never covers the footer */}
          <MobileBookingBar />
          <div className="h-[calc(4.5rem+env(safe-area-inset-bottom))] bg-primary md:hidden" aria-hidden="true" />
          <Analytics />
          <SpeedInsights />
        </PostHogProvider>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  )
}

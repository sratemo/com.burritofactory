import type { Metadata } from "next";
import { About } from "@/components/About";
import { CateringCTA } from "@/components/CateringCTA";
import { FeaturedMenu } from "@/components/FeaturedMenu";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Locations } from "@/components/Locations";
import { SITE_CONFIG, getStructuredHours } from "@/lib/site-config";

const toJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
const primaryLocation = SITE_CONFIG.locations[0];
const servedCuisine = Array.from(
  new Set([SITE_CONFIG.cuisineType, ...SITE_CONFIG.cuisineTypes])
);

const restaurantStructuredData = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_CONFIG.siteUrl}/#restaurant`,
  name: SITE_CONFIG.businessName,
  url: SITE_CONFIG.siteUrl,
  image: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.images.hero.src}`,
  telephone: SITE_CONFIG.phoneNumber,
  servesCuisine: servedCuisine,
  priceRange: SITE_CONFIG.priceRange,
  menu: `${SITE_CONFIG.siteUrl}/#menu`,
  areaServed: SITE_CONFIG.locations.map(
    (location) => `${location.city}, ${location.region}`
  ),
  openingHours: Array.from(
    new Set(
      SITE_CONFIG.locations.flatMap((location) => getStructuredHours(location.id))
    )
  ),
  address: {
    "@type": "PostalAddress",
    streetAddress: primaryLocation?.streetAddress ?? "Multiple locations",
    addressLocality: primaryLocation?.city ?? "El Centro",
    addressRegion: primaryLocation?.region ?? "CA",
    postalCode: primaryLocation?.postalCode ?? "92243",
    addressCountry: primaryLocation?.countryCode ?? "US",
  },
};

const localBusinessStructuredData = {
  "@context": "https://schema.org",
  "@graph": SITE_CONFIG.locations.map((location) => ({
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.siteUrl}/#${location.id}`,
    name: `${SITE_CONFIG.businessName} - ${location.city}`,
    url: SITE_CONFIG.siteUrl,
    image: `${SITE_CONFIG.siteUrl}${location.image.src}`,
    telephone: SITE_CONFIG.phoneNumber,
    priceRange: SITE_CONFIG.priceRange,
    additionalType: "https://schema.org/Restaurant",
    servesCuisine: servedCuisine,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.streetAddress,
        addressLocality: location.city,
        addressRegion: location.region,
        postalCode: location.postalCode,
        addressCountry: location.countryCode,
      },
    openingHours: getStructuredHours(location.id),
    hasMap: location.mapsUrl,
  })),
};

export const metadata: Metadata = {
  title: SITE_CONFIG.seo.home.title,
  description: SITE_CONFIG.seo.home.description,
  keywords: SITE_CONFIG.seo.home.keywords,
  openGraph: {
    title: SITE_CONFIG.seo.home.openGraphTitle,
    description: SITE_CONFIG.seo.home.openGraphDescription,
    url: "/",
    images: [
      {
        url: SITE_CONFIG.images.hero.src,
        width: 2400,
        height: 1600,
        alt: SITE_CONFIG.images.hero.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.home.twitterTitle,
    description: SITE_CONFIG.seo.home.twitterDescription,
    images: [SITE_CONFIG.images.hero.src],
  },
};

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-stone-50 text-stone-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(restaurantStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: toJsonLd(localBusinessStructuredData),
        }}
      />
      <Header />
      <Hero />
      <FeaturedMenu />
      <About />
      <CateringCTA />
      <Locations />
      <Footer />
    </main>
  );
}

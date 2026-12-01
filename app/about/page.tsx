import type { Metadata } from "next";

import AboutHero from "@/components/about/AboutHero";
import AboutSection from "@/components/about/AboutSection";
import WhatWeDo from "@/components/about/WhatWeDo";
import AirlineSlider from "@/components/about/SliderAbout";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Dream Sky Airways | Best Domestic Tour Packages in India Since 2018",
  description:
    "Since 2018, Dream Sky Airways has been winning trust of travellers across India. Book affordable domestic tour packages - Goa trip, Manali honeymoon package, Kashmir & Kerala tours, flights, hotels & visa support. 10,000+ happy travellers.",
  path: "/about",
  keywords: [
    "about Dream Sky Airways",
    "Dream Sky Airways travel company",
    "best domestic tour packages in India",
    "domestic tour packages India",
    "goa tour package",
    "manali honeymoon package",
    "kashmir tour package",
    "kerala holiday package",
    "travel agency in Noida",
    "flight and hotel booking India",
    "visa assistance services",
    "customized trip planning",
  ],
});

// ✅ Sahi domain .in wala
const siteUrl = "https://www.dreamskyairways.com";
const aboutUrl = `${siteUrl}/about`;

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Dream Sky Airways | Best Domestic Tour Packages in India",
  url: aboutUrl,
  description:
    "Since 2018, Dream Sky Airways offers best domestic tour packages in India - Goa, Manali, Kashmir, Kerala with flights, hotels, visa assistance and customized itineraries.",
  mainEntity: {
    "@type": "TravelAgency",
    name: "Dream Sky Airways Pvt. Ltd.",
    url: siteUrl,
    foundingDate: "2018",
    telephone: "+91-7291000329",
    email: "info@dreamskyairways.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "A-Block, Sector 63, Noida",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201301",
      addressCountry: "IN",
    },
    areaServed: "IN",
    knowsAbout: [
      "Domestic Tour Packages India",
      "Goa Tour Package",
      "Manali Honeymoon Package",
      "Kashmir Tour Package",
      "Kerala Holiday Package",
      "Flight Booking",
      "Hotel Booking",
      "Visa Assistance",
    ],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About Us",
      item: aboutUrl,
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      {/* ✅ Website color se match kiya */}
      <main className="min-h-screen overflow-hidden bg-[#EEF5F9] text-[#0F2742]">
        <AboutHero />
        <AboutSection />
        <WhatWeDo />
        <AirlineSlider />
      </main>
    </>
  );
}
"use client";

import { Chrome } from "@/components/Chrome";
import { ClosingPlate } from "@/components/ClosingPlate";
import { FaqSection } from "@/components/FaqSection";
import { QuoteSection } from "@/components/QuoteSection";
import { RoomsJourney } from "@/components/RoomsJourney";
import { StudioPrologue } from "@/components/StudioPrologue";
import { site } from "@/data/content";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.fullName,
  description: site.description,
  telephone: "+917907246109",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  areaServed: "Kochi",
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Chrome />

      <main id="main">
        <StudioPrologue />
        <QuoteSection />
        <RoomsJourney />
        <FaqSection />
        <ClosingPlate />
      </main>
    </>
  );
}

import { Chrome } from "@/components/Chrome";
import { ClosingPlate } from "@/components/ClosingPlate";
import { CreatorHavenPackage } from "@/components/CreatorHavenPackage";
import { ExploreSection } from "@/components/ExploreSection";
import { FaqSection } from "@/components/FaqSection";
import { GlobeTestimonialsSection } from "@/components/GlobeTestimonialsSection";
import { HeroSlider } from "@/components/HeroSlider";
import { Preloader } from "@/components/Preloader";
import { WhySthalam } from "@/components/WhySthalam";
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
      <Preloader />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Chrome />

      <main id="main">
        <HeroSlider />
        <WhySthalam />
        <ExploreSection />
        <GlobeTestimonialsSection />
        <FaqSection />
        <CreatorHavenPackage />
      </main>
      <ClosingPlate />
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Chrome } from "@/components/Chrome";
import { ClosingPlate } from "@/components/ClosingPlate";
import { site, type StudioSpace } from "@/data/content";

export function SpaceDetailView({ space }: { space: StudioSpace }) {
  return (
    <>
      <Chrome space={space.title} />
      <main id="main" className="space-detail">
        <div className="space-head">
          <Link href="/#story" className="all-spaces">← All spaces</Link>
          <h1>{space.title}</h1>
        </div>
        <section className="space-gallery" aria-label={`${space.title} photographs`}>
          {space.gallery.map((photo, index) => (
            <figure key={photo.src}>
              <Image src={photo.src} alt={photo.alt} width={2200} height={space.slug === "podcast" ? 1342 : 1237} sizes={index === 0 ? "100vw" : "(max-width: 680px) 100vw, 50vw"} preload={index === 0} />
            </figure>
          ))}
        </section>
        <section className="space-info" aria-label="Studio information">
          <div>
            <h2>About the space</h2>
            <p>{space.description}</p>
            <p className="eyebrow">{site.location} · {site.hours}</p>
          </div>
          <div>
            <h2>What’s included</h2>
            <ul>{space.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul>
          </div>
        </section>
      </main>
      <ClosingPlate space={space.title} />
    </>
  );
}

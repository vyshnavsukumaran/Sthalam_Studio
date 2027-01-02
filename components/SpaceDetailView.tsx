import Image from "next/image";
import Link from "next/link";
import AnimatedContent from "@/components/AnimatedContent";
import { Chrome } from "@/components/Chrome";
import { ClosingPlate } from "@/components/ClosingPlate";
import { site, type StudioSpace } from "@/data/content";

export function SpaceDetailView({ space }: { space: StudioSpace }) {
  return (
    <>
      <Chrome space={space.title} />
      <main id="main" className="space-detail">
        <AnimatedContent distance={70} duration={0.8} ease="power3.out" stagger={0.08} threshold={0.15}>
          <div className="space-head">
            <Link href="/#story" className="all-spaces">← All spaces</Link>
            <h1>{space.title}</h1>
          </div>
        </AnimatedContent>
        <AnimatedContent distance={80} duration={0.9} ease="power3.out" threshold={0.08}>
          <section className="space-gallery" aria-label={`${space.title} photographs`}>
            {space.gallery.map((photo, index) => (
              <figure key={photo.src}>
                <div className="space-gallery__photo">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={
                      index === 0
                        ? "(max-width: 680px) 130vw, 100vw"
                        : "(max-width: 680px) 130vw, 56vw"
                    }
                    quality={92}
                    preload={index === 0}
                  />
                </div>
              </figure>
            ))}
          </section>
        </AnimatedContent>
        <AnimatedContent distance={60} duration={0.8} ease="power3.out" stagger={0.08} threshold={0.1}>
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
        </AnimatedContent>
      </main>
      <ClosingPlate space={space.title} />
    </>
  );
}

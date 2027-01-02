import Image from "next/image";
import Link from "next/link";
import AnimatedContent from "@/components/AnimatedContent";
import { studioSpaces } from "@/data/content";

export function ExploreSection() {
  return (
    <AnimatedContent distance={80} duration={0.85} ease="power3.out" stagger={0.1} threshold={0.1}>
      <section id="story" className="space-grid" aria-label="Explore our studio spaces">
        {studioSpaces.map((space) => (
          <Link key={space.slug} href={`/spaces/${space.slug}`} className="space-card">
            <div className="space-photo">
              <Image
                src={space.coverImage}
                alt={space.coverAlt}
                fill
                sizes="(max-width: 680px) 170vw, 60vw"
                quality={92}
              />
            </div>
            <div className="space-label">
              <h2>{space.title}</h2>
            </div>
          </Link>
        ))}
      </section>
    </AnimatedContent>
  );
}

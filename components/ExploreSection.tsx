import Image from "next/image";
import Link from "next/link";
import { studioSpaces } from "@/data/content";

export function ExploreSection() {
  return (
    <section id="story" className="space-grid" aria-label="Explore our studio spaces">
      {studioSpaces.map((space) => (
        <Link key={space.slug} href={`/spaces/${space.slug}`} className="space-card">
          <div className="space-photo">
            <Image src={space.coverImage} alt={space.coverAlt} fill sizes="(max-width: 680px) 100vw, 33vw" />
          </div>
          <div className="space-label">
            <h2>{space.title}</h2>
          </div>
        </Link>
      ))}
    </section>
  );
}

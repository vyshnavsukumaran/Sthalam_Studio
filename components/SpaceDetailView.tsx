"use client";

import Image from "next/image";
import Link from "next/link";
import { ClosingPlate } from "@/components/ClosingPlate";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site, type StudioSpace } from "@/data/content";

interface SpaceDetailViewProps {
  space: StudioSpace;
}

export function SpaceDetailView({ space }: SpaceDetailViewProps) {
  const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent(
    `Hi Sthalam, I would like to book ${space.title}.`,
  )}`;
  const photoCountLabel = `${String(space.gallery.length).padStart(2, "0")} ${
    space.gallery.length === 1 ? "PHOTO" : "PHOTOS"
  }`;

  return (
    <div className="sp-page">
      <header className="sp-topbar">
        <Link href="/#story" className="sp-topbar__back">
          ← All spaces
        </Link>
        <Link href="/" className="sp-topbar__brand">
          {site.name}
        </Link>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="sp-topbar__contact"
        >
          Book
        </a>
      </header>

      <main id="main">
        <section className="sp-hero" aria-labelledby="space-title">
          <div className="sp-shell">
            <p className="sp-eyebrow">
              {site.location} · {photoCountLabel}
            </p>
            <h1 id="space-title" className="sp-title">
              {space.title}
            </h1>
            <p className="sp-subtitle">{space.subtitle}</p>
            <p className="sp-desc">{space.description}</p>
            <div className="sp-actions">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="sp-cta"
              >
                <WhatsAppIcon />
                <span>Book {space.title} on WhatsApp</span>
              </a>
              <Link href="/#story" className="sp-ctaGhost">
                View all spaces
              </Link>
            </div>
          </div>
        </section>

        <section className="cr-section" aria-label={`${space.title} photographs`}>
          <div className="cr-list">
            {space.gallery.map((photo, idx) => (
              <figure key={photo.src} className="cr-card sp-figureCard">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="100vw"
                  className="cr-card__img"
                  priority={idx === 0}
                />
              </figure>
            ))}
          </div>
        </section>

        <ClosingPlate />
      </main>
    </div>
  );
}

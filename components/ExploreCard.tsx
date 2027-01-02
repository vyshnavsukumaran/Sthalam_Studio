"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ExploreItem } from "@/data/explore";

interface ExploreCardProps {
  item: ExploreItem;
  index: number;
}

const ASPECT_CLASS: Record<ExploreItem["aspect"], string> = {
  "16/10": "ex-card__media--16-10",
  "4/3": "ex-card__media--4-3",
  "3/4": "ex-card__media--3-4",
};

const ALIGN_CLASS: Record<ExploreItem["align"], string> = {
  left: "ex-card--left",
  center: "ex-card--center",
  right: "ex-card--right",
};

export function ExploreCard({ item, index }: ExploreCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);
  const hasVideo = Boolean(item.mediaSrc) && !videoError;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void video.play().catch(() => {
              // Autoplay blocked or interrupted; poster image stays visible underneath
            });
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "120px 0px", threshold: 0.05 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [hasVideo]);

  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`ex-card ${ALIGN_CLASS[item.align]}`}
      data-speed={item.speed}
      data-mobile-side={index % 2 === 0 ? "left" : "right"}
      aria-label={`${item.title} — ${item.client}: ${item.tagline}`}
    >
      <div className={`ex-card__media ${ASPECT_CLASS[item.aspect]}`}>
        <Image
          src={item.poster}
          alt={item.alt}
          fill
          sizes="(max-width: 767px) 160vw, 55vw"
          quality={92}
          className="ex-card__poster"
          priority={index === 0}
        />
        {hasVideo && (
          <video
            ref={videoRef}
            src={item.mediaSrc}
            poster={item.poster}
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            aria-hidden="true"
            onError={() => setVideoError(true)}
            className="ex-card__video"
          />
        )}
      </div>

      <div className="ex-caption">
        <span className="ex-caption__title">{item.title}</span>
        <span className="ex-caption__sub">
          {item.client} | {item.tagline}
        </span>
      </div>
    </a>
  );
}

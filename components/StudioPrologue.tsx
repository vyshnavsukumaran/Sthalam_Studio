"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prologue } from "@/data/content";
import { gsap, useGSAP } from "@/lib/gsap";

export function StudioPrologue() {
  const root = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return;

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
              // Poster remains visible if browser defers autoplay
            });
          } else {
            video.pause();
          }
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [videoFailed]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const isMobile = vw <= 900;
        const size = isMobile ? Math.min(210, Math.round(vw * 0.54)) : Math.min(276, Math.round(vh * 0.31));
        const topPx = Math.round(vh * 0.42 - size / 2);
        const sidePx = Math.round((vw - size) / 2);
        const botPx = Math.max(0, vh - topPx - size);
        const startClip = `inset(${topPx}px ${sidePx}px ${botPx}px ${sidePx}px)`;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=140%",
            pin: ".rg-hero__pin",
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          ".rg-hero__frame",
          { clipPath: startClip },
          { clipPath: "inset(0px 0px 0px 0px)", ease: "power1.inOut" },
          0,
        )
          .fromTo(".rg-hero__img", { scale: 1.08 }, { scale: 1.0, ease: "none" }, 0)
          .to(".rg-hero__marquee", { yPercent: -120, opacity: 0, ease: "power1.in" }, 0)
          .to(".rg-hero__caption", { y: 40, opacity: 0, ease: "power1.in" }, 0);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      id="hero"
      className="rg-hero"
      ref={root}
      data-theme="dark"
      aria-label="Sthalam Studio Floors introduction"
    >
      <h1 className="sr-only">
        Sthalam Studio Floors. Shooting floor and podcast studio in Vazhakkala, Kochi.
      </h1>

      <div className="rg-hero__pin">
        <div className="rg-hero__marquee" aria-hidden="true">
          <div className="rg-marqueeTrack">
            {[0, 1, 2, 3].map((i) => (
              <span className="rg-marqueeWord" key={i}>
                {prologue.marquee}
              </span>
            ))}
          </div>
        </div>

        <div className="rg-hero__frame">
          <Image
            src={prologue.image}
            alt={prologue.alt}
            fill
            sizes="100vw"
            className="rg-hero__img"
            priority
          />
          {!videoFailed && (
            <video
              ref={videoRef}
              src={prologue.video}
              poster={prologue.image}
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              aria-hidden="true"
              onError={() => setVideoFailed(true)}
              className="rg-hero__img rg-hero__video"
            />
          )}
          <div className="rg-hero__vignette" aria-hidden="true" />
        </div>

        <div className="rg-hero__caption">
          <p className="rg-hero__subtitle">
            {prologue.subtitleLine1}
            <br />
            {prologue.subtitleLine2}
          </p>
          <span className="rg-hero__tag">{prologue.tag}</span>
        </div>
      </div>
    </section>
  );
}

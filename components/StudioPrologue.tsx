"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prologue } from "@/data/content";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export function StudioPrologue() {
  const root = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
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

  useEffect(() => {
    const section = root.current;
    const frame = frameRef.current;
    const marquee = marqueeRef.current;
    const track = trackRef.current;
    const caption = captionRef.current;
    if (!section || !frame || !marquee || !caption) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let topStart = 0;
    let sideStart = 0;
    let botStart = 0;
    let travel = 1;
    let lastState = "";

    const measure = () => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const isMobile = vw <= 900;
      const size = isMobile ? Math.min(210, Math.round(vw * 0.54)) : Math.min(276, Math.round(vh * 0.31));
      topStart = Math.round(vh * 0.42 - size / 2);
      sideStart = Math.round((vw - size) / 2);
      botStart = Math.max(0, vh - topStart - size);
      travel = Math.max(1, section.offsetHeight - vh);
    };

    const render = () => {
      if (motionMq.matches) {
        frame.style.clipPath = "inset(20% 10% 34% 10%)";
        frame.style.willChange = "auto";
        marquee.style.transform = "translate3d(0, -50%, 0)";
        marquee.style.opacity = "1";
        caption.style.transform = "translate3d(0, 0, 0)";
        caption.style.opacity = "1";
        if (track) track.style.animationPlayState = "paused";
        lastState = "reduced";
        return;
      }

      const rect = section.getBoundingClientRect();
      const progress = clamp(-rect.top / travel, 0, 1);

      if (progress >= 1) {
        if (lastState === "done") return;
        lastState = "done";
        frame.style.clipPath = "inset(0px 0px 0px 0px)";
        frame.style.willChange = "auto";
        marquee.style.opacity = "0";
        marquee.style.transform = "translate3d(0, -170%, 0)";
        caption.style.opacity = "0";
        caption.style.transform = "translate3d(0, 40px, 0)";
        if (track) track.style.animationPlayState = "paused";
        return;
      }

      if (progress <= 0) {
        if (lastState === "start") return;
        lastState = "start";
        frame.style.willChange = "clip-path";
        frame.style.clipPath = `inset(${topStart}px ${sideStart}px ${botStart}px ${sideStart}px)`;
        marquee.style.opacity = "1";
        marquee.style.transform = "translate3d(0, -50%, 0)";
        caption.style.opacity = "1";
        caption.style.transform = "translate3d(0, 0, 0)";
        if (track) track.style.animationPlayState = "running";
        return;
      }

      const step = Math.round(progress * 1000).toString();
      if (lastState === step) return;
      lastState = step;

      const clipEase = easeInOut(progress);
      const t = (topStart * (1 - clipEase)).toFixed(1);
      const s = (sideStart * (1 - clipEase)).toFixed(1);
      const b = (botStart * (1 - clipEase)).toFixed(1);
      frame.style.willChange = "clip-path";
      frame.style.clipPath = `inset(${t}px ${s}px ${b}px ${s}px)`;

      const fadeEase = progress * progress;
      const fadeOpacity = Math.max(0, 1 - fadeEase).toFixed(3);
      marquee.style.opacity = fadeOpacity;
      marquee.style.transform = `translate3d(0, ${(-50 - fadeEase * 120).toFixed(1)}%, 0)`;
      caption.style.opacity = fadeOpacity;
      caption.style.transform = `translate3d(0, ${(fadeEase * 40).toFixed(1)}px, 0)`;

      if (track) {
        track.style.animationPlayState = progress > 0.85 ? "paused" : "running";
      }
    };

    let rafId = 0;
    const scheduleRender = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        render();
      });
    };

    const onResize = () => {
      measure();
      lastState = "";
      scheduleRender();
    };

    measure();
    render();
    window.addEventListener("scroll", scheduleRender, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    motionMq.addEventListener("change", onResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleRender);
      window.removeEventListener("resize", onResize);
      motionMq.removeEventListener("change", onResize);
    };
  }, []);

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
        <div className="rg-hero__marquee" ref={marqueeRef} aria-hidden="true">
          <div className="rg-marqueeTrack" ref={trackRef}>
            {[0, 1, 2, 3].map((i) => (
              <span className="rg-marqueeWord" key={i}>
                {prologue.marquee}
              </span>
            ))}
          </div>
        </div>

        <div className="rg-hero__frame" ref={frameRef}>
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

        <div className="rg-hero__caption" ref={captionRef}>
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

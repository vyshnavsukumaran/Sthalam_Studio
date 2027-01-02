"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { heroContent, heroSlides } from "@/data/content";
import { gsap } from "@/lib/gsap";

const SWIPE_THRESHOLD = 40;

/** Portrait crops of each hero master, pre-rendered for phones (see public/media/hero/mobile). */
function mobileHeroSrc(src: string, width: 1080 | 1440) {
  const file = src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
  return `/media/hero/mobile/${file}-${width}.webp`;
}

type TransitionState = {
  current: number;
  prev: number | null;
  dir: 1 | -1;
  seq: number;
};

export function HeroSlider() {
  const [transition, setTransition] = useState<TransitionState>({
    current: 0,
    prev: null,
    dir: 1,
    seq: 0,
  });
  const [progressCycle, setProgressCycle] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTourOpen, setIsTourOpen] = useState(false);
  const [videoSrc, setVideoSrc] = useState(heroContent.trailerVideo);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const trailerBtnRef = useRef<HTMLButtonElement>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const totalSlides = heroSlides.length;
  const activeIndex = transition.current;
  const activeSlide = heroSlides[activeIndex];

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallQuery = window.matchMedia("(max-width: 680px)");

    const updateMotion = () => setReducedMotion(motionQuery.matches);
    const updateVideo = () =>
      setVideoSrc(smallQuery.matches ? heroContent.trailerVideoMobile : heroContent.trailerVideo);

    updateMotion();
    updateVideo();
    motionQuery.addEventListener("change", updateMotion);
    smallQuery.addEventListener("change", updateVideo);

    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      smallQuery.removeEventListener("change", updateVideo);
    };
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number, forcedDirection?: 1 | -1) => {
      const normalized = ((targetIndex % totalSlides) + totalSlides) % totalSlides;
      setProgressCycle((c) => c + 1);
      setTransition((state) => {
        if (normalized === state.current) return state;
        const dir: 1 | -1 = forcedDirection ?? (normalized > state.current ? 1 : -1);
        return {
          current: normalized,
          prev: state.current,
          dir,
          seq: state.seq + 1,
        };
      });
    },
    [totalSlides],
  );

  const stepSlide = useCallback(
    (delta: 1 | -1) => {
      setProgressCycle((c) => c + 1);
      setTransition((state) => {
        const next = (state.current + delta + totalSlides) % totalSlides;
        return {
          current: next,
          prev: state.current,
          dir: delta,
          seq: state.seq + 1,
        };
      });
    },
    [totalSlides],
  );

  useEffect(() => {
    const slides = slideRefs.current.filter(Boolean) as HTMLDivElement[];
    if (slides.length === 0) return;

    const incoming = slideRefs.current[transition.current];
    const outgoing = transition.prev !== null ? slideRefs.current[transition.prev] : null;

    gsap.killTweensOf(slides);

    if (transition.seq === 0 || !outgoing || outgoing === incoming) {
      slides.forEach((el, idx) => {
        const isActive = idx === transition.current;
        gsap.set(el, {
          visibility: isActive ? "visible" : "hidden",
          opacity: isActive ? 1 : 0,
          xPercent: 0,
          zIndex: isActive ? 2 : 0,
        });
      });
      return;
    }

    slides.forEach((el) => {
      if (el !== incoming && el !== outgoing) {
        gsap.set(el, { visibility: "hidden", opacity: 0, xPercent: 0, zIndex: 0 });
      }
    });

    if (reducedMotion) {
      gsap.set(outgoing, { visibility: "visible", opacity: 1, xPercent: 0, zIndex: 1 });
      gsap.set(incoming, { visibility: "visible", opacity: 0, xPercent: 0, zIndex: 2 });
      gsap.to(incoming, {
        opacity: 1,
        duration: 0.55,
        ease: "power1.out",
      });
      gsap.to(outgoing, {
        opacity: 0,
        duration: 0.55,
        ease: "power1.out",
        onComplete: () => {
          gsap.set(outgoing, { visibility: "hidden" });
        },
      });
      return;
    }

    gsap.set(outgoing, { visibility: "visible", opacity: 1, xPercent: 0, zIndex: 1 });
    gsap.set(incoming, {
      visibility: "visible",
      opacity: 1,
      xPercent: transition.dir * 100,
      zIndex: 2,
    });

    gsap.to(incoming, {
      xPercent: 0,
      duration: 0.9,
      ease: "power2.inOut",
    });
    gsap.to(outgoing, {
      xPercent: -transition.dir * 28,
      duration: 0.9,
      ease: "power2.inOut",
      onComplete: () => {
        gsap.set(outgoing, { visibility: "hidden", xPercent: 0, zIndex: 0 });
      },
    });
  }, [transition, reducedMotion]);

  useEffect(() => {
    if (!isTourOpen) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsTourOpen(false);
        trailerBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isTourOpen]);

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    pointerStart.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (!pointerStart.current) return;
    const dx = e.clientX - pointerStart.current.x;
    const dy = e.clientY - pointerStart.current.y;
    pointerStart.current = null;

    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepSlide(dx < 0 ? 1 : -1);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (isTourOpen) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      stepSlide(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      stepSlide(-1);
    }
  };

  return (
    <>
      <section
        id="hero"
        className="hero-slider"
        aria-roledescription="carousel"
        aria-label="Sthalam Studio Floors showcase"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        onKeyDown={onKeyDown}
      >
        <div className="hero-slides" aria-live="off">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.id}
              ref={(el) => {
                slideRefs.current[idx] = el;
              }}
              className="hero-slide"
              aria-hidden={idx !== activeIndex}
            >
              <picture>
                <source
                  media="(max-width: 680px)"
                  srcSet={`${mobileHeroSrc(slide.src, 1080)} 1080w, ${mobileHeroSrc(slide.src, 1440)} 1440w`}
                  sizes="100vw"
                  type="image/webp"
                />
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="100vw"
                  quality={92}
                  preload={false}
                  loading="eager"
                  fetchPriority={idx === 0 ? "high" : undefined}
                  draggable={false}
                  className="hero-slide__img"
                />
              </picture>
            </div>
          ))}
        </div>

        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-copy">
          <span className="hero-badge">{heroContent.badge}</span>
          <h1 className="hero-title">{heroContent.title}</h1>
        </div>

        <button
          ref={trailerBtnRef}
          type="button"
          className={`hero-trailer${activeSlide.hasTrailer ? " is-visible" : ""}`}
          onClick={() => setIsTourOpen(true)}
          aria-label="Play studio tour video"
          aria-hidden={!activeSlide.hasTrailer}
          tabIndex={activeSlide.hasTrailer ? 0 : -1}
        >
          <svg
            width="40"
            height="46"
            viewBox="0 0 36 42"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="3,2 33,21 3,40"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="miter"
            />
          </svg>
        </button>

        <nav className="hero-dots" aria-label="Slide pagination">
          {heroSlides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                className={`hero-dot${isActive ? " is-active" : ""}`}
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1} of ${totalSlides}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="hero-dot__pill" aria-hidden="true" />
              </button>
            );
          })}
        </nav>

        {!reducedMotion && (
          <div className="hero-progress" aria-hidden="true">
            <div
              key={progressCycle}
              className="hero-progress__bar"
              style={{ animationPlayState: isTourOpen ? "paused" : "running" }}
              onAnimationEnd={(e) => {
                if (e.animationName === "hero-progress-grow" && !isTourOpen) {
                  stepSlide(1);
                }
              }}
            />
          </div>
        )}
      </section>

      {isTourOpen && (
        <div
          className="hero-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Sthalam studio tour video"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsTourOpen(false);
              trailerBtnRef.current?.focus();
            }
          }}
        >
          <button
            type="button"
            className="hero-modal__close"
            onClick={() => {
              setIsTourOpen(false);
              trailerBtnRef.current?.focus();
            }}
            aria-label="Close studio tour"
            autoFocus
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <div className="hero-modal__frame">
            <video
              className="hero-modal__video"
              src={videoSrc}
              poster={heroContent.trailerPoster}
              aria-label={heroContent.trailerAlt}
              controls
              autoPlay
              playsInline
            />
          </div>
        </div>
      )}
    </>
  );
}

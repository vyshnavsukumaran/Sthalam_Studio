"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const DURATION = 1050;
const HOLD = 160;

/** Set only after a preloader has completed, so SPA navigations back to "/" skip it. */
let hasPlayed = false;

export function Preloader() {
  const [mounted, setMounted] = useState(() => !hasPlayed);
  const [exiting, setExiting] = useState(false);
  const curtainRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasPlayed || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasPlayed = true;
      window.setTimeout(() => setMounted(false), 0);
      return;
    }

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    let locked = true;
    const unlock = () => {
      if (!locked) return;
      locked = false;
      if (root.style.overflow === "hidden") root.style.overflow = previousOverflow;
    };

    let rafId = 0;
    let holdId = 0;
    let fallbackId = 0;
    let finished = false;
    let startedAt = 0;

    const setProgress = (value: number) => {
      const clamped = Math.min(1, Math.max(0, value));
      if (barRef.current) barRef.current.style.transform = `scaleX(${clamped})`;
      if (counterRef.current) {
        counterRef.current.textContent = `${String(Math.round(clamped * 100)).padStart(2, "0")}%`;
      }
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      hasPlayed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdId);
      window.clearTimeout(fallbackId);
      setProgress(1);
      unlock();
      window.dispatchEvent(new CustomEvent("sthalam:preloader-done"));
      setExiting(true);
    };

    const tick = (now: number) => {
      if (finished) return;
      if (!startedAt) startedAt = now;
      const raw = Math.min(1, (now - startedAt) / DURATION);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(eased);
      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        holdId = window.setTimeout(finish, HOLD);
      }
    };

    // Failsafe when the tab is backgrounded and rAF is throttled or paused.
    fallbackId = window.setTimeout(finish, DURATION + HOLD + 400);
    rafId = window.requestAnimationFrame(tick);

    const content = contentRef.current;
    if (content) {
      content.classList.add("preloader__enter");
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdId);
      window.clearTimeout(fallbackId);
      unlock();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      ref={curtainRef}
      className={`preloader${exiting ? " is-exiting" : ""}`}
      role="status"
      aria-label="Loading Sthalam Studio Floors"
      onTransitionEnd={(e) => {
        if (e.target === curtainRef.current && e.propertyName === "transform" && exiting) {
          setMounted(false);
        }
      }}
    >
      <div ref={contentRef} className="preloader__content">
        <div className="preloader__logo">
          <Image src="/logo/sthalam-ink.svg" alt="Sthalam Studio Floors" width={430} height={246} unoptimized priority />
        </div>
        <div className="preloader__meter" aria-hidden="true">
          <span className="preloader__track">
            <span ref={barRef} className="preloader__bar" />
          </span>
          <span ref={counterRef} className="preloader__counter">00%</span>
        </div>
      </div>
    </div>
  );
}

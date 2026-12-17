"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface SharedLenis {
  instance: Lenis;
  refCount: number;
  cleanup: () => void;
}

let sharedLenis: SharedLenis | null = null;

/**
 * Shared Lenis smooth-scroll hook synchronized with GSAP ScrollTrigger.
 * Reference-counted so mounting in both layout and sections uses a single instance.
 */
export function useLenis(lerp = 0.1) {
  const instanceRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      ScrollTrigger.refresh();
      return;
    }

    if (!sharedLenis) {
      const lenis = new Lenis({
        lerp,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        syncTouch: true,
        syncTouchLerp: 0.085,
        touchInertiaExponent: 1.5,
        touchMultiplier: 1.05,
        autoResize: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const handleAnchorClick = (event: MouseEvent) => {
        const target = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[href^='#']");
        if (!target) return;
        const hash = target.getAttribute("href");
        if (!hash || hash === "#") return;
        const el = document.querySelector<HTMLElement>(hash);
        if (!el) return;
        event.preventDefault();
        lenis.scrollTo(el, { duration: 1.1 });
      };

      const refresh = () => ScrollTrigger.refresh();

      document.addEventListener("click", handleAnchorClick);
      window.addEventListener("load", refresh);

      sharedLenis = {
        instance: lenis,
        refCount: 0,
        cleanup: () => {
          document.removeEventListener("click", handleAnchorClick);
          window.removeEventListener("load", refresh);
          gsap.ticker.remove(tick);
          lenis.destroy();
          sharedLenis = null;
        },
      };
    }

    sharedLenis.refCount += 1;
    instanceRef.current = sharedLenis.instance;

    return () => {
      instanceRef.current = null;
      if (!sharedLenis) return;
      sharedLenis.refCount -= 1;
      if (sharedLenis.refCount <= 0) {
        sharedLenis.cleanup();
      }
    };
  }, [lerp]);

  return instanceRef;
}

"use client";

import { useEffect, useMemo, useRef } from "react";
import { quote } from "@/data/content";

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function QuoteSection() {
  const root = useRef<HTMLElement>(null);
  const words = useMemo(() => quote.text.trim().split(/\s+/), []);

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    const wordEls = Array.from(section.querySelectorAll<HTMLElement>(".rg-quote__word"));
    if (wordEls.length === 0) return;

    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarseMq = window.matchMedia("(pointer: coarse)");
    const wordState = new Array<string>(wordEls.length).fill("");
    const wordBlurState = new Array<string>(wordEls.length).fill("");
    let lastOutSide: "above" | "below" | "in" | "" = "";

    const applyReduced = () => {
      for (let i = 0; i < wordEls.length; i++) {
        if (wordState[i] === "reduced") continue;
        const el = wordEls[i];
        el.style.opacity = "1";
        el.style.filter = "none";
        el.style.transform = "none";
        wordState[i] = "reduced";
        wordBlurState[i] = "none";
      }
      lastOutSide = "";
    };

    const setWordBlur = (el: HTMLElement, idx: number, blurValue: string) => {
      if (wordBlurState[idx] === blurValue) return;
      wordBlurState[idx] = blurValue;
      el.style.filter = blurValue;
    };

    const renderAtCurrentScroll = () => {
      if (motionMq.matches) {
        applyReduced();
        return;
      }

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const travel = Math.max(1, rect.height - vh);
      const leadIn = Math.min(vh * 0.18, 150);

      // Avoid redundant per-word style writes when scrolled well past or before the reveal zone
      if (rect.top > vh + 120) {
        if (lastOutSide === "below") return;
        lastOutSide = "below";
      } else if (rect.bottom < -120) {
        if (lastOutSide === "above") return;
        lastOutSide = "above";
      } else {
        lastOutSide = "in";
      }

      const progress = clamp((-rect.top + leadIn) / (travel + leadIn), 0, 1);
      const isCoarse = coarseMq.matches;
      const maxBlur = isCoarse ? 3 : 5;
      const finishAt = 0.85;
      const wordWindow = 0.18;
      const count = wordEls.length;
      const span = finishAt - wordWindow;

      for (let i = 0; i < count; i++) {
        const wordStart = count > 1 ? (i / (count - 1)) * span : 0;
        const rawT = clamp((progress - wordStart) / wordWindow, 0, 1);
        const el = wordEls[i];

        if (rawT >= 1) {
          if (wordState[i] === "done") continue;
          el.style.opacity = "1";
          setWordBlur(el, i, "none");
          el.style.transform = "translate3d(0, 0px, 0)";
          wordState[i] = "done";
        } else if (rawT <= 0) {
          if (wordState[i] === "idle") continue;
          el.style.opacity = "0.14";
          setWordBlur(el, i, `blur(${maxBlur}px)`);
          el.style.transform = "translate3d(0, 12px, 0)";
          wordState[i] = "idle";
        } else {
          const eased = easeOutCubic(rawT);
          const stepKey = Math.round(eased * 100).toString();
          if (wordState[i] === stepKey) continue;
          el.style.opacity = (0.14 + 0.86 * eased).toFixed(3);
          el.style.transform = `translate3d(0, ${((1 - eased) * 12).toFixed(1)}px, 0)`;

          // Quantize blur into 3 coarse steps so glyph caches aren't invalidated every frame
          let blurVal = "none";
          if (eased < 0.35) {
            blurVal = `blur(${maxBlur}px)`;
          } else if (eased < 0.72) {
            blurVal = `blur(${(maxBlur * 0.45).toFixed(1)}px)`;
          }
          setWordBlur(el, i, blurVal);
          wordState[i] = stepKey;
        }
      }
    };

    let rafId = 0;
    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        renderAtCurrentScroll();
      });
    };

    renderAtCurrentScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    motionMq.addEventListener("change", renderAtCurrentScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      motionMq.removeEventListener("change", renderAtCurrentScroll);
    };
  }, [words]);

  return (
    <section
      className="rg-quote"
      ref={root}
      data-theme="light"
      aria-label="Sthalam manifesto"
    >
      <div className="rg-quote__sticky">
        <div className="rg-quote__inner">
          <p className="rg-quote__text">
            {words.map((word, idx) => (
              <span key={`${idx}-${word}`}>
                <span className="rg-quote__word">{word}</span>
                {idx < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}

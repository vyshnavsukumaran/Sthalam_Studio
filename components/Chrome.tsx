"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { closing, site } from "@/data/content";

export function Chrome() {
  const [topLight, setTopLight] = useState(false);
  const [bottomLight, setBottomLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    let rafId = 0;
    let lastTop: boolean | null = null;
    let lastBottom: boolean | null = null;
    let lastScrolled: boolean | null = null;

    const checkTheme = () => {
      const isScrolled = window.scrollY > 80;
      const topProbe = 36;
      const bottomProbe = window.innerHeight - 40;
      let isTopLight = false;
      let isBottomLight = false;

      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= topProbe && rect.bottom >= topProbe) {
          isTopLight = sec.dataset.theme === "light";
        }
        if (rect.top <= bottomProbe && rect.bottom >= bottomProbe) {
          isBottomLight = sec.dataset.theme === "light";
        }
      }

      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        setScrolled(isScrolled);
      }
      if (isTopLight !== lastTop) {
        lastTop = isTopLight;
        setTopLight(isTopLight);
      }
      if (isBottomLight !== lastBottom) {
        lastBottom = isBottomLight;
        setBottomLight(isBottomLight);
      }
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkTheme();
      });
    };

    checkTheme();
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, []);

  return (
    <>
      <header className={`rg-topbar${topLight ? " is-light" : ""}`}>
        <a href="#story" className="rg-topbar__left">
          Spaces
        </a>
        <a href="#hero" className="rg-topbar__center">
          {site.name}
        </a>
        <a
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rg-topbar__right"
        >
          Contact
        </a>
      </header>

      <div className="rg-bottombar">
        <span
          className={`rg-scrollCue${bottomLight ? " is-light" : ""}${scrolled ? " is-hidden" : ""}`}
          aria-hidden="true"
        >
          (Scroll)
        </span>

        <div className={`rg-dock${bottomLight ? " is-light" : ""}`}>
          <a
            className="rg-dockBtn"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${closing.cta}. ${site.whatsappNumber}`}
          >
            <WhatsAppIcon />
            <span>{closing.cta}</span>
          </a>
        </div>
      </div>
    </>
  );
}

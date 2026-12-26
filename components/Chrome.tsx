"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { bookingHref, site } from "@/data/content";

const links = [
  { label: "Spaces", href: "#story" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export function Chrome({ space }: { space?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const booking = bookingHref(space);

  useEffect(() => {
    const bar = header.current;
    const stage = document.getElementById("hero");
    const logo = bar?.querySelector<HTMLElement>(".masthead-logo");
    if (!bar || !stage || !logo || space) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let distance = 0;
    let scale = 1;
    let last = -1;
    const update = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / distance));
      if (progress === last) return;
      last = progress;
      const t = motion.matches ? Number(progress > 0.35) : progress;
      logo.style.transform = `translate(-50%, -50%) translateY(${distance * (1 - t)}px) scale(${1 - (1 - scale) * t})`;
      stage.style.setProperty("--expansion", String(t));
      bar.classList.toggle("compact", t === 1);
    };
    const measure = () => {
      const offset = stage.querySelector<HTMLElement>(".logo-space")?.offsetHeight ?? 0;
      distance = Math.max(1, offset / 2 - 16);
      scale = 78 / logo.offsetWidth;
      last = -1;
      update();
    };
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    motion.addEventListener("change", measure);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
      motion.removeEventListener("change", measure);
    };
  }, [space]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnOutside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("focusin", closeOnOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("focusin", closeOnOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [menuOpen]);

  return (
    <header ref={header} className={`masthead${space ? " detail compact" : ""}`}>
      <button
        type="button"
        ref={trigger}
        className="pill menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="primary"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          {menuOpen ? <path d="M3.5 3.5 14.5 14.5M14.5 3.5 3.5 14.5" /> : <path d="M2.5 4.5h13M2.5 9h13M2.5 13.5h13" />}
        </svg>
      </button>
      <nav aria-label="Main" id="primary" className={menuOpen ? "expanded" : ""}>
        {links.map(({ label, href }) => (
          <Link key={href} href={space ? `/${href}` : href} className="pill" onClick={() => setMenuOpen(false)}>{label}</Link>
        ))}
      </nav>
      <Link href={space ? "/" : "#hero"} aria-label="Sthalam Studio Floors home" className="masthead-logo" onClick={() => setMenuOpen(false)}>
        <Image src="/logo/sthalam-on-brand.svg" alt={site.fullName} width={820} height={470} unoptimized preload />
      </Link>
      <div className="utilities">
        <a className="pill booking" href={booking} target="_blank" rel="noopener noreferrer" aria-label={`Book ${space ?? "a studio"} on WhatsApp`}>
          Book now
          <span aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M3 13 13 3M3 3h10v10" />
            </svg>
          </span>
        </a>
      </div>
    </header>
  );
}

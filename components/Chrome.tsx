"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { BookingDialog } from "@/components/BookingDialog";
import { bookingHref, site } from "@/data/content";

const MENU_HISTORY_KEY = "__sthalamMenuOpen";

function isMenuHistoryState(state: unknown): boolean {
  return typeof state === "object" && state !== null && (state as Record<string, unknown>)[MENU_HISTORY_KEY] === true;
}

function withMenuHistoryState(state: unknown): Record<string, unknown> {
  const base = typeof state === "object" && state !== null ? (state as Record<string, unknown>) : {};
  return { ...base, [MENU_HISTORY_KEY]: true };
}

const links = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "Spaces", ariaLabel: "Go to spaces", link: "#story" },
  { label: "About", ariaLabel: "Learn about Sthalam", link: "#about" },
  { label: "FAQ", ariaLabel: "View frequently asked questions", link: "#faq" },
  { label: "Contact", ariaLabel: "Book on WhatsApp", link: bookingHref() },
];

const socialLinks = [
  {
    label: "Instagram",
    href: site.instagramHref,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    href: bookingHref(),
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.5 8.5 0 0 1-12.3 7.6L3 20l.9-5.6A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.7 9.2c.2 2.1 1.8 3.8 3.9 4l1.2-1.2c.3-.3.7-.4 1-.2l1.3.6c.3.2.5.5.4.9-.1 1-.9 1.6-1.9 1.5-3.7-.3-6.6-3.2-6.9-6.9-.1-1 .5-1.8 1.5-1.9.4 0 .7.1.9.4l.6 1.3c.2.3.1.7-.2 1L8.7 9.2Z" />
      </svg>
    ),
  },
  {
    label: "Google Maps",
    href: site.mapHref,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
];

export function Chrome({ space }: { space?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const isHome = !space && (pathname === "/" || pathname === "");
  const [open, setOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const bookingBtnRef = useRef<HTMLButtonElement>(null);
  const toggleClosedRef = useRef<HTMLButtonElement>(null);
  const toggleOpenRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  const ignoreNextPopRef = useRef(false);
  const pendingNavRef = useRef<string | null>(null);

  const menuItems = links.map((l) => ({
    ...l,
    link: l.link === "/" ? "/" : isHome || l.link.startsWith("http") ? l.link : `/${l.link}`,
  }));

  const syncOpen = useCallback(
    (next: boolean, restoreFocus = false) => {
      if (openRef.current === next) return;
      openRef.current = next;
      setOpen(next);
      if (!next && restoreFocus) {
        requestAnimationFrame(() => toggleClosedRef.current?.focus());
      }
    },
    [],
  );

  useEffect(() => {
    const onPopState = () => {
      const marker = isMenuHistoryState(window.history.state);

      if (ignoreNextPopRef.current) {
        ignoreNextPopRef.current = false;
        if (!marker) {
          const href = pendingNavRef.current;
          pendingNavRef.current = null;
          if (href) {
            window.setTimeout(() => router.push(href), 0);
            return;
          }
          if (openRef.current) {
            window.history.pushState(withMenuHistoryState(window.history.state), "");
          }
          return;
        }
      }

      syncOpen(marker);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [syncOpen, router]);

  const openMenu = useCallback(() => {
    if (!isMenuHistoryState(window.history.state)) {
      window.history.pushState(withMenuHistoryState(window.history.state), "");
    }
    syncOpen(true);
  }, [syncOpen]);

  const closeMenu = useCallback(
    (restoreFocus = false) => {
      if (!openRef.current) return;
      syncOpen(false, restoreFocus);
      if (isMenuHistoryState(window.history.state)) {
        ignoreNextPopRef.current = true;
        window.history.back();
      }
    },
    [syncOpen],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu(true);
      }
    };
    const onDown = (e: Event) => {
      const target = e.target as Node;
      if (cardRef.current?.contains(target) || toggleOpenRef.current?.contains(target)) return;
      closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, closeMenu]);

  const handleInternalClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      closeMenu();
      return;
    }
    e.preventDefault();
    if (!openRef.current) {
      router.push(href);
      return;
    }
    if (isMenuHistoryState(window.history.state)) {
      pendingNavRef.current = href;
      closeMenu();
    } else {
      closeMenu();
      router.push(href);
    }
  };

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    requestAnimationFrame(() => bookingBtnRef.current?.focus());
  }, []);

  return (
    <>
      <header className={`masthead compact${space ? " detail" : ""}${open ? " is-menu-open" : ""}`}>
        <button
          ref={toggleClosedRef}
          type="button"
          className="sm-toggle masthead__closed-toggle"
          aria-expanded={open}
          aria-controls="sthalam-nav-card"
          aria-label="Open menu"
          tabIndex={open ? -1 : 0}
          aria-hidden={open}
          onClick={openMenu}
          style={{ color: "#ffffff" }}
        >
          <span className="sm-toggle-line" />
          <span className="sm-toggle-line" />
        </button>

        <Link
          href={isHome ? "#hero" : "/"}
          aria-label="Sthalam Studio Floors home"
          className="masthead-logo"
          aria-hidden={open}
          tabIndex={open ? -1 : 0}
        >
          <Image src="/logo/sthalam-on-brand.svg" alt={site.fullName} width={820} height={470} unoptimized preload />
        </Link>

        <div className="utilities" aria-hidden={open}>
          <button
            ref={bookingBtnRef}
            type="button"
            className="pill booking"
            onClick={() => setBookingOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={bookingOpen}
            aria-label={`Check availability for ${space ?? "a studio"}`}
            tabIndex={open ? -1 : 0}
          >
            Book now
            <span aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M3 13 13 3M3 3h10v10" />
              </svg>
            </span>
          </button>
        </div>

        <div className="nav-scrim" aria-hidden="true" onClick={() => closeMenu()} />

        <div ref={cardRef} id="sthalam-nav-card" className="nav-card" aria-hidden={!open}>
          <div className="nav-card__bar">
            <div className="nav-card__left">
              <button
                ref={toggleOpenRef}
                type="button"
                className="nav-card__toggle"
                aria-expanded={open}
                aria-controls="sthalam-nav-card"
                aria-label="Close menu"
                tabIndex={open ? 0 : -1}
                onClick={() => closeMenu(true)}
              >
                <span className="nav-card__line" />
                <span className="nav-card__line" />
              </button>
              <Link
                href={isHome ? "#hero" : "/"}
                className="nav-card__logo"
                aria-label="Sthalam Studio Floors home"
                tabIndex={open ? 0 : -1}
                onClick={(e) => handleInternalClick(e, isHome ? "#hero" : "/")}
              >
                <Image src="/logo/sthalam-ink.svg" alt={site.fullName} width={220} height={126} unoptimized />
              </Link>
            </div>
            <button
              type="button"
              className="nav-card__book"
              tabIndex={open ? 0 : -1}
              onClick={() => {
                closeMenu();
                setBookingOpen(true);
              }}
            >
              Book now <span aria-hidden="true">↗</span>
            </button>
          </div>

          <div className="nav-card__collapse">
            <div className="nav-card__collapse-inner">
              <nav className="nav-card__nav" aria-label="Main menu">
                <ul className="nav-card__list">
                  {menuItems.map((item, i) => {
                    const internal = item.link.startsWith("/") || item.link.startsWith("#");
                    const Comp = (internal ? Link : "a") as "a";
                    const externalProps = !internal ? { target: "_blank", rel: "noopener noreferrer" } : {};
                    return (
                      <li key={item.link + item.label} className="nav-card__item-wrap">
                        <Comp
                          className="nav-card__item"
                          href={item.link}
                          aria-label={item.ariaLabel || item.label}
                          tabIndex={open ? 0 : -1}
                          onClick={(e: MouseEvent<HTMLAnchorElement>) =>
                            internal ? handleInternalClick(e, item.link) : closeMenu()
                          }
                          style={{ transitionDelay: open ? `${0.14 + i * 0.045}s` : "0s" }}
                          {...externalProps}
                        >
                          {item.label}
                        </Comp>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="nav-card__socials">
                {socialLinks.map((s, i) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="nav-card__social"
                    aria-label={s.label}
                    tabIndex={open ? 0 : -1}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => closeMenu()}
                    style={{ transitionDelay: open ? `${0.14 + (links.length + i) * 0.045}s` : "0s" }}
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {bookingOpen && <BookingDialog presetSpace={space} onClose={closeBooking} />}
    </>
  );
}

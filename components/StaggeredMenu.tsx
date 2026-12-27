"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ElementType, type MouseEvent } from "react";

const MENU_HISTORY_KEY = "__staggeredMenuOpen";

function isMenuHistoryState(state: unknown): boolean {
  return typeof state === "object" && state !== null && (state as Record<string, unknown>)[MENU_HISTORY_KEY] === true;
}

function withMenuHistoryState(state: unknown): Record<string, unknown> {
  const base = typeof state === "object" && state !== null ? (state as Record<string, unknown>) : {};
  return { ...base, [MENU_HISTORY_KEY]: true };
}

export type StaggeredMenuItem = {
  label: string;
  ariaLabel?: string;
  link: string;
};

export type StaggeredMenuSocial = {
  label: string;
  link: string;
};

type Props = {
  position?: "left" | "right";
  items: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocial[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  changeMenuColorOnOpen?: boolean;
  colors?: [string, string] | string[];
  logoUrl?: string;
  accentColor?: string;
  className?: string;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
};

export default function StaggeredMenu({
  position = "right",
  items,
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  menuButtonColor = "#fff",
  openMenuButtonColor = "#fff",
  changeMenuColorOnOpen = true,
  colors = ["#B497CF", "#5227FF"],
  logoUrl,
  accentColor = "#ff6b6b",
  className = "",
  onMenuOpen,
  onMenuClose,
}: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const openRef = useRef(false);
  const ignoreNextPopRef = useRef(false);
  const pendingNavRef = useRef<string | null>(null);

  const syncOpen = useCallback(
    (next: boolean) => {
      if (openRef.current === next) return;
      openRef.current = next;
      setOpen(next);
      if (next) onMenuOpen?.();
      else onMenuClose?.();
    },
    [onMenuOpen, onMenuClose],
  );

  // Keep the menu state in sync with browser history so Back closes the menu
  // (and Forward re-opens it) using the normal open/close CSS transitions.
  useEffect(() => {
    const onPopState = () => {
      const marker = isMenuHistoryState(window.history.state);

      if (ignoreNextPopRef.current) {
        ignoreNextPopRef.current = false;
        if (!marker) {
          const href = pendingNavRef.current;
          pendingNavRef.current = null;
          if (href) {
            // Defer so Next's own popstate handling finishes before we navigate.
            window.setTimeout(() => router.push(href), 0);
            return;
          }
          if (openRef.current) {
            // Re-opened while the cleanup traversal was pending; claim a fresh entry.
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

  const closeMenu = useCallback(() => {
    if (!openRef.current) return;
    syncOpen(false);
    if (isMenuHistoryState(window.history.state)) {
      ignoreNextPopRef.current = true;
      window.history.back();
    }
  }, [syncOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    const onDown = (e: Event) => {
      if (!root.current?.contains(e.target as Node)) closeMenu();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, closeMenu]);

  const toggle = () => {
    if (openRef.current) closeMenu();
    else openMenu();
  };

  /**
   * Internal menu links close the menu first, which removes the menu's history
   * entry. The navigation runs once that popstate has settled so the history
   * stack stays clean (site page -> destination) and Back behaves as expected.
   */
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

  const sideStyle = position === "right" ? { right: 0 } : { left: 0 };

  return (
    <div ref={root} className={`sm-root ${open ? "is-open" : ""} ${className}`} data-position={position}>
      <button
        type="button"
        className="sm-toggle"
        aria-expanded={open}
        aria-controls="staggered-menu-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={toggle}
        style={{ color: open && changeMenuColorOnOpen ? openMenuButtonColor : menuButtonColor }}
      >
        <span className="sm-toggle-line" />
        <span className="sm-toggle-line" />
      </button>

      <div className="sm-panel-wrap" aria-hidden={!open} style={sideStyle}>
        <div className="sm-layers" aria-hidden="true">
          {colors.slice(0, 2).map((c, i) => (
            <span key={i} className="sm-layer" style={{ background: c, transitionDelay: open ? `${i * 0.06}s` : `${(1 - i) * 0.05}s` }} />
          ))}
        </div>
        <div id="staggered-menu-panel" className="sm-panel" style={{ transitionDelay: open ? "0.08s" : "0s" }}>
          <div className="sm-panel-inner">
            <div className="sm-panel-top">
              <Link href="/" className="sm-back" aria-label="Back to home" onClick={(e) => handleInternalClick(e, "/")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M19 12H5" />
                  <path d="m12 19-7-7 7-7" />
                </svg>
                <span>Back to home</span>
              </Link>
              {logoUrl ? (
                <div className="sm-logo">
                  <Image src={logoUrl} alt="Sthalam Studio Floors" width={260} height={150} unoptimized />
                </div>
              ) : null}
            </div>
            <nav className="sm-nav" aria-label="Main menu">
              <ul className="sm-list">
                {items.map((item, i) => {
                  const internal = item.link.startsWith("/") || item.link.startsWith("#");
                  const Comp = (internal ? Link : "a") as ElementType;
                  const externalProps = !internal ? { target: "_blank", rel: "noopener noreferrer" } : {};
                  return (
                    <li key={item.link + item.label} className="sm-item-wrap">
                      <Comp
                        className="sm-item"
                        href={item.link}
                        aria-label={item.ariaLabel || item.label}
                        onClick={(e: MouseEvent<HTMLAnchorElement>) =>
                          internal ? handleInternalClick(e, item.link) : closeMenu()
                        }
                        style={{ transitionDelay: open ? `${0.18 + i * 0.05}s` : "0s" }}
                        {...externalProps}
                      >
                        {displayItemNumbering && (
                          <span className="sm-num" style={{ color: accentColor }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        )}
                        <span className="sm-label">{item.label}</span>
                      </Comp>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {displaySocials && socialItems.length > 0 && (
              <div className="sm-socials">
                <p className="sm-socials-title" style={{ color: accentColor }}>Follow</p>
                <ul className="sm-socials-list">
                  {socialItems.map((s, i) => (
                    <li key={s.label} style={{ transitionDelay: open ? `${0.35 + i * 0.04}s` : "0s" }}>
                      <a className="sm-social" href={s.link} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

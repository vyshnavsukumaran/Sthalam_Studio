"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { BookingDialog } from "@/components/BookingDialog";
import StaggeredMenu from "@/components/StaggeredMenu";
import { bookingHref, site } from "@/data/content";

const links = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "Spaces", ariaLabel: "Go to spaces", link: "#story" },
  { label: "About", ariaLabel: "Learn about Sthalam", link: "#about" },
  { label: "FAQ", ariaLabel: "View frequently asked questions", link: "#faq" },
  { label: "Contact", ariaLabel: "Book on WhatsApp", link: bookingHref() },
];

const socialItems = [
  { label: "Instagram", link: site.instagramHref },
  { label: "WhatsApp", link: bookingHref() },
];

export function Chrome({ space }: { space?: string }) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const bookingBtnRef = useRef<HTMLButtonElement>(null);
  const menuItems = links.map((l) => ({
    ...l,
    link: l.link === "/" ? "/" : space ? `/${l.link}` : l.link,
  }));

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    requestAnimationFrame(() => bookingBtnRef.current?.focus());
  }, []);

  return (
    <>
      <header className={`masthead compact${space ? " detail" : ""}`}>
        <div className="masthead-menu">
          <StaggeredMenu
            position="left"
            items={menuItems}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#ffffff"
            openMenuButtonColor="#ffffff"
            changeMenuColorOnOpen={true}
            colors={["#0a3f52", "#125e78"]}
            logoUrl="/logo/sthalam-menu-logo-transparent.png"
            accentColor="#ffffff"
          />
        </div>
        <Link href={space ? "/" : "#hero"} aria-label="Sthalam Studio Floors home" className="masthead-logo">
          <Image src="/logo/sthalam-on-brand.svg" alt={site.fullName} width={820} height={470} unoptimized preload />
        </Link>
        <div className="utilities">
          <button
            ref={bookingBtnRef}
            type="button"
            className="pill booking"
            onClick={() => setBookingOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={bookingOpen}
            aria-label={`Check availability for ${space ?? "a studio"}`}
          >
            Book now
            <span aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M3 13 13 3M3 3h10v10" />
              </svg>
            </span>
          </button>
        </div>
      </header>

      {bookingOpen && <BookingDialog presetSpace={space} onClose={closeBooking} />}
    </>
  );
}

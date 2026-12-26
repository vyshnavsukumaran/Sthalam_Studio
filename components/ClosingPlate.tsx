import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { bookingHref, closing, site } from "@/data/content";

export function ClosingPlate({ space }: { space?: string }) {
  const booking = bookingHref(space);

  return (
    <footer id="book" className="contact">
      <h2>{space ? `Book ${space}` : "Make it your space"}</h2>
      <a className="pill solid book-link" href={booking} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />{closing.cta}
      </a>
      <p className="contact-copy">
        <a href={`tel:${site.whatsappNumber.replaceAll(" ", "")}`}>{site.whatsappNumber}</a>
        {" · "}<a className="contact-social" href={site.instagramHref} target="_blank" rel="noopener noreferrer">Instagram</a>
      </p>
      <Link className="footer-logo" href={space ? "/" : "#hero"}>
        <Image src="/logo/sthalam-on-brand.svg" alt="Sthalam Studio Floors home" width={820} height={470} unoptimized />
      </Link>
      <div className="footer-line">
        <a href={site.mapHref} target="_blank" rel="noopener noreferrer">{closing.address}</a>
        <span>{site.hours} · By appointment</span>
        <span>© {new Date().getFullYear()} {site.fullName}</span>
      </div>
    </footer>
  );
}

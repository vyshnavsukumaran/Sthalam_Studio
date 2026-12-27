import { site } from "@/data/content";

export type ExploreAspect = "16/10" | "4/3" | "3/4";
export type ExploreAlign = "left" | "center" | "right";

export interface ExploreItem {
  id: string;
  title: string;
  client: string;
  tagline: string;
  /** Video URL (.mp4 / .webm) or leave empty to render the high-res poster image cleanly */
  mediaSrc: string;
  poster: string;
  alt: string;
  aspect: ExploreAspect;
  align: ExploreAlign;
  /** Parallax speed multiplier (0.9 - 1.2) scrubbed via GSAP ScrollTrigger */
  speed: number;
  href: string;
}

const waEnquiry = (room: string) =>
  `${site.whatsappHref}?text=${encodeURIComponent(`Hi Sthalam, I would like to book ${room}.`)}`;

/**
 * Swap `mediaSrc` (e.g. "/media/my-clip.mp4") and `poster` per item to update cards.
 */
export const exploreItems: ExploreItem[] = [
  {
    id: "shooting-floor",
    title: "SHOOTING FLOOR",
    client: "Main Cyclorama",
    tagline: "Blacked-out stage & overhead grid",
    mediaSrc: "/media/hero-720.mp4",
    poster: "/media/spaces/shooting/shooting-yellow-backdrop.jpg",
    alt: "Sthalam blacked-out shooting floor with cyclorama backdrop and overhead studio lights",
    aspect: "16/10",
    align: "left",
    speed: 0.92,
    href: waEnquiry("Shooting Floor"),
  },
  {
    id: "terracotta-arch",
    title: "TERRACOTTA ARCH",
    client: "Podcast Studio",
    tagline: "3-cam Sony rig & tungsten halo",
    mediaSrc: "",
    poster: "/media/spaces/podcast/podcast-terracotta-arch.jpg",
    alt: "Podcast studio with glowing terracotta ribbed arch and slate armchairs",
    aspect: "3/4",
    align: "right",
    speed: 1.14,
    href: waEnquiry("Terracotta Arch Podcast Set"),
  },
  {
    id: "cyan-relief",
    title: "CYAN RELIEF BAY",
    client: "Editorial Podcast",
    tagline: "Sculpted plaster wall & cyan rim",
    mediaSrc: "",
    poster: "/media/spaces/podcast/podcast-teal-arch.jpg",
    alt: "Textured architectural relief arch washed in cyan rim lighting",
    aspect: "4/3",
    align: "center",
    speed: 0.9,
    href: waEnquiry("Cyan Relief Podcast Set"),
  },
  {
    id: "noir-crimson",
    title: "NOIR & CRIMSON",
    client: "Interview Room",
    tagline: "Matte black arch & crimson drape",
    mediaSrc: "",
    poster: "/media/spaces/podcast/podcast-crimson-roundtable.jpg",
    alt: "Matte black arch podcast bay framed by crimson drapes",
    aspect: "3/4",
    align: "left",
    speed: 1.16,
    href: waEnquiry("Noir & Crimson Set"),
  },
  {
    id: "prep-suite",
    title: "PRIVATE PREP SUITE",
    client: "Vanity & Styling",
    tagline: "Twin illuminated dressing stations",
    mediaSrc: "",
    poster: "/media/spaces/makeup/makeup-vanity.jpg",
    alt: "Illuminated vanity mirrors inside the private makeup and changing room",
    aspect: "4/3",
    align: "right",
    speed: 0.95,
    href: waEnquiry("Private Prep Suite"),
  },
  {
    id: "studio-motion",
    title: "FLOOR IN MOTION",
    client: "Vazhakkala, Kochi",
    tagline: "Floor, booth & prep under one roof",
    mediaSrc: "/media/hero-720.mp4",
    poster: "/media/hero-poster.jpg",
    alt: "Studio floor walkthrough inside Sthalam Vazhakkala",
    aspect: "16/10",
    align: "center",
    speed: 1.1,
    href: waEnquiry("Sthalam Studio Floors"),
  },
  {
    id: "amaran-godox-rig",
    title: "LIGHTING & MODIFIERS",
    client: "Included Kit",
    tagline: "Amaran 300C RGBs & Godox flashes",
    mediaSrc: "",
    poster: "/media/spaces/shooting/shooting-grey-backdrop.jpg",
    alt: "Overhead lighting rig and softboxes over the main shooting floor",
    aspect: "4/3",
    align: "left",
    speed: 0.91,
    href: waEnquiry("Full Lighting Package"),
  },
  {
    id: "podtrak-audio",
    title: "PODTRAK AUDIO RIG",
    client: "Zoom P8 & PodMics",
    tagline: "Four mics & operator assistance",
    mediaSrc: "",
    poster: "/media/spaces/podcast/podcast-mic-detail.jpg",
    alt: "Dual armchairs wired with broadcast microphones in the Sthalam podcast studio",
    aspect: "3/4",
    align: "right",
    speed: 1.18,
    href: waEnquiry("Multi-Cam Podcast Package"),
  },
];

export const site = {
  name: "Sthalam",
  fullName: "Sthalam Studio Floors",
  location: "Vazhakkala, Kochi",
  mapHref: "https://www.google.com/maps/search/?api=1&query=Sthalam+Studio+Floors+Vazhakkala+Kochi+Kerala",
  region: "Kerala, India",
  hours: "6 AM to 9 PM",
  whatsappNumber: "+91 79072 46109",
  whatsappHref: "https://wa.me/917907246109",
  instagramHref: "https://www.instagram.com/sthalamstudios/?hl=en",
  description:
    "A shooting floor and podcast studio in Vazhakkala, Kochi. Lights, backdrops, cameras and microphones included.",
};

export function bookingHref(space = "a studio booking") {
  const message = `Hi Sthalam, I'd like to check availability for ${space}.`;
  return `${site.whatsappHref}?text=${encodeURIComponent(message)}`;
}

export const bookingForm = {
  eyebrow: "Check availability",
  title: "Find your studio slot.",
  intro:
    "Choose a preferred time in Kochi. Sthalam will confirm the slot and final price on WhatsApp.",
  steps: [
    { id: "session", label: "Session" },
    { id: "slot", label: "Date & contact" },
  ],
  hours: { open: "06:00", close: "21:00" },
  defaults: {
    space: "Shooting Sthalam",
    shootType: "Photography",
    pkg: "Space only",
    duration: "2 hours",
  },
  spaces: [
    "Shooting Sthalam",
    "Podcast Sthalam",
    "Makeup Sthalam",
    "Full premises",
    "Not sure yet",
  ],
  shootTypes: ["Photography", "Podcast", "Video", "Product", "Reels", "Other"],
  packages: ["Space only", "1 camera", "2 cameras", "3 cameras", "Not sure yet"],
  durations: [
    "1 hour",
    "2 hours",
    "3 hours",
    "Half day (4–5 hours)",
    "Full day (6 AM – 9 PM)",
  ],
};

export const prologue = {
  marquee: "Sthalam · Studio Floors · ",
  subtitleLine1: "A shooting floor, multi-cam podcast studio,",
  subtitleLine2: "and quiet prep suite in Vazhakkala, Kochi",
  tag: "6 AM TO 9 PM · LIGHTS & GEAR INCLUDED",
  video: "/media/Sthalam_hero.mp4",
  videoMobile: "/media/hero-720.mp4",
  image: "/media/sthalam-hero-poster.jpg",
  alt: "Sthalam Studio Floors tour across the shooting floor and podcast studio",
  thumb: "/media/spaces/shooting/shooting-grey-backdrop.jpg",
  thumbAlt: "Sthalam Studio Floors grey seamless backdrop with strip lights, octabox and a styling stool",
};

export type RoomCategory = "all" | "floor" | "podcast" | "prep";

export interface RoomItem {
  id: string;
  index: string;
  category: Exclude<RoomCategory, "all">;
  categoryLabel: string;
  image: string;
  text: string;
  tagline: string;
  description: string;
  alt: string;
  featured?: boolean;
  metaRight: string;
  specs: string[];
}

export const roomsJourney = {
  eyebrow: "Vazhakkala, Kochi · Five working floors under one roof",
  displayHeading: "The rooms",
  body: "Every frame needs stillness before the shutter clicks. Walk straight from a blacked-out cyclorama floor into a three-camera podcast set, textured arch bays, and a quiet mirror-lit dressing room.",
  categories: [
    { key: "all" as const, label: "All spaces" },
    { key: "floor" as const, label: "Shooting floor" },
    { key: "podcast" as const, label: "Podcast sets" },
    { key: "prep" as const, label: "Prep suite" },
  ],
  photos: [
    {
      id: "shooting-floor",
      index: "01",
      category: "floor",
      categoryLabel: "Shooting floor",
      image: "/media/spaces/shooting/shooting-yellow-backdrop.jpg",
      text: "Blacked-out Shooting Floor",
      tagline: "Full-black walls, overhead grid lighting, and interchangeable backdrops.",
      description:
        "A dedicated cyclorama and backdrop floor wired with Amaran 300C RGB units, Godox QT600 strobes, and clean overhead rigging for fashion, product, and commercial video.",
      alt: "Blacked-out shooting floor with yellow cyclorama backdrop, styling stool and overhead studio lights",
      featured: true,
      metaRight: "Lights and modifiers included",
      specs: [
        "2 × Amaran 300C RGB lights + 2 × Godox QT600 flashes",
        "Octa 120, Octa 85, Genie 105 Beautybox and strip softboxes",
        "Generator backup supporting all in-house lighting for 30 minutes",
      ],
    },
    {
      id: "podcast-terracotta",
      index: "02",
      category: "podcast",
      categoryLabel: "Podcast set",
      image: "/media/spaces/podcast/podcast-terracotta-arch.jpg",
      text: "Terracotta Arch Studio",
      tagline: "Warm tungsten halo behind ribbed acoustic timber and plush armchairs.",
      description:
        "Built for multi-cam conversations and long-form video podcasts with three Sony A7M3 cameras, four Rode PodMics, and Zoom PodTrak P8 recording assistance included.",
      alt: "Podcast studio with a warm terracotta ribbed arch, two light-blue armchairs and a round coffee table",
      metaRight: "Three-camera audio-video rig",
      specs: [
        "3 × Sony A7M3 cameras with 55mm f/1.8, 85mm Batis, and 24-70mm Sigma lenses",
        "4 × Rode PodMic microphones + Zoom PodTrak P8 operator support",
        "Bi-colour KODAK V225 and Nantu 450 RGB set lights",
      ],
    },
    {
      id: "podcast-textured",
      index: "03",
      category: "podcast",
      categoryLabel: "Podcast set",
      image: "/media/spaces/podcast/podcast-teal-arch.jpg",
      text: "Cyan Relief Bay",
      tagline: "Sculpted plaster relief washed with cool cyan rim light.",
      description:
        "Textured architectural arch backdrop calibrated for creator interviews, tech commentary, and crisp color separation without external set dressing.",
      alt: "Podcast studio with a textured cyan-lit arch, brown leather armchairs and broadcast microphones",
      metaRight: "Acoustic walls and RGB wash",
      specs: [
        "Custom textured plaster arch with concealed halo channel lighting",
        "Acoustic carpeted floor and modular seating layout",
        "Ready to record within ten minutes of arrival",
      ],
    },
    {
      id: "podcast-cyan",
      index: "04",
      category: "podcast",
      categoryLabel: "Podcast set",
      image: "/media/spaces/podcast/podcast-crimson-roundtable.jpg",
      text: "Noir & Crimson Set",
      tagline: "Deep crimson and midnight-blue drapes around a round timber table.",
      description:
        "High-contrast interview bay balancing dark shadow falloff with warm accents, suited to founder documentaries, fireside dialogues, and acoustic sessions.",
      alt: "Podcast roundtable set with red and deep blue drapes, four broadcast microphones and tufted chairs",
      metaRight: "Controlled spill and contrast",
      specs: [
        "Matte obsidian arch with full-height crimson drapery",
        "Four-channel mic routing with overhead boom clearance",
        "Zero external street noise bleed during closed-door shoots",
      ],
    },
    {
      id: "changing-room",
      index: "05",
      category: "prep",
      categoryLabel: "Prep suite",
      image: "/media/spaces/makeup/makeup-vanity.jpg",
      text: "Private Prep Suite",
      tagline: "Illuminated twin vanity stations steps away from the main floor.",
      description:
        "Private air-conditioned makeup, hair, and wardrobe changing room designed so talent and stylists can prep comfortably between lighting setups.",
      alt: "Twin warm LED vanity mirrors and black styling chairs inside the private makeup and changing suite",
      metaRight: "Adjacent to shooting floor",
      specs: [
        "True-colour illuminated vanity mirrors and styling chairs",
        "Garment hanging space and dedicated power outlets",
        "Direct enclosed access between prep and main floor",
      ],
    },
  ] satisfies RoomItem[],
};

export type StudioSpaceSlug = "shooting" | "podcast" | "makeup";

export interface SpaceGalleryImage {
  src: string;
  title: string;
  subtitle: string;
  alt: string;
}

export interface StudioSpace {
  slug: StudioSpaceSlug;
  title: string;
  subtitle: string;
  coverImage: string;
  coverAlt: string;
  description: string;
  specs: string[];
  gallery: SpaceGalleryImage[];
}

export const studioSpaces: StudioSpace[] = [
  {
    slug: "shooting",
    title: "Shooting Sthalam",
    subtitle: "COMMERCIAL CYCLORAMA AND LIGHTING STAGE",
    coverImage: "/media/spaces/shooting/shooting-yellow-backdrop.jpg",
    coverAlt: "Shooting Sthalam blacked-out floor with yellow cyclorama backdrop and lighting modifiers",
    description:
      "Step into a spacious 610 sq. ft. L-shaped shooting floor with a generous 13-foot ceiling height, thoughtfully built for seamless commercial shoots, fashion editorials, music videos, and product photography. Featuring an integrated cyclorama wall, the space comes fully equipped with 6 continuous lights, 4 professional flashes, 13 color backdrop options, and curated props—making it a complete, versatile studio designed to bring any creative vision to life.",
    specs: [
      "2 × Amaran 300C RGB lights + 2 × Godox QT600 flashes",
      "Godox AD200 / SL200 / LC500R units included",
      "Godox Octa 120, Octa 85, and Genie 105 Beautybox",
      "Strip softboxes (35×160, 80×120, 60×90) & honeycomb snoot",
      "Harrison Bahubali stand, beauty dish, Tyfy spotlight mount",
      "Godox X2T Sony wireless trigger + 30-minute generator backup",
    ],
    gallery: [
      {
        src: "/media/spaces/shooting/shooting-yellow-backdrop.jpg",
        title: "Main Cyclorama",
        subtitle: "BLACKED-OUT STAGE, YELLOW CYCLORAMA & STROBES",
        alt: "Shooting Sthalam blacked-out floor with yellow cyclorama backdrop, styling stool and studio strobes",
      },
      {
        src: "/media/spaces/shooting/shooting-white-armchair.jpg",
        title: "White Cyclorama",
        subtitle: "SEAMLESS WHITE SWEEP & MAUVE ACCENT CHAIR",
        alt: "Shooting Sthalam seamless white cyclorama with a mauve armchair centered under warm wall lights",
      },
      {
        src: "/media/spaces/shooting/shooting-grey-backdrop.jpg",
        title: "Grey Backdrop",
        subtitle: "GREY SEAMLESS ROLL, STRIP LIGHTS & OCTABOX",
        alt: "Shooting Sthalam grey seamless backdrop with a styling stool, vertical strip lights and an octabox",
      },
    ],
  },
  {
    slug: "podcast",
    title: "Podcast Sthalam",
    subtitle: "MULTI-CAM VIDEO PODCAST STUDIO",
    coverImage: "/media/spaces/podcast/podcast-terracotta-arch.jpg",
    coverAlt: "Podcast Sthalam terracotta ribbed arch backdrop with twin armchairs and broadcast microphones",
    description:
      "Designed for creators who value both crisp acoustics and visual variety, our 350 sq. ft. podcast studio is a fully soundproofed, spacious area ready for interviews, video podcasts, and reels. It comes equipped with 4 studio lights and offers 7+ customizable setups along with multiple backdrop options, allowing you to effortlessly switch the look and feel of your content. With professional audio and multi-camera upgrades available on request, it is an all-in-one space tailored to elevate your production.",
    specs: [
      "3 × Sony A7M3 cameras on dedicated studio tripods",
      "2 × Sony 55mm f/1.8, 2 × 85mm Batis, Sigma 24-70mm DG DN II",
      "4 × Rode PodMic dynamic broadcast microphones",
      "Zoom PodTrak P8 recorder with on-site operator assistance",
      "2 × Nantu 450 RGB + 2 × KODAK V225 bi-colour softbox lights",
      "Three distinct set backdrops: Terracotta, Noir & Crimson, Cyan Relief",
    ],
    gallery: [
      {
        src: "/media/spaces/podcast/podcast-terracotta-arch.jpg",
        title: "Terracotta Arch",
        subtitle: "RIBBED TERRACOTTA ARCH, BLUE ARMCHAIRS & ROUND TABLE",
        alt: "Podcast Sthalam terracotta ribbed arch set with two light-blue armchairs, a round table and broadcast microphones",
      },
      {
        src: "/media/spaces/podcast/podcast-mauve-lounge.jpg",
        title: "Mauve Lounge",
        subtitle: "PLUM ARMCHAIRS, TALL PLANT & WARM FLOOR LAMP",
        alt: "Podcast Sthalam warm mauve lounge set with two plum armchairs, tall green plant, floor lamp and boom microphones",
      },
      {
        src: "/media/spaces/podcast/podcast-mauve-symmetrical.jpg",
        title: "Mauve Symmetry",
        subtitle: "FRAMED PRINTS, TWIN LAMPS & SYMMETRICAL SEATING",
        alt: "Symmetrical podcast set with two plum armchairs, twin tripod lamps, framed prints and a square side table",
      },
      {
        src: "/media/spaces/podcast/podcast-crimson-roundtable.jpg",
        title: "Crimson Roundtable",
        subtitle: "RED & MIDNIGHT-BLUE DRAPES, TIMBER TABLE & FOUR PODMICS",
        alt: "Podcast roundtable set with red and deep blue drapes, four microphone stands and tufted chairs",
      },
      {
        src: "/media/spaces/podcast/podcast-teal-arch.jpg",
        title: "Teal Arch Bay",
        subtitle: "TEXTURED CYAN ARCH, BROWN ARMCHAIRS & ROUND TABLE",
        alt: "Podcast studio with a sculpted cyan-lit arch, two brown leather armchairs and broadcast microphones",
      },
    ],
  },
  {
    slug: "makeup",
    title: "Makeup Sthalam",
    subtitle: "VANITY, HAIR AND WARDROBE SUITE",
    coverImage: "/media/spaces/makeup/makeup-suite.jpg",
    coverAlt: "Makeup Sthalam private dressing suite with twin illuminated vanity mirrors, styling chairs and a green velvet sofa",
    description:
      "Prepare comfortably in our spacious makeup room, thoughtfully designed to give artists and talent plenty of freedom and ease before stepping in front of the camera. Featuring two separate lighted vanity mirrors for clear, even facial lighting, the space also includes a dedicated changing area—making it a convenient, private spot for seamless styling and prep throughout your shoot.",
    specs: [
      "Twin illuminated vanity mirrors with balanced true-colour LEDs",
      "Dual hydraulic styling chairs and wide counter workspace",
      "Green velvet lounge seating for talent and crew",
      "Full-height wall mirror and changing area",
      "Air-conditioned suite with dedicated power outlets",
      "Direct enclosed access straight onto the main shooting floor",
    ],
    gallery: [
      {
        src: "/media/spaces/makeup/makeup-suite.jpg",
        title: "Suite Overview",
        subtitle: "TWIN WARM LED VANITY MIRRORS, STYLING CHAIRS & GREEN VELVET LOUNGE",
        alt: "Makeup Sthalam private dressing suite with twin illuminated vanity mirrors, two black styling chairs and a green velvet sofa",
      },
      {
        src: "/media/spaces/makeup/makeup-vanity.jpg",
        title: "Vanity Stations",
        subtitle: "TWIN ILLUMINATED VANITY MIRRORS & STYLING CHAIRS",
        alt: "Makeup Sthalam private dressing suite with twin illuminated vanity mirrors and two black styling chairs",
      },
      {
        src: "/media/spaces/makeup/makeup-lounge.jpg",
        title: "Vanity & Lounge",
        subtitle: "ILLUMINATED MIRROR, GREEN VELVET SOFA & PREP AREA",
        alt: "Pastel pink beauty prep suite with an illuminated vanity mirror, styling chair and green velvet lounge sofa",
      },
    ],
  },
];

export const studioReel = {
  items: studioSpaces.map((s) => ({
    slug: s.slug,
    title: s.title,
    subtitle: s.subtitle,
    image: s.coverImage,
    alt: s.coverAlt,
  })),
};

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  hasTrailer?: boolean;
}

const curatedHeroSources: Array<{
  slug: StudioSpaceSlug;
  galleryIndex: number;
  src?: string;
  alt?: string;
  hasTrailer?: boolean;
}> = [
  { slug: "shooting", galleryIndex: 0, hasTrailer: true },
  {
    slug: "podcast",
    galleryIndex: 0,
    src: "/media/hero/hero-lounge.jpg",
    alt: "Warm-toned podcast lounge at Sthalam with two rose upholstered armchairs, broadcast microphones and framed art",
  },
  { slug: "shooting", galleryIndex: 2 },
  { slug: "podcast", galleryIndex: 3 },
  { slug: "makeup", galleryIndex: 0 },
  { slug: "podcast", galleryIndex: 4 },
  { slug: "shooting", galleryIndex: 1 },
];

export const heroSlides: HeroSlide[] = curatedHeroSources.map((entry, idx) => {
  const space = studioSpaces.find((s) => s.slug === entry.slug)!;
  const photo = space.gallery[entry.galleryIndex]!;
  return {
    id: `${entry.slug}-${idx}`,
    src: entry.src ?? photo.src,
    alt: entry.alt ?? photo.alt,
    hasTrailer: entry.hasTrailer ?? true,
  };
});

export const heroContent = {
  badge: "STHALAM STUDIO FLOORS",
  title: "OUR SPACE YOUR VISION",
  trailerVideo: prologue.video,
  trailerVideoMobile: prologue.videoMobile,
  trailerPoster: prologue.image,
  trailerAlt: prologue.alt,
};

export const quote = {
  text: "Every great story begins with a place. Sthalam is where yours takes shape: a clean, open studio floor, ready for your lights, your camera and your crew. No clutter, no compromise, just space to create without limits. Rent it for a shoot, a reel, a launch or a session, and walk out with something you're proud of. You bring the vision. We hold the floor.",
};

export const packageOffer = {
  eyebrow: "Full-day studio booking",
  title: "Creator's Haven Package",
  body: "Experience the ease of a full-day shoot at STHALAM — from 6 AM to 9 PM, the entire premises are yours. Enjoy complete access to our shooting floor, podcast studio, and all available equipment, ready for use anywhere within the space. The podcast studio doubles as a cozy lounge, perfect for relaxing or accommodating a larger crew in comfort.",
  cta: "Book Creator's Haven",
};

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs = {
  eyebrow: "Questions & bookings",
  heading: "Before you call the crew.",
  intro: "Everything you need to know about our three studio floors, included kit, power backup, and timings in Vazhakkala, Kochi.",
  items: [
    {
      id: "spaces",
      question: "What spaces are available to book at Sthalam?",
      answer:
        "Sthalam offers three dedicated spaces under one roof in Vazhakkala, Kochi: Shooting Sthalam (blacked-out commercial cyclorama floor), Podcast Sthalam (three-camera multi-set podcast studio), and Makeup Sthalam (private air-conditioned vanity, hair, and wardrobe suite).",
    },
    {
      id: "included-gear",
      question: "Are lighting, cameras, and microphones included?",
      answer:
        "Yes. Shooting Sthalam includes Amaran 300C RGB lights, Godox QT600 flashes, softboxes, modifiers, and a Sony wireless trigger. Podcast Sthalam includes three Sony A7M3 cameras, prime and zoom lenses, four Rode PodMics, and Zoom PodTrak P8 recording assistance.",
    },
    {
      id: "timings-booking",
      question: "What are your studio hours and how do I reserve a slot?",
      answer:
        "The studio operates from 6 AM to 9 PM strictly by prior booking. Message us on WhatsApp at +91 79072 46109 with your preferred date, shoot hours, and selected space before finalizing your schedule.",
    },
    {
      id: "power-backup",
      question: "Do you have generator backup during power interruptions?",
      answer:
        "Yes. Our generator backup supports all in-house studio lighting and equipment for up to 30 minutes. If your production brings heavy external lights, please arrange dedicated backup for that rig.",
    },
    {
      id: "outside-gear",
      question: "Can we bring our own cameras, lenses, or props?",
      answer:
        "Of course. You are welcome to bring additional cameras, modifiers, or set props onto the floor. Any outside hired equipment remains your crew's responsibility during the session.",
    },
    {
      id: "backdrops-overtime",
      question: "How do paper backdrops and sessions longer than four hours work?",
      answer:
        "Acrylic backdrop sheets are included with floor bookings, while freshly cut seamless paper rolls are billed per foot. Sessions running beyond four hours carry a cleaning and utilities fee scaled to crew size.",
    },
    {
      id: "prep-amenities",
      question: "Is there a private makeup room and refreshments on site?",
      answer:
        "Yes. Makeup Sthalam connects directly to the main shooting floor with twin illuminated vanity mirrors, dual styling chairs, velvet lounge seating, and dedicated power outlets. Tea and coffee are available via our on-site vending machine.",
    },
  ] satisfies FaqItem[],
};

export const closing = {
  headingLine1: "Make It",
  headingLine2: "Your Space",
  cta: "Book on WhatsApp",
  address: "Vazhakkala, Kochi · Kerala, India",
};

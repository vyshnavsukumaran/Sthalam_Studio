export const site = {
  name: "Sthalam",
  fullName: "Sthalam Studio Floors",
  location: "Vazhakkala, Kochi",
  region: "Kerala, India",
  hours: "6 AM to 9 PM",
  whatsappNumber: "+91 79072 46109",
  whatsappHref: "https://wa.me/917907246109",
  description:
    "A shooting floor and podcast studio in Vazhakkala, Kochi. Lights, backdrops, cameras and microphones included.",
};

export const prologue = {
  marquee: "Sthalam · Studio Floors · ",
  subtitleLine1: "A shooting floor, multi-cam podcast studio,",
  subtitleLine2: "and quiet prep suite in Vazhakkala, Kochi",
  tag: "6 AM TO 9 PM · LIGHTS & GEAR INCLUDED",
  video: "/media/Sthalam_hero.mp4",
  image: "/media/sthalam-hero-poster.jpg",
  alt: "Sthalam Studio Floors tour across the shooting floor and podcast studio",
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
      image: "/media/shooting-floor.webp",
      text: "Blacked-out Shooting Floor",
      tagline: "Full-black walls, overhead grid lighting, and interchangeable backdrops.",
      description:
        "A dedicated cyclorama and backdrop floor wired with Amaran 300C RGB units, Godox QT600 strobes, and clean overhead rigging for fashion, product, and commercial video.",
      alt: "Blacked-out shooting floor with yellow cyclorama backdrop and overhead studio lights",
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
      image: "/media/podcast-terracotta.webp",
      text: "Terracotta Arch Studio",
      tagline: "Warm tungsten halo behind ribbed acoustic timber and slate armchairs.",
      description:
        "Built for multi-cam conversations and long-form video podcasts with three Sony A7M3 cameras, four Rode PodMics, and Zoom PodTrak P8 recording assistance included.",
      alt: "Podcast studio with warm terracotta arch backdrop and slate armchairs",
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
      image: "/media/podcast-textured.webp",
      text: "Cyan Relief Bay",
      tagline: "Sculpted plaster relief washed with cool cyan rim light.",
      description:
        "Textured architectural arch backdrop calibrated for creator interviews, tech commentary, and crisp color separation without external set dressing.",
      alt: "Textured architectural relief arch lit in cyan",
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
      image: "/media/podcast-cyan.webp",
      text: "Noir & Crimson Set",
      tagline: "Matte black arch and deep crimson drapes for late-night mood.",
      description:
        "High-contrast interview bay balancing dark shadow falloff with warm accents, suited to founder documentaries, fireside dialogues, and acoustic sessions.",
      alt: "Podcast studio set with matte black arch and crimson drapes",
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
      image: "/media/changing-room.webp",
      text: "Private Prep Suite",
      tagline: "Illuminated twin vanity stations steps away from the main floor.",
      description:
        "Private air-conditioned makeup, hair, and wardrobe changing room designed so talent and stylists can prep comfortably between lighting setups.",
      alt: "Illuminated vanity mirrors inside the private makeup and changing suite",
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
    coverImage: "/media/spaces/shooting/shooting-01.jpg",
    coverAlt: "Shooting Sthalam blacked-out floor with yellow cyclorama backdrop and lighting modifiers",
    description:
      "A blacked-out cyclorama and backdrop floor wired for fashion lookbooks, product campaigns, and commercial video in Vazhakkala, Kochi. In-house Amaran RGB lights, Godox strobes, softboxes, and 30-minute generator backup are included.",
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
        src: "/media/spaces/shooting/shooting-01.jpg",
        title: "Main Cyclorama",
        subtitle: "BLACKED-OUT STAGE, OVERHEAD GRID & STROBES",
        alt: "Shooting Sthalam blacked-out floor with yellow cyclorama backdrop and overhead grid lighting",
      },
    ],
  },
  {
    slug: "podcast",
    title: "Podcast Sthalam",
    subtitle: "MULTI-CAM VIDEO PODCAST STUDIO",
    coverImage: "/media/spaces/podcast/podcast-01.jpg",
    coverAlt: "Podcast Sthalam terracotta ribbed arch backdrop with twin velvet armchairs and broadcast microphones",
    description:
      "A three-camera interview and video podcast studio with interchangeable architectural arch backdrops: warm terracotta timber, matte obsidian & crimson drapes, and textured cyan relief. Three Sony A7M3 cameras, four Rode PodMics, and Zoom PodTrak P8 recording assistance come included.",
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
        src: "/media/spaces/podcast/podcast-01.jpg",
        title: "Terracotta Arch",
        subtitle: "TUNGSTEN HALO, RIBBED TIMBER & SLATE ARMCHAIRS",
        alt: "Podcast Sthalam terracotta ribbed arch set with twin armchairs",
      },
      {
        src: "/media/spaces/podcast/podcast-02.jpg",
        title: "Noir & Crimson",
        subtitle: "MATTE BLACK ARCH & CRIMSON VELVET DRAPES",
        alt: "Podcast Sthalam matte black arch set with crimson drapes and armchairs",
      },
      {
        src: "/media/spaces/podcast/podcast-03.jpg",
        title: "Cyan Relief",
        subtitle: "SCULPTED PLASTER ARCH WITH CYAN RIM LIGHT",
        alt: "Podcast Sthalam sculpted relief arch set lit in cyan",
      },
    ],
  },
  {
    slug: "makeup",
    title: "Makeup Sthalam",
    subtitle: "VANITY, HAIR AND WARDROBE SUITE",
    coverImage: "/media/spaces/makeup/makeup-01.jpg",
    coverAlt: "Makeup Sthalam private dressing suite with twin illuminated vanity mirrors and lounge sofa",
    description:
      "A private, air-conditioned hair, makeup, and wardrobe changing room right beside the shooting floor. Designed for calm artist prep between lighting changes without sharing main floor space.",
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
        src: "/media/spaces/makeup/makeup-01.jpg",
        title: "Suite Overview",
        subtitle: "TWIN VANITY MIRRORS & PRIVATE LOUNGE",
        alt: "Makeup Sthalam private dressing room overview with illuminated mirrors and sofa",
      },
      {
        src: "/media/spaces/makeup/makeup-02.jpg",
        title: "Vanity Stations",
        subtitle: "TRUE-COLOUR LED MIRRORS & STYLING CHAIRS",
        alt: "Makeup Sthalam front view of illuminated vanity mirrors and dual styling chairs",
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

export const quote = {
  text: "Every great story begins with a place. Sthalam is where yours takes shape: a clean, open studio floor, ready for your lights, your camera and your crew. No clutter, no compromise, just space to create without limits. Rent it for a shoot, a reel, a launch or a session, and walk out with something you're proud of. You bring the vision. We hold the floor.",
};

export const dossierTabs = [
  {
    key: "floor" as const,
    label: "Shooting floor",
    note: "Generator backup covers all in-house lights for 30 minutes.",
    items: [
      { name: "Amaran 300C RGB lights", value: "2" },
      { name: "Godox AD200 / SL200 / LC500R", value: "2 / 2 / 1" },
      { name: "Godox QT600 flash", value: "2" },
      { name: "Godox S30 spotlight", value: "1" },
      { name: "Godox Octa 120 / Octa 85", value: "2 / 1" },
      { name: "Genie 105 Beautybox", value: "2" },
      { name: "Godox grid softbox 35 x 160", value: "1" },
      { name: "Godox strip softbox 80 x 120", value: "1" },
      { name: "Godox strip softbox 60 x 90", value: "1" },
      { name: "Godox snoot with honeycomb", value: "1" },
      { name: "Harrison Bahubali stand", value: "1" },
      { name: "Beauty dish", value: "1" },
      { name: "Tyfy spotlight mount with patterns", value: "1" },
      { name: "Godox X2T wireless flash trigger (Sony)", value: "1" },
    ],
  },
  {
    key: "podcast" as const,
    label: "Podcast studio",
    note: "Recording assistance is included with the Zoom PodTrak P8.",
    items: [
      { name: "Sony A7M3 cameras", value: "3" },
      { name: "Sony 55mm f/1.8 lens", value: "2" },
      { name: "85mm Batis lens", value: "2" },
      { name: "Sigma 24-70mm DG DN II lens", value: "1" },
      { name: "Tripods", value: "3" },
      { name: "Nantu 450 RGB lights", value: "2" },
      { name: "KODAK V225 bi-colour lights with softbox", value: "2" },
      { name: "Rode PodMic", value: "4" },
      { name: "Zoom PodTrak P8 recorder", value: "1" },
    ],
  },
  {
    key: "terms" as const,
    label: "House terms",
    note: "Message us ahead if your shoot requires custom power or backdrops.",
    items: [
      { name: "Book ahead", value: "Prior bookings only; message before planning" },
      { name: "Handle the kit", value: "In-house gear and props are yours to use carefully" },
      { name: "Beyond four hours", value: "Cleaning and utilities fee applies; scales with crew size" },
      { name: "Outside equipment", value: "Extra hired gear remains your responsibility" },
      { name: "Tea and coffee", value: "Available from the on-site vending machine" },
      { name: "Power backup", value: "Covers in-house lights; heavy hired lights need own backup" },
      { name: "Paper and acrylic", value: "Acrylic sheets included; cut paper billed per foot" },
    ],
  },
];

export const closing = {
  headingLine1: "Make It",
  headingLine2: "Your Space",
  cta: "Book on WhatsApp",
  address: "Vazhakkala, Kochi · Kerala, India",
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

/**
 * Every word of copy on this site lives here, so it can be edited without
 * touching layout code. Anything still unknown is marked with a `[ ]` so it is
 * visible both in the source and, where appropriate, on the rendered page.
 */

/* -------------------------------------------------------------------------- */
/*  Lanes                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * The three lanes are the organising spine of the whole site: a generalist is
 * only credible if each lane is legible on its own. The same three ids tag
 * services, projects and blog posts, and drive the filters on /projects.
 */
export type LaneId = "build" | "design" | "support";

export type Lane = {
  id: LaneId;
  label: string;
  title: string;
  blurb: string;
  href: string;
};

export const lanes: Lane[] = [
  {
    id: "build",
    label: "Build",
    title: "Software development",
    blurb:
      "Web and mobile products, front to back — React and Next.js, Laravel and Node, Flutter on Firebase.",
    href: "/projects",
  },
  {
    id: "design",
    label: "Design",
    title: "UI/UX & graphic design",
    blurb:
      "Interfaces, brand marks and campaign work in Figma, the Adobe tools, Canva and Blender.",
    href: "/design",
  },
  {
    id: "support",
    label: "Support",
    title: "Virtual assistance",
    blurb:
      "Customer support, social media, email and calendar, data entry — the work that keeps a day running.",
    href: "/services/virtual-assistance",
  },
];

/* -------------------------------------------------------------------------- */
/*  Hero + About                                                               */
/* -------------------------------------------------------------------------- */

export const hero = {
  eyebrow: "Hi, I'm",
  name: ["Jaime", "Yee II"],
  role: "IT Student · Developer & Designer · Virtual Assistant",
  subhead:
    "I build and design digital products — and I keep the day-to-day work behind them running, from customer support to social media to data entry. Whatever the job needs, I can build it, design it, or handle it.",
  /*
    The hero figure is a *cut-out* portrait — a PNG with the background removed —
    standing in front of the nameplate, with the name drawn behind it so the two
    read as one composition rather than a photo parked beside a heading.

    Set `portraitSrc` back to "" at any time and the hero falls back to a
    silhouette stand-in with the identical footprint — useful while swapping the
    photo, since the layout will not shift either way.
  */
  portraitSrc: "/portrait.png",
  portraitAlt:
    "Jaime Yee II, wearing glasses and a blue and white polo shirt, arms folded with one hand raised to his face.",
  portraitLabel: "[ ] Cut-out portrait — background-removed PNG",
  /*
    Intrinsic size of the cut-out. Only the ratio is used — to reserve the slot
    and prevent layout shift — so it need only match the real file's proportions.
    The file in place is 908x1024.
  */
  portraitWidth: 908,
  portraitHeight: 1024,
};

export const about = {
  heading: "A bit about me",
  paragraphs: [
    "I'm a 4th-year BS Information Technology student at Urdaneta City University, graduating in 2027. My work covers three lanes: building software, designing how it looks and feels, and doing the hands-on support work that keeps a business or organization running day to day.",
    "On the development side, I work across web and mobile: React and Next.js on the frontend, Laravel and Node.js on the backend, and Flutter/Dart for mobile apps backed by Firebase. On the design side, I do UI/UX, branding, and graphic design in Figma, Photoshop, Illustrator, and Canva, plus some 3D work in Blender. And on the support side, I've handled customer support, social media management, email management, and data entry for real clients and organizations — the kind of reliable, detail-heavy work a Virtual Assistant role is built on.",
    "Outside of coursework, I'm Public Relations Officer for the Junior Information Technology Society (JITS) and an elected Sangguniang Kabataan (SK) Councilor — both roles built around communication, coordination, and follow-through, which carries directly into VA work. I also have a background in film, including a Best Director win at the Orata Film Festival, which shows up in how I think about pacing and storytelling — on screen, in a UI, and in how I write for social media.",
  ],
};

export type Stat = { value: string; detail: string };

export const stats: Stat[] = [
  {
    value: "Two-time competitor",
    detail: "13th & 14th IT Olympics, Computer Network Category",
  },
  { value: "Best Director", detail: "Orata Film Festival" },
  {
    value: "Public Relations Officer",
    detail: "Junior Information Technology Society (JITS)",
  },
  {
    value: "Elected Councilor",
    detail: "Sangguniang Kabataan (SK), since 2023",
  },
];

/* -------------------------------------------------------------------------- */
/*  Achievements                                                               */
/* -------------------------------------------------------------------------- */

export type Achievement = {
  title: string;
  detail: string;
  year?: string;
  /** Shown on the homepage. The full list is on /experience. */
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    title: "13th IT Olympics",
    featured: true,
    detail: "Computer Network Category — national-level competitor",
  },
  {
    title: "14th IT Olympics",
    featured: true,
    detail: "Computer Network Category — national-level competitor",
  },
  {
    title: "Champion, Tarpaulin Making",
    featured: true,
    detail: "Cluster VI Technolympics",
    year: "2023",
  },
  {
    title: "2nd Place, Tarpaulin Making",
    detail: "Division Technolympics",
    year: "2023",
  },
  {
    title: "With High Honors",
    featured: true,
    detail: "Grade 12, ICT Strand",
    year: "S.Y. 2022–2023",
  },
  {
    title: "Best in Research",
    detail: "Grade 12, ICT Strand",
    year: "S.Y. 2022–2023",
  },
  {
    title: "Best in Work Immersion",
    detail: "Grade 12, ICT Strand",
    year: "S.Y. 2022–2023",
  },
  {
    title: "Best in TVL-ICT",
    detail: "Grade 12, ICT Strand",
    year: "S.Y. 2022–2023",
  },
  {
    title: "Students' Leadership Course",
    detail: "UCU Academy — Certificate of Completion",
  },
];

/* -------------------------------------------------------------------------- */
/*  Skills                                                                     */
/* -------------------------------------------------------------------------- */

export type SkillGroup = { group: string; lane: LaneId | "all"; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    group: "Languages",
    lane: "build",
    items: ["TypeScript", "JavaScript", "Python", "Java", "C++", "PHP", "Dart", "SQL"],
  },
  {
    group: "Web development",
    lane: "build",
    items: ["React", "Next.js", "Vite", "Tailwind CSS", "Laravel", "Node.js", "REST APIs"],
  },
  {
    group: "Mobile development",
    lane: "build",
    items: ["Flutter", "React Native", "Expo"],
  },
  {
    group: "Backend, cloud & data",
    lane: "build",
    items: ["Firebase", "MySQL", "Cloudflare", "Google APIs"],
  },
  {
    group: "UI/UX & graphic design",
    lane: "design",
    items: [
      "Figma",
      "Photoshop",
      "Illustrator",
      "Canva",
      "Blender (3D)",
      "Wireframing & prototyping",
    ],
  },
  {
    group: "Virtual assistance & support",
    lane: "support",
    items: [
      "Customer support",
      "Social media management",
      "Email management",
      "Data entry",
      "Scheduling",
      "General admin",
    ],
  },
  {
    group: "Also",
    lane: "all",
    items: [
      "OpenCV & Python desktop apps (CustomTkinter)",
      "Video editing (CapCut)",
      "Photo editing",
      "Cisco Packet Tracer / networking",
      "Public speaking",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Services                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * NOTE: the brief referenced a separate copy-draft doc holding one paragraph per
 * service. That doc was not supplied, so these paragraphs describe the offering
 * itself and make no claims about clients, dates or results. Swap them for the
 * drafted copy verbatim when it is available.
 */
export type Service = {
  title: string;
  lane: LaneId;
  description: string;
};

export const services: Service[] = [
  {
    title: "Customer support",
    lane: "support",
    description:
      "First-line support over email, chat and social inboxes: answering questions, tracking issues until they are closed, and keeping the tone consistent with the brand. I write clear replies, escalate what I cannot resolve, and keep a record of what keeps coming up so it can be fixed at the source.",
  },
  {
    title: "Social media management",
    lane: "support",
    description:
      "Planning, scheduling and publishing posts, writing captions, and staying on top of comments and messages. My film background shows up here: I think about pacing and sequence, not just individual posts, so a feed reads as a run of related beats instead of scattered uploads.",
  },
  {
    title: "Data entry",
    lane: "support",
    description:
      "Accurate, structured entry and clean-up of records, spreadsheets and databases — deduping, normalising formats, and flagging the rows that do not add up rather than quietly passing them through. Detail-heavy work that has to be right the first time.",
  },
  {
    title: "Email & calendar management",
    lane: "support",
    description:
      "Inbox triage, drafted replies, and filters and labels that hold up over time, plus scheduling and reminders so nothing slips. The goal is that you open your inbox and only see what actually needs you.",
  },
  {
    title: "Mobile app UI/UX",
    lane: "design",
    description:
      "End-to-end app interface work — flows, wireframes and high-fidelity screens in Figma, drawn with the constraints of a real Flutter or React Native build in mind, because I am often the one building it too.",
  },
  {
    title: "Web design & development",
    lane: "build",
    description:
      "Responsive marketing sites, dashboards and web apps, designed and then actually shipped: React and Next.js on the front, Laravel or Node behind it, with the accessibility and performance basics handled rather than bolted on later.",
  },
  {
    title: "Logo & brand design",
    lane: "design",
    description:
      "Logos, wordmarks and the small system around them — colour, type, and the alternate lockups you need the moment a mark has to sit on a dark background, a sticker, or an app icon.",
  },
  {
    title: "3D & layout design",
    lane: "design",
    description:
      "Blender renders and product mockups for when a flat graphic will not carry the idea, plus print and publication layout — programs, certificates, spreads and infographics set for real output.",
  },
  {
    title: "Campaign & poster design",
    lane: "design",
    description:
      "Event posters, tarpaulins and campaign sets built to be read across a room and to hold together as a series — the format I have competed in and won at, at cluster and division level.",
  },
];

/** One page per lane, at /services/<slug>. */
export type ServicePage = {
  slug: string;
  lane: LaneId;
  title: string;
  description: string;
  /** Preselects the contact form. Matches an `id` in contact-form.tsx. */
  topic: "developer" | "design" | "va";
  cta: string;
};

export const servicePages: ServicePage[] = [
  {
    slug: "development",
    lane: "build",
    title: "Development",
    description:
      "Web and mobile products, front to back: React and Next.js, Laravel and Node, Flutter on Firebase.",
    topic: "developer",
    cta: "Talk about a build",
  },
  {
    slug: "design",
    lane: "design",
    title: "Design",
    description:
      "App interfaces, logos, print layout and campaign posters, made in Figma, Photoshop, Illustrator, Canva and Blender.",
    topic: "design",
    cta: "Request design work",
  },
  {
    slug: "virtual-assistance",
    lane: "support",
    title: "Virtual assistance",
    description:
      "Customer support, social media, email and calendar, and data entry: the day-to-day work that keeps a business or organization running.",
    topic: "va",
    cta: "Ask about availability",
  },
];

/* -------------------------------------------------------------------------- */
/*  Experience                                                                 */
/* -------------------------------------------------------------------------- */

export type Role = {
  title: string;
  org: string;
  period: string;
  lane: LaneId;
  points: string[];
};

export const experience: Role[] = [
  {
    title: "Virtual Assistant (Freelance)",
    org: "Nexus Digital Management",
    period: "Jan 2023 – Dec 2023",
    lane: "support",
    points: [
      "Handled daily social media, email, and data entry for freelance clients.",
      "Managed support channels for three accounts, keeping response times under two hours and ensuring accurate record-keeping.",
    ],
  },
  {
    title: "Graphic Designer (Freelance)",
    org: "Independent",
    period: "Since Grade 12",
    lane: "design",
    points: [
      "Designed logos, posters, and layouts for local clients and school organizations.",
      "Created branding and marketing materials for local businesses like Coftea Umingan.",
    ],
  },
  {
    title: "Public Relations Officer",
    org: "Junior Information Technology Society (JITS)",
    period: "August 2025 – present",
    lane: "support",
    points: [
      "Handles announcements, event promotion, and communication between the org and its members.",
      "Coordinates with officers on scheduling and follow-through for org activities.",
    ],
  },
  {
    title: "Elected Councilor",
    org: "Sangguniang Kabataan (SK)",
    period: "Since August 2023",
    lane: "support",
    points: [
      "Elected youth council role covering community coordination, communication, and programme follow-through.",
    ],
  },
];

export type Certification = {
  title: string;
  org: string;
  detail: string;
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: "IAS SUMMIT 2.0 - Empowering Future-Ready Professionals through Cyber Resilience and Ethical Information Assurance",
    org: "Urdaneta City University",
    detail: "Certificate of Participation",
    href: "/certificates/ias-summit-2026.pdf",
  },
  {
    title: "Students' Leadership Course",
    org: "UCU Academy",
    detail: "Certificate of Completion",
  },
];

export const education = {
  degree: "BS Information Technology",
  school: "Urdaneta City University",
  period: "4th year · graduating 2027",
  note: "With High Honors — Grade 12, ICT Strand (S.Y. 2022–2023)",
};

/* -------------------------------------------------------------------------- */
/*  Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type ProjectLink = { label: string; href: string };

/** A silent looping clip. Paths are under /public. */
export type ProjectVideoSource = {
  mp4: string;
  /** Offered first when present, because it is usually the smaller file. */
  webm?: string;
  /** Shown before playback, and instead of it for reduced motion. */
  poster: string;
  /** Describes what the clip shows, for screen readers. */
  alt: string;
};

export type Platform = "Web" | "Mobile" | "Desktop";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  lane: LaneId;
  status: "Shipped" | "In progress" | "Concept";
  featured: boolean;
  imageLabel: string;
  imageRatio: string;
  highlights?: string[];
  links: ProjectLink[];
  /** What it runs on. Drives the filters on /projects. */
  platforms: Platform[];
  /** Slugs of gallery pieces made for this project (see `designSlug`). */
  designs?: string[];
  /** Slug of the blog post about it. */
  post?: string;
  /** A still, used when there is no video or animation. */
  image?: { src: string; alt: string };
  /** Optional Lottie animation JSON file path to use instead of image. */
  lottieSrc?: string;
  /** Optional looping video. Takes priority over `lottieSrc`. */
  video?: ProjectVideoSource;
};

export const projects: Project[] = [
  {
    slug: "i-peso",
    platforms: ["Web", "Mobile"],
    designs: ["ipeso-app-icon"],
    post: "building-i-peso-capstone",
    title: "i-PESO: Smart Employment System",
    summary:
      "My main capstone project: a multi-platform system digitizing and improving PESO Urdaneta's employment and recruitment processes.",
    description:
      "A comprehensive smart employment system designed specifically for Urdaneta City. Currently in active development, this capstone project bridges the gap between local job seekers, employers, and the local government. The system spans three platforms: a React web frontend, a React Native mobile app, and a Laravel backend. Key features being built include AI-based job matching, an ATS/Kanban recruitment flow, automated DOLE reports, a Hybrid Job Fair QR system, and deep labor market analytics.",
    stack: ["React", "Vite", "Laravel", "MySQL", "React Native", "Expo"],
    lane: "build",
    status: "In progress",
    featured: true,
    imageLabel: "i-PESO — product loop",
    imageRatio: "16/10",
    video: {
      mp4: "/projects/ipeso-loop.mp4",
      webm: "/projects/ipeso-loop.webm",
      poster: "/projects/ipeso-poster.jpg",
      alt:
        "Looping tour of i-PESO: a map of nearby jobs, a 72% match on a mobile application, a QR pass being scanned for a job fair, and the PESO analytics dashboard.",
    },
    highlights: [
      "AI/skill-based job matching and ATS/Kanban recruitment",
      "React + Vite frontend, React Native mobile app, Laravel backend",
      "Hybrid Job Fair QR system and automated DOLE reporting",
    ],
    links: [{ label: "Visit i-PESO", href: "https://ipeso.website" }],
  },
  {
    slug: "barangay-calbueg-ims",
    platforms: ["Web"],
    title: "Barangay Calbueg Information Management System",
    summary:
      "A civic records system with eight role-based dashboards, built around one barangay's real workflow.",
    description:
      "A full-stack information system for barangay operations. Eight separate role-based dashboards — Captain, Secretary, Treasurer, Kagawad, SK, Health, Tanod, and a resident portal — each scoped to what that role actually does: resident and household records, document requests and issuance, incident and blotter reports, health and medicine tracking, financial transactions, project monitoring, and announcements.",
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "Bootstrap"],
    lane: "build",
    status: "Shipped",
    featured: true,
    imageLabel: "Barangay IMS — role dashboards loop",
    imageRatio: "16/10",
    video: {
      mp4: "/projects/ibmis-loop.mp4",
      webm: "/projects/ibmis-loop.webm",
      poster: "/projects/ibmis-poster.jpg",
      alt:
        "Looping tour of the Barangay Calbueg system using sample data: the Captain dashboard, dashboards for the Secretary, Health, Treasurer, Kagawad and SK roles, and a barangay clearance request moving from pending to completed.",
    },
    highlights: [
      "Eight role-scoped dashboards behind one auth system",
      "Document requests, issuance and blotter reports end to end",
      "Health, medicine, finance and project monitoring modules",
    ],
    links: [],
  },
  {
    slug: "automated-event-photobooth",
    platforms: ["Desktop"],
    designs: ["freshmen-funfest-photobooth"],
    title: "Automated Event Photobooth System",
    summary:
      "A dual-screen photobooth that shoots, brands, uploads and hands back a QR code — offline-tolerant by design.",
    description:
      "A Python desktop application that runs a live event photobooth across two screens at once: an operator console and a guest-facing display. It captures a three-photo sequence automatically, composites the results onto a branded layout, syncs to the cloud through a retry queue that survives a dropped connection, and returns the finished set to the guest as a QR code. Layout and branding are driven by a JSON config, so a new event is a config change rather than a code change.",
    stack: ["Python", "OpenCV", "CustomTkinter", "Cloudflare R2", "Google Drive API"],
    lane: "build",
    status: "Shipped",
    featured: true,
    imageLabel: "Photobooth — capture sequence loop",
    imageRatio: "16/10",
    video: {
      mp4: "/projects/photobooth-loop.mp4",
      webm: "/projects/photobooth-loop.webm",
      poster: "/projects/photobooth-poster.jpg",
      alt:
        "Looping demo of the photobooth using a panther mascot: a countdown on the operator and guest screens, three automatic shots, a branded photo strip, and a QR code that sends the strip to a phone.",
    },
    highlights: [
      "Dual-screen operator console and guest display",
      "Offline-first cloud sync with a retry queue",
      "Instant QR-code delivery, JSON-configurable branding",
    ],
    links: [],
  },
  {
    slug: "petsy",
    platforms: ["Mobile"],
    designs: ["petsy-hero", "petsy-how-it-works", "petsy-why", "petsy-icon-gradient", "petsy-icon-light"],
    post: "building-petsy-flutter-firebase",
    title: "Petsy",
    summary:
      "An e-commerce app for pet products, with a customer storefront and an admin dashboard in one Flutter codebase.",
    description:
      "A Flutter and Firebase e-commerce app for pet products. It ships two experiences from one codebase: a customer-facing storefront for browsing and ordering, and an admin dashboard for managing the catalogue. Along the way it grew a reusable multi-source image component that resolves network, asset, and uploaded images through a single interface — the kind of small primitive that quietly removes a whole class of bugs.",
    stack: ["Flutter", "Dart", "Firebase"],
    lane: "build",
    status: "Shipped",
    featured: true,
    imageLabel: "[ ] Petsy — storefront and admin dashboard screens",
    imageRatio: "16/10",
    highlights: [
      "Customer storefront and admin dashboard in one codebase",
      "Firebase-backed catalogue and orders",
      "Reusable multi-source image component",
    ],
    lottieSrc: "/petsy.lottie",
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/218837781/Petsy-Application",
      },
      // [ ] Paste the GitHub Pages URL for the Petsy landing page between the quotes
      // below and the "View live" button appears on its own.
      { label: "View live", href: "" },
    ],
  },
  {
    slug: "captura",
    platforms: ["Mobile"],
    designs: ["captura-onboarding-welcome", "captura-onboarding-features", "captura-mark"],
    post: "designing-captura-booking-flow",
    title: "Captura",
    summary:
      "A booking app for photography and videography services, built around how a shoot actually gets booked.",
    description:
      "A Flutter and Firebase booking app for photography and videography services: portfolio browsing, package selection, a booking flow, and contact. The work went into the order of that flow — portfolio first, because clients decide on the work before they care about the price list.",
    stack: ["Flutter", "Dart", "Firebase"],
    lane: "build",
    status: "Shipped",
    featured: true,
    imageLabel: "[ ] Captura — booking flow screens",
    imageRatio: "16/10",
    highlights: [
      "Portfolio browsing, packages, booking flow and contact",
      "Splash-screen pattern reused in this site's intro",
    ],
    lottieSrc: "/captura.lottie",
    // [ ] Paste the repository or live build link here to reveal the button.
    links: [{ label: "View repository", href: "" }],
  },
  {
    slug: "web-dev-yee",
    platforms: ["Web"],
    title: "WEB-DEV-YEE — Design Portfolio Showcase",
    summary:
      "A multi-page portfolio built from scratch — and the source material for this site's design gallery.",
    description:
      "A hand-built, multi-page portfolio organised into design galleries by category, written in plain HTML, CSS, and JavaScript for a school project. Its large condensed nameplate is where this site's Anton hero treatment comes from, and its galleries are the source material for the design section here.",
    stack: ["HTML", "CSS", "JavaScript"],
    lane: "design",
    status: "Shipped",
    featured: false,
    imageLabel: "WEB-DEV-YEE — homepage",
    image: {
      src: "/projects/web-dev-yee.jpg",
      alt:
        "WEB-DEV-YEE homepage: Jaime's cut-out portrait in front of his name in large navy letters, on pale green with a blue wave, above the words “I am a web designer”.",
    },
    imageRatio: "16/10",
    links: [{ label: "See the gallery", href: "/design" }],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

/* -------------------------------------------------------------------------- */
/*  Design gallery                                                             */
/* -------------------------------------------------------------------------- */

export type DesignItem = {
  /**
   * The caption under the tile. A leading "[ ]" marks a slot still waiting on
   * its asset. Those slots are a to-do list for this file only: visitors never
   * see them, because `designCategories` leaves out anything without a `src`.
   */
  label: string;
  /** CSS aspect-ratio of the slot, e.g. "5/6", "3/2". */
  ratio: string;
  /** Path under /public. Without it the piece stays out of the gallery. */
  src?: string;
  /** Keeps a finished piece out of the gallery until it is fixed or cleared. */
  hidden?: boolean;
  /**
   * Screen-reader description, required whenever `src` is set: `label` is a
   * caption written for someone who can already see the piece, which makes it
   * the wrong text for someone who cannot.
   */
  alt?: string;
};

export type DesignCategory = {
  id: string;
  name: string;
  blurb: string;
  items: DesignItem[];
};

export const designIntro =
  "A selection of UI/UX, branding, and visual design work across categories — built in Figma, Photoshop, Illustrator, Canva, and Blender.";

const allDesignCategories: DesignCategory[] = [
  {
    id: "campaign",
    name: "Campaign Posters",
    blurb: "Event posters and tarpaulins built to be read across a room.",
    items: [
      /*
        SK 2023, Team Renz, Barangay Bantug — one campaign, so they lead the
        category and sit in reading order: the headline poster, the concept
        piece, the record, then the slate tarpaulin they all hung beside.
      */
      {
        label: "SK 2023 — candidate poster, Team Renz",
        ratio: "5/6",
        src: "/campaign/sk-2023/aspiring-kagawad.jpg",
        alt:
          "Campaign poster split on a diagonal between deep blue and cyan. A candidate in a blue Team Renz polo stands centre with arms crossed. The left side carries the Tagalog quote “Tara na't isulong ang magandang kinabukasan para sa kabataan”; the right stacks “aspiring”, “SK KAGAWAD” and the name “Jaime Yee”.",
      },
      {
        label: "SK 2023 — youth empowerment poster, built on a J–Y acrostic",
        ratio: "5/6",
        src: "/campaign/sk-2023/youth-empowerment.jpg",
        alt:
          "Campaign poster headed “Team Renz 2023”. The line “Joined to improve the Youth empowerment” is set so that an enlarged J and Y spell the candidate's initials. A blue name plate below reads “Jaime Yee II, Purok 3” next to the Barangay Bantug seal.",
      },
      {
        label: "SK 2023 — achievements poster",
        ratio: "5/6",
        src: "/campaign/sk-2023/achievements.jpg",
        alt:
          "Campaign poster titled “Achievements”, listing academic honours grouped by level — college, senior high, junior high, elementary, and trainings — in a column beside a cut-out photo of the candidate in a blue polo.",
      },
      {
        label: "SK 2023 — Team Renz slate tarpaulin",
        ratio: "3/2",
        src: "/campaign/sk-2023/team-renz-slate.jpg",
        alt:
          "Landscape campaign tarpaulin for Team Renz. Seven candidates in matching blue polos stand across a blue background, each with a name plate and the seat they are running for — one for SK Chairman, six for SK Kagawad — beneath an acrostic slogan spelling RENZ and a repeated “VOTE!” band along the bottom.",
      },
      {
        label: "Bantug Mobile Legends Tournament — event poster, 2023",
        ratio: "2/3",
        src: "/design/posters/bantug-ml-tournament.jpg",
        // Shows a private address and a personal account. The file is in
        // design-source/unpublished; blur those, move it back, drop `hidden`.
        hidden: true,
        alt:
          "Blue event poster for the Bantug Mobile Legends tournament on August 27, 2023. The organisers in matching blue polos stand above the game logo, flanked by game characters, with the schedule and the first to third place prizes set out below.",
      },
      {
        label: "SULAT — short film poster",
        ratio: "3/4",
        src: "/design/posters/sulat-short-film.jpg",
        alt:
          "Black film poster. A face emerges from repeated words including anxiety, grief, stress and trauma, while two hands below hold a paper bearing the title “SULAT”. The cast is listed at the top, with “Short film by Group 7” at the bottom.",
      },
      {
        label: "CofTea Umingan — delivery poster",
        ratio: "2/3",
        src: "/design/posters/coftea-delivery.jpg",
        alt:
          "Poster in warm gold and tan headed “CofTea Delivery”. A rider in an orange jacket sits on a teal scooter carrying a green delivery box, under a speech bubble reading “Order now!”, with the café’s contact details below.",
      },
      {
        label: "G.A Homemade Siomai-yan — tarpaulin",
        ratio: "3/2",
        src: "/design/posters/ga-siomai-tarpaulin.jpg",
        alt:
          "Landscape tarpaulin in red, orange and yellow. “G.A” in large gold brush letters sits above “Homemade Siomai-yan” in heavy orange capitals, with illustrated siomai on both sides and photos of steamed siomai, chili oil and toasted garlic along the bottom.",
      },
      { label: "[ ] Tarpaulin — Cluster VI Technolympics 2023 (Champion)", ratio: "3/4" },
      { label: "[ ] Tarpaulin — Division Technolympics 2023 (2nd Place)", ratio: "3/4" },
      { label: "[ ] JITS event poster", ratio: "3/4" },
      { label: "[ ] SK community announcement poster", ratio: "3/4" },
    ],
  },
  {
    id: "social",
    name: "Social Media Graphics",
    blurb: "Greetings, congratulations, and announcements made for the feed.",
    items: [
      {
        label: "JITS — congratulations graduates, Batch 2026",
        ratio: "2/1",
        src: "/design/social/jits-graduates-2026.jpg",
        alt:
          "Black and gold banner reading “Congratulations graduates”. Eight BS Information Technology graduates in academic dress stand in a row above the line “The JITS family is so proud of you all!”.",
      },
      {
        label: "JITS — IT Skills Olympics congratulations",
        ratio: "2/1",
        src: "/design/social/jits-it-skills-olympics.jpg",
        alt:
          "Blue banner headed “Congratulations!” with gold confetti. A large student delegation stands together holding a red Urdaneta City University flag above the IT Skills Olympics title.",
      },
      {
        label: "JITS — Happy Teachers’ Day",
        ratio: "2/1",
        src: "/design/social/jits-teachers-day.jpg",
        alt:
          "Light grey banner with “Happy Teachers Day” in brush script and bold capitals, above a group arrangement of faculty members in formal Filipino attire.",
      },
      {
        label: "JITS — Sports Festival 2026 medalists",
        ratio: "2/1",
        src: "/design/social/jits-sports-festival-2026.jpg",
        alt:
          "Dark banner with “Sports Festival Medalist 2026” in heavy white italics, split around a tall glass and gold trophy marked first runner-up. A faceted panther face fills the background.",
      },
      {
        label: "JITS — Bayanihan sa Unibersidad, Year 5",
        ratio: "2/1",
        src: "/design/social/jits-bayanihan-year-5.jpg",
        alt:
          "Banner for the campus clean-up drive “Bayanihan sa Unibersidad para sa Malinis na Pasilidad, Year 5”. The title sits on tilted black and white labels over a faded collage of students and staff cleaning the campus.",
      },
      {
        label: "JITS — member birthday greeting",
        ratio: "1/1",
        src: "/design/social/jits-birthday.jpg",
        alt:
          "Square birthday graphic. A student adjusting a pair of glasses appears in colour in front of three black-and-white portraits, above “Happy Birthday John Lorden” in gold.",
      },
      {
        label: "SK Barangay Bantug — educational assistance announcement",
        ratio: "2/1",
        src: "/design/social/sk-educational-assistance.jpg",
        // "Distribution" is misspelled in the artwork. The file is in
        // design-source/unpublished; re-export it, move it back, drop `hidden`.
        hidden: true,
        alt:
          "Blue banner from the Sangguniang Kabataan of Barangay Bantug. A gold panel announces the distribution of educational assistance over a collage of blue-tinted event photos.",
      },
    ],
  },
  {
    id: "web",
    name: "Web Design",
    blurb: "Page layouts and interface design for the browser.",
    items: [
      {
        label: "Petsy — landing page, hero",
        ratio: "1920/1692",
        src: "/design/web/petsy-hero.jpg",
        alt:
          "Petsy landing page hero headed “Petsy Meets Convenience”, with a hand holding a phone that shows the Petsy storefront above a green-to-navy panel.",
      },
      {
        label: "Petsy — landing page, how it works",
        ratio: "1920/1692",
        src: "/design/web/petsy-how-it-works.jpg",
        alt:
          "“How It Works” section of the Petsy landing page: three illustrated steps, explore and select, complete your order, and enjoy fast delivery, above a panel with app store badges.",
      },
      {
        label: "Petsy — landing page, why Petsy",
        ratio: "1920/1692",
        src: "/design/web/petsy-why.jpg",
        alt:
          "“Why Petsy?” section of the Petsy landing page: a navy “Discover. Enjoy. Shop.” block beside a green description, above angled phones showing the app’s screens.",
      },
      { label: "[ ] WEB-DEV-YEE — homepage layout", ratio: "16/10" },
      { label: "[ ] Barangay IMS — dashboard UI", ratio: "16/10" },
    ],
  },
  {
    id: "uiux",
    name: "UI/UX Design",
    blurb: "Flows, wireframes, and high-fidelity product screens.",
    items: [
      {
        label: "Captura — onboarding, welcome",
        ratio: "6/13",
        src: "/design/uiux/captura-onboarding-welcome.jpg",
        alt:
          "Mobile onboarding screen on deep blue headed “Welcome To Captura Studio”, with a camera in a circular frame, icons for photography, videography and packages, and a “Start Exploring” button.",
      },
      {
        label: "Captura — onboarding, features",
        ratio: "6/13",
        src: "/design/uiux/captura-onboarding-features.jpg",
        alt:
          "Mobile onboarding screen headed “Everything You Need”, with four sample photos, three feature cards for easy booking, expert team and quality guaranteed, and a “Get Started” button.",
      },
      { label: "[ ] Captura — booking flow screens", ratio: "4/5" },
      { label: "[ ] Petsy — storefront screens", ratio: "4/5" },
      { label: "[ ] Petsy — admin dashboard screens", ratio: "4/5" },
      { label: "[ ] Wireframe set — [ ] project name", ratio: "4/5" },
    ],
  },
  {
    id: "layout",
    name: "Layout Design",
    blurb: "Print and publication work set for real output.",
    items: [
      {
        label: "Bantug Mobile Legends Tournament — award certificate",
        ratio: "3/2",
        src: "/design/layout/bantug-ml-certificate.jpg",
        alt:
          "Landscape certificate of recognition for first place in the Barangay Bantug Mobile Legends tournament, set on blue with ornate gold corners and the game logo behind the text.",
      },
      {
        label: "UCU BSIT — lanyard design",
        ratio: "1414/2000",
        src: "/design/layout/ucu-bsit-lanyard.jpg",
        alt:
          "Navy lanyard with light blue circuit and chevron details, lettered “Urdaneta City University” on one strap and “Bachelor of Science in Information Technology, BSIT” on the other.",
      },
      {
        label: "Freshmen First-Week Funfest — photobooth strip layout",
        ratio: "9/16",
        src: "/design/layout/freshmen-funfest-photobooth.jpg",
        alt:
          "Tall photobooth strip in black, white and grey for the Freshmen First-Week Funfest. Three stacked frames hold a black panther mascot with a camera as sample photos, surrounded by comic bursts and pixel-art stickers, above the Junior Information Technology Society credit and “AY 2026-2027”.",
      },
      { label: "[ ] Publication spread — [ ] title", ratio: "4/3" },
      { label: "[ ] Infographic layout", ratio: "4/3" },
    ],
  },
  {
    id: "3d",
    name: "3D Design",
    blurb: "Blender renders and product mockups.",
    items: [
      { label: "[ ] Blender render — [ ] subject", ratio: "1/1" },
      { label: "[ ] Blender render — [ ] subject", ratio: "1/1" },
      { label: "[ ] Product mockup — [ ] subject", ratio: "1/1" },
    ],
  },
  {
    id: "logo",
    name: "Logo & Brand Design",
    blurb: "Marks, wordmarks, and the small systems around them.",
    items: [
      {
        label: "Kasti Fam Corporation — logo",
        ratio: "1/1",
        src: "/design/logos/kasti-fam.jpg",
        alt:
          "Kasti Fam Corporation logo: a large K and F in two greens, with a house roofline and window cut into the space between them, above the company name.",
      },
      {
        label: "Captura — brand mark",
        ratio: "1/1",
        src: "/design/logos/captura-mark.png",
        alt:
          "Captura brand mark: a letter C in silver and blue, shaped like a camera body around a glossy blue lens.",
      },
      {
        label: "BB monogram — logo",
        ratio: "1/1",
        src: "/design/logos/bb-monogram.png",
        alt:
          "Monogram of two overlapping block letter Bs, navy on the left and bright blue on the right, with a small pointed notch on the left edge.",
      },
      {
        label: "i-PESO — app icon",
        ratio: "1/1",
        src: "/design/logos/ipeso-app-icon.png",
        alt:
          "i-PESO app icon: a ring of three figures in blue, navy and yellow whose arms meet in a handshake, around a lowercase letter i, on a white rounded square.",
      },
      {
        label: "Dreamy Buko — logo",
        ratio: "1/1",
        src: "/design/logos/dreamy-buko.jpg",
        alt:
          "Round Dreamy Buko logo ringed with palm leaves, with a palm tree rising over the edge. “Buko” is set in yellow and green, its letter O drawn as a fresh coconut with a straw, above the line “The fresh ever”.",
      },
      { label: "[ ] Wordmark — [ ] client name", ratio: "1/1" },
      { label: "[ ] Brand mark exploration sheet", ratio: "1/1" },
    ],
  },
  {
    id: "petsy",
    name: "Petsy Branding",
    blurb: "The identity built alongside the Petsy app.",
    items: [
      { label: "[ ] Petsy logo — primary lockup", ratio: "1/1" },
      {
        label: "Petsy — icon, white on gradient",
        ratio: "1/1",
        src: "/design/petsy/petsy-icon-gradient.png",
        alt:
          "Round Petsy icon: a white paw print beside a white letter P, on a gradient from green to navy.",
      },
      {
        label: "Petsy — icon, full colour on light",
        ratio: "1/1",
        src: "/design/petsy/petsy-icon-light.png",
        alt:
          "Round Petsy icon: a green paw print beside a navy letter P, on light grey.",
      },
      { label: "[ ] Petsy colour and type sheet", ratio: "1/1" },
    ],
  },
];

/**
 * What the site shows: finished pieces only, and no category without one. Every
 * count on the site is taken from this list, so empty slots are never counted.
 */
export const designCategories: DesignCategory[] = allDesignCategories
  .map((category) => ({
    ...category,
    items: category.items.filter((item) => item.src && !item.hidden),
  }))
  .filter((category) => category.items.length > 0);

/** A finished piece, with everything its own page at /design/<slug> needs. */
export type DesignPiece = {
  slug: string;
  src: string;
  alt: string;
  title: string;
  ratio: string;
  category: { id: string; name: string };
};

/**
 * The address of a piece comes from its file name. Files outside /design/ are
 * prefixed with their folder: /campaign/sk-2023/achievements.jpg is
 * "sk-2023-achievements". Renaming a file changes its address.
 */
export function designSlug(src: string) {
  const parts = src.split("/").filter(Boolean);
  const name = parts[parts.length - 1].replace(/\.[a-z]+$/, "");
  return parts[0] === "design" ? name : `${parts[parts.length - 2]}-${name}`;
}

/** Every finished piece, in gallery order. */
export const designPieces: DesignPiece[] = designCategories.flatMap((category) =>
  category.items.flatMap((item) =>
    item.src
      ? [
          {
            slug: designSlug(item.src),
            src: item.src,
            alt: item.alt ?? item.label,
            title: item.label,
            ratio: item.ratio,
            category: { id: category.id, name: category.name },
          },
        ]
      : [],
  ),
);

/* -------------------------------------------------------------------------- */
/*  Testimonials                                                               */
/* -------------------------------------------------------------------------- */

/**
 * No invented praise. A card appears once `quote` and `name` are filled in (add
 * `role` too), and the section stays hidden until at least one is. `prompt` is a
 * note on who to ask and is never shown.
 */
export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  prompt: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "jits",
    quote: "",
    name: "",
    role: "",
    prompt: "A JITS officer or colleague, on what it is like to work with Jaime.",
  },
  {
    id: "sk",
    quote: "",
    name: "",
    role: "",
    prompt: "A fellow councilor or constituent, on follow-through in the SK role.",
  },
  {
    id: "client",
    quote: "",
    name: "",
    role: "",
    prompt: "A freelance or VA client, on reliability and communication.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Contact                                                                    */
/* -------------------------------------------------------------------------- */

export const contact = {
  heading: "Let's talk",
  subhead:
    "Open to internships, freelance projects, Virtual Assistant work, and collaborations — reach out below.",
};

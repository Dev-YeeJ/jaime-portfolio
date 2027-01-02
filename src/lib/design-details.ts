import type { DesignPiece } from "./content";
import type { Shot } from "./project-details";

/**
 * Extra facts for a piece's own page, by slug. Only what is known: a missing
 * field shows as "To be added" while placeholders are on, and not at all after.
 */
export type DesignFacts = { client?: string; year?: string; tools?: string[] };

const SK: DesignFacts = { client: "Team Renz, Barangay Bantug", year: "2023" };
const JITS = "Junior Information Technology Society (JITS)";

export const designFacts: Record<string, DesignFacts> = {
  "sk-2023-aspiring-kagawad": SK,
  "sk-2023-youth-empowerment": SK,
  "sk-2023-achievements": SK,
  "sk-2023-team-renz-slate": SK,
  "sulat-short-film": { client: "SULAT, a short film by Group 7" },
  "coftea-delivery": { client: "CofTea Umingan" },
  "ga-siomai-tarpaulin": { client: "G.A Homemade Siomai-yan" },
  "jits-graduates-2026": { client: JITS, year: "2026" },
  "jits-it-skills-olympics": { client: JITS },
  "jits-teachers-day": { client: JITS },
  "jits-sports-festival-2026": { client: JITS, year: "2026" },
  "jits-bayanihan-year-5": { client: JITS },
  "jits-birthday": { client: JITS },
  "bantug-ml-certificate": { client: "Bantug Mobile Legends Tournament", year: "2023" },
  "ucu-bsit-lanyard": { client: "BSIT, Urdaneta City University" },
  "freshmen-funfest-photobooth": { client: JITS, year: "2026" },
  "kasti-fam": { client: "Kasti Fam Corporation" },
  "dreamy-buko": { client: "Dreamy Buko" },
};

/** What would finish the page, by category. */
const WANTED: Record<string, Shot> = {
  campaign: { label: "On display", ratio: "3/2", need: "A photo of it printed and hung up." },
  social: { label: "As posted", ratio: "3/2", need: "A screenshot of the published post. Hide other people's names and comments." },
  web: { label: "The page in motion", ratio: "16/10", kind: "video", need: "A short screen recording of the page, MP4." },
  uiux: { label: "The flow in motion", ratio: "16/10", kind: "video", need: "A short prototype recording, MP4." },
  layout: { label: "The finished item", ratio: "3/2", need: "A photo of it printed or in use." },
  logo: { label: "The logo in use", ratio: "3/2", need: "A photo or mockup on a sign, pack or shirt." },
  petsy: { label: "The icon in use", ratio: "3/2", need: "A mockup on a phone's home screen." },
};

export const wantedFor = (piece: DesignPiece): Shot | undefined => WANTED[piece.category.id];

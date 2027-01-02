import type { ServicePage } from "./content";
import type { Shot } from "./project-details";

/** An answer left out is still to be written, and shows only as a placeholder. */
export type Question = { question: string; answer?: string };

const shared: Question[] = [
  {
    question: "Do you work remotely?",
    answer: "Yes. I'm based in Pangasinan, Philippines, and the freelance work I do is already remote.",
  },
  {
    question: "What are you available for?",
    answer:
      "Until I graduate in 2027: internships, part-time or contract work, freelance projects and ongoing virtual assistant work. After that, full-time.",
  },
  {
    question: "Can you take on more than one kind of work?",
    answer: "Yes. I can build something, design it, and help with the day-to-day work around it.",
  },
  { question: "What are your rates?" },
  { question: "How long does it usually take?" },
];

export const serviceDetails: Record<
  ServicePage["slug"],
  { questions: Question[]; samplesTitle?: string; samples?: Shot[] }
> = {
  development: { questions: shared },
  design: {
    questions: shared,
    samplesTitle: "3D work",
    samples: [
      { label: "Blender render", ratio: "1/1", need: "A finished render, at least 1200 × 1200." },
      { label: "Product mockup", ratio: "1/1", need: "A mockup render, at least 1200 × 1200." },
      { label: "Turntable", ratio: "1/1", kind: "video", need: "A 5 to 10 second loop of a model turning, MP4." },
    ],
  },
  "virtual-assistance": {
    questions: [
      {
        question: "What happens when you can't answer a customer?",
        answer:
          "I pass it on quickly to someone who can, and keep a record of what keeps coming up so it can be fixed at the source.",
      },
      {
        question: "What do you do with messy data?",
        answer: "I fix what is clearly fixable, flag the rest, and tell you about it.",
      },
      ...shared,
    ],
    samplesTitle: "Work samples",
    samples: [
      { label: "Content calendar", ratio: "4/3", need: "A month planned with made-up posts." },
      { label: "Spreadsheet, before and after", ratio: "4/3", need: "A cleaned-up sheet with made-up records." },
      { label: "Inbox setup", ratio: "4/3", need: "Labels and filters in a test inbox, with no real emails." },
    ],
  },
};

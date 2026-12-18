const env = (value: string | undefined) => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

export const site = {
  name: "Chaos AI Systems",
  legalName: "Chaos AI Systems",
  wordmarkPrimary: "CHAOS",
  wordmarkSecondary: "AI SYSTEMS",
  founder: "Aaron Tingler",
  initials: "C",
  url: (env(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://chaosaisystems.com").replace(/\/+$/, ""),
  title: "Chaos AI Systems — Local AI Consulting for Murrieta & Temecula",
  tagline: "Local AI Consulting · Murrieta & Temecula, CA",
  description:
    "Practical AI consulting, workflow automation, and custom business software for small businesses across industries in Murrieta, Temecula, and Southwest Riverside County, CA.",
  location: "Murrieta & Temecula, CA",
  region: "Southwest Riverside County, CA",
  serviceArea: [
    "Murrieta, CA",
    "Temecula, CA",
    "Menifee, CA",
    "Wildomar, CA",
    "Lake Elsinore, CA",
    "Southwest Riverside County, CA",
  ],
  serviceCities: ["Murrieta", "Temecula", "Menifee", "Wildomar", "Lake Elsinore"],
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "16:30",
    display: "Mon–Fri, 9:00\u00A0AM–4:30\u00A0PM",
  },
  // Public business contact details (set in Vercel / .env.local when ready).
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  github: "https://github.com/catchafire4him",
  stack: [
    "TypeScript",
    "React",
    "Node",
    "Rust",
    "Kotlin",
    "Postgres",
    "Gemini",
    "Stripe",
    "Capacitor",
    "Vercel",
  ],
} as const;

export const strengths = [
  {
    title: "Show up in person first",
    body: "Visit your office or shop in Murrieta or Temecula to observe how leads, quotes, schedules, and paperwork actually move before writing a single line of code.",
  },
  {
    title: "AI with human review",
    body: "Blueprint takeoffs, voice dictation, and document tools built with clear confidence labels, approval steps, and fallbacks when AI is slow.",
  },
  {
    title: "Software around how you already work",
    body: "Estimates become jobs, jobs become invoices, and invoices get paid online—the tools fit your team instead of forcing a new process.",
  },
  {
    title: "One partner from audit to launch",
    body: "Strategy, engineering, web, mobile, and post-launch iterations handled directly by Aaron Tingler, with zero handoff layers.",
  },
] as const;

// Figures from the live AiProConstruct app as of September 2026.
export const stats = [
  { value: "384", label: "estimates written in the app" },
  { value: "75", label: "jobs tracked, 44 completed" },
  { value: "5", label: "platforms shipped: web, iOS, Android, Windows and Wear OS" },
] as const;

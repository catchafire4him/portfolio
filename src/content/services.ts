export type ServiceOffering = {
  slug: string;
  index: string;
  title: string;
  price: string;
  priceNote: string;
  summary: string;
  description: string;
  bestFor: readonly string[];
  deliverables: readonly string[];
  timeline: string;
  format: string;
};

export type MonthlyCareOffering = {
  badge: string;
  title: string;
  price: string;
  priceNote: string;
  summary: string;
  deliverables: readonly string[];
};

export type IndustryProofItem = {
  industry: string;
  context: string;
  detail: string;
};

export type ProcessStep = {
  index: string;
  title: string;
  body: string;
};

export const pricingPolicy = {
  label: "Pricing approach",
  headline: "Transparent starting anchors. Fixed quotes.",
  body: "Every build gets a fixed quote after the walkthrough — no surprise hourly bills.",
} as const;

export const serviceOfferings: readonly ServiceOffering[] = [
  {
    slug: "ai-workflow-audit",
    index: "01",
    title: "AI & Workflow Audit",
    price: "$750 flat",
    priceNote: "100% credited toward any build started within 30 days",
    summary:
      "A 60–90 minute on-site or Zoom walkthrough plus a 1-page roadmap covering your top 3 time-savers, estimated ROI, and fixed quotes.",
    description:
      "Most small businesses do not need another software subscription—they need the tools they already pay for to stop making people copy data by hand. We walk through how inquiries, quotes, scheduling, files, and invoicing actually move through your day, then rank what is worth automating first and what is better left alone.",
    bestFor: [
      "Small businesses across industries—shops, offices, clinics, and service teams—losing hours to manual admin",
      "Owners curious about AI who want honest build-vs-buy advice before spending money",
      "Teams juggling spreadsheets, email threads, and disconnected tools",
    ],
    deliverables: [
      "60–90 minute on-site walkthrough (Murrieta / Temecula area) or Zoom session",
      "1-page roadmap highlighting your top 3 time-savers and estimated ROI",
      "Fixed quotes for recommended next steps—no surprise hourly bills",
      "100% credit toward any build started within 30 days",
    ],
    timeline: "60–90 min session + roadmap",
    format: "On-site or Zoom walkthrough",
  },
  {
    slug: "focused-automation",
    index: "02",
    title: "Focused Automation / Quick Win",
    price: "Starting at $1,500",
    priceNote: "Typical range $1,500–$3,500",
    summary:
      "One core workflow shipped in 1–2 weeks—like lead intake/auto-reply, a draft estimate/quote helper, or receipt and invoice triage.",
    description:
      "Missed callbacks, slow quotes, and repetitive data entry quietly drain margins every week. We build one focused, reliable automation around the tools you already use, with human review wherever money or customers are involved so nothing runs blind.",
    bestFor: [
      "Inbound leads arriving by email, web form, or phone that need fast intake and replies",
      "Teams re-typing job, order, or customer details between quotes, calendars, and invoicing",
      "Owners who want a fast, contained win before committing to a larger build",
    ],
    deliverables: [
      "One production workflow shipped (e.g., lead intake, draft quote helper, or receipt/invoice triage)",
      "Human-in-the-loop approval steps and clear run logs so nothing fails silently",
      "Team walkthrough and plainspoken handoff documentation",
      "2 weeks of post-launch tweak support",
    ],
    timeline: "1–2 weeks",
    format: "Fixed-quote sprint + walkthrough",
  },
  {
    slug: "unblock-and-build",
    index: "03",
    title: "Unblock & Build",
    price: "Starting at $1,500",
    priceNote: "Existing AI / no-code app · or scoped sprint / advisory block",
    summary:
      "Stepping into your existing Lovable, Replit, Bolt, or Cursor project to advise on architecture and push it across the finish line.",
    description:
      "AI and no-code builders make it fast to get 70% of an app working—and frustrating to solve the last 30%. Whether you need practical guidance on architecture and options or hands-on engineering to wire up auth, databases, payments, and deployment, I step right into your existing project and help finish it cleanly.",
    bestFor: [
      "Founders or small businesses stuck mid-build in Lovable, Replit, Bolt, or Cursor",
      "Teams needing a second set of experienced eyes on architecture, security, or tool choices",
      "Prototypes that need real-world integrations, polish, and production deployment",
    ],
    deliverables: [
      "Architecture and options review on your existing codebase or AI-builder project",
      "Hands-on bug fixes, integrations, data/auth cleanup, or deployment work",
      "Practical next-step recommendations so you can keep momentum after handoff",
      "Scoped sprint or advisory block with a clear fixed quote upfront",
    ],
    timeline: "Scoped sprint or advisory block",
    format: "Existing AI / no-code app",
  },
  {
    slug: "custom-operations-system",
    index: "04",
    title: "Custom Operations System",
    price: "Starting at $4,500",
    priceNote: "Typical range $4,500–$8,500+ · 50% upfront / 50% on delivery",
    summary:
      "Multi-workflow integrations or custom internal tools connecting 3–4 systems around how your business actually runs.",
    description:
      "When off-the-shelf software forces your team into daily workarounds—or charges per seat for modules nobody touches—a custom system pays for itself. From quoting and job tracking to scheduling, customer portals, and accounting handoffs, we connect your core systems with weekly working demos along the way.",
    bestFor: [
      "Growing operations outgrowing spreadsheets across 3–4 disconnected tools",
      "Businesses needing estimating, tracking, scheduling, and billing in one place",
      "Teams wanting clean ownership of a system tailored to their exact workflow",
    ],
    deliverables: [
      "Multi-workflow integrations or custom internal web app connecting 3–4 systems",
      "Role-based access, approvals, and dependable error handling/audit trails",
      "Weekly working demos so your team tests real screens before final rollout",
      "50% upfront / 50% on delivery milestone billing under a fixed quote",
    ],
    timeline: "4–8 weeks for v1, weekly milestones",
    format: "Fixed quote · 50% / 50%",
  },
];

export const monthlyCare: MonthlyCareOffering = {
  badge: "Optional",
  title: "Monthly Care & Tuning",
  price: "From $300/mo",
  priceNote: "Typical range $300–$750/mo · Month-to-month",
  summary:
    "Ongoing upkeep, API changes, monitoring, and minor upgrades to keep your automations and custom tools running smoothly.",
  deliverables: [
    "Ongoing monitoring and proactive upkeep",
    "Handling third-party API and model updates",
    "Minor upgrades and workflow tuning as your business evolves",
    "Simple month-to-month terms—no long lock-in",
  ],
};

export const industryProof: readonly IndustryProofItem[] = [
  {
    industry: "Electrical contracting",
    context: "Tingler Electric",
    detail:
      "Family business operations across estimating, AI blueprint takeoffs, job tracking, and invoicing.",
  },
  {
    industry: "Precision machining",
    context: "Family machine shop",
    detail: "Operational workflow improvements for quoting, shop coordination, and paperwork.",
  },
  {
    industry: "Aquaponics",
    context: "Specialty operations",
    detail: "Practical workflow design for a family friend's day-to-day operational processes.",
  },
  {
    industry: "Paid Lovable engagement",
    context: "AI / no-code consulting",
    detail:
      "Hands-on website and app consulting and build work stepping into an active Lovable project.",
  },
];

export const auditProcess: readonly ProcessStep[] = [
  {
    index: "01",
    title: "Walkthrough",
    body: "We meet on-site in Murrieta or Temecula (or over Zoom) to trace how work actually moves—from first inquiry to final invoice—and spot the top time-savers.",
  },
  {
    index: "02",
    title: "Fixed Quote & Build",
    body: "Every build gets a clear fixed quote after the walkthrough—no surprise hourly bills. We ship in small, reviewable steps with human checks where accuracy matters.",
  },
  {
    index: "03",
    title: "Handoff & Optional Care",
    body: "Your team gets plainspoken training and clean ownership of what we built. Add optional month-to-month Care & Tuning whenever you want ongoing upkeep.",
  },
];

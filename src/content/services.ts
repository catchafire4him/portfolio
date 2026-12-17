export type ServiceOffering = {
  slug: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  bestFor: readonly string[];
  deliverables: readonly string[];
  timeline: string;
  format: string;
};

export type ProcessStep = {
  index: string;
  title: string;
  body: string;
};

export const serviceOfferings: readonly ServiceOffering[] = [
  {
    slug: "workflow-audit",
    index: "01",
    title: "In-Person AI Workflow Audit",
    summary:
      "Sit down at your office or shop, trace where hours are leaking, and get a plainspoken action plan.",
    description:
      "Most small businesses do not need another software subscription—they need the tools they already pay for to stop making people copy data by hand. I visit your business in Murrieta or Temecula, watch how estimates, calls, invoices, and files actually move through the day, and hand you a ranked list of what is worth automating (and what is better left alone).",
    bestFor: [
      "Contractors, clinics, home service teams, and offices drowning in manual follow-ups",
      "Owners curious about AI who want honest build-vs-buy advice before spending money",
      "Teams juggling spreadsheets, email threads, and disconnected scheduling tools",
    ],
    deliverables: [
      "On-site walkthrough in Murrieta, Temecula, or nearby cities (virtual option available)",
      "Written bottleneck map showing where staff time and leads get lost",
      "Prioritized build-vs-buy recommendations with clear scope and rough effort",
      "Safety and privacy checklist so customer data never ends up in risky places",
    ],
    timeline: "1 visit + written plan within 5 business days",
    format: "In-person local visit or virtual session",
  },
  {
    slug: "business-automation",
    index: "02",
    title: "Custom Business Automation & Intake Workflows",
    summary:
      "Connect email, web forms, calendars, CRMs, and accounting so leads and paperwork stop stalling.",
    description:
      "Missed callbacks, slow quotes, and forgotten follow-ups cost real revenue every week. I build reliable server-side automations that route new inquiries, draft customer replies, sync approved estimates into jobs, and alert your team when something needs attention—with human sign-off wherever money or customers are involved.",
    bestFor: [
      "Inbound leads arriving by email, web form, or phone that need fast triage",
      "Teams re-typing the same job details between estimating, calendars, and invoicing",
      "Owners who want alerts and audit trails instead of silent background scripts",
    ],
    deliverables: [
      "Automated intake routing, CRM/calendar syncing, and accounting handoffs",
      "Human-in-the-loop approval steps before anything bills or emails a customer",
      "Failure alerts and clear run logs so nothing fails quietly",
      "Owner walkthrough and handoff documentation",
    ],
    timeline: "1–3 weeks",
    format: "Remote build with in-person testing & handoff",
  },
  {
    slug: "ai-document-voice-tools",
    index: "03",
    title: "AI Assistants, Document & Voice Tools",
    summary:
      "Turn PDFs, plan sets, job photos, and spoken notes into clean structured work your team approves.",
    description:
      "Reading long PDFs, counting plan symbols, summarizing daily calls, or dictating field notes should not burn evenings. I build focused AI tools grounded in your own checklists and price books—designed so a person always reviews the result, edits stay protected, and deterministic fallbacks take over if a model is slow.",
    bestFor: [
      "Estimators, project managers, and office admins working from PDFs, specs, or invoices",
      "Field crews or owners who prefer talking through notes instead of typing",
      "Teams needing internal search or Q&A over their own SOPs and manuals",
    ],
    deliverables: [
      "Document or blueprint extraction workflow with side-by-side human review",
      "Voice capture or dictation tools tuned to your trade and terminology",
      "Clear AI-vs-human labeling so manual edits are never overwritten",
      "Scoped credentials and private storage for sensitive business files",
    ],
    timeline: "2–4 weeks",
    format: "Scoped prototype, field test, then rollout",
  },
  {
    slug: "custom-business-apps",
    index: "04",
    title: "Custom Business Web & Mobile Apps",
    summary:
      "Estimating, scheduling, portals, and operations software shaped around how your business actually runs.",
    description:
      "When off-the-shelf software forces your team into workarounds—or charges per seat for half-used modules—custom tools pay for themselves. From estimating and job tracking to mobile field apps and Stripe/QuickBooks integrations, I design, build, and deploy focused software across web, iOS, and Android.",
    bestFor: [
      "Trades, service companies, and membership groups outgrowing spreadsheets",
      "Operations needing estimates, jobs, scheduling, photos, and online payments in one place",
      "Teams wanting one shared codebase across desktop browsers and phones",
    ],
    deliverables: [
      "Production web app (plus optional iOS & Android builds from one codebase)",
      "Role-based access, Stripe payments, or QuickBooks integration as needed",
      "Versioned database migrations and staging checks before changes go live",
      "Weekly working demos so you test real screens early",
    ],
    timeline: "4–8 weeks for v1, shipped in weekly milestones",
    format: "Weekly milestones with on-site or video reviews",
  },
  {
    slug: "business-websites",
    index: "05",
    title: "Local Business Website Modernization",
    summary:
      "Fast, clear websites built for local search, real inquiries, and zero third-party clutter.",
    description:
      "Outdated template sites lose trust before a customer ever calls. I build fast, mobile-first websites with structured local SEO for Southwest Riverside County, spam-protected contact forms that land straight in your inbox, strict security headers, and cookie-less analytics—no bloated plugins or surprise maintenance bills.",
    bestFor: [
      "Local service businesses replacing slow WordPress or Wix templates",
      "Companies needing clear service pages and high-intent walkthrough/quote capture",
      "Owners who want clean ownership of their domain, code, and leads",
    ],
    deliverables: [
      "Mobile-first Next.js site tailored to your services and local cities",
      "Server-validated contact form with spam protection and direct email delivery",
      "LocalBusiness structured data, clean metadata, and Search Console readiness",
      "Strict security headers and privacy-friendly, cookie-less traffic metrics",
    ],
    timeline: "1–3 weeks",
    format: "Design, copy review, and launch",
  },
];

export const auditProcess: readonly ProcessStep[] = [
  {
    index: "01",
    title: "Walkthrough",
    body: "We meet at your shop or office in Murrieta or Temecula (or over a video call) to watch how work actually moves—from first inquiry to final invoice.",
  },
  {
    index: "02",
    title: "Build",
    body: "We tackle the highest-payback bottleneck first in small weekly steps, with human review checks wherever accuracy and customer trust matter.",
  },
  {
    index: "03",
    title: "Handoff & Support",
    body: "Your team gets plainspoken training and clean ownership of what we built, with ongoing support and adjustments as the business grows.",
  },
];

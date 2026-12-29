import type { Metadata } from "next";
import Link from "next/link";
import { TrackedCtaLink } from "@/components/analytics/TrackedLink";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Check } from "@/components/ui/icons";
import {
  auditProcess,
  industryProof,
  monthlyCare,
  pricingPolicy,
  serviceOfferings,
} from "@/content/services";
import { site } from "@/content/site";
import { verifiedTestimonials } from "@/content/testimonials";

const description =
  "Transparent starting anchors for AI & Workflow Audits ($750 flat, 30-day credit), Focused Automations ($1,500+), Unblock & Build sprints ($1,500+), Custom Operations Systems ($4,500+), and optional Monthly Care ($300/mo+). Every build gets a fixed quote after the walkthrough.";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: `Services & Pricing · ${site.name}`,
    description,
  },
};

export default function ServicesPage() {
  return (
    <article className="mx-auto flex max-w-[1312px] flex-col px-4 pt-16 pb-28 sm:px-8 md:pt-24">
      <header className="flex max-w-[920px] flex-col gap-6">
        <span className="rise text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
          Services &amp; Pricing · {site.location}
        </span>
        <h1
          className="rise text-4xl leading-[0.98] font-semibold tracking-[-0.045em] sm:text-6xl md:text-[84px]"
          style={{ animationDelay: "0.08s" }}
        >
          Practical AI and software around <span className="text-accent">real work.</span>
        </h1>
        <p
          className="rise text-muted max-w-[700px] text-lg leading-snug sm:text-xl"
          style={{ animationDelay: "0.16s" }}
        >
          Hands-on AI consulting and implementation for small businesses across industries—not
          limited to contractors. Start with transparent anchors below, then get a clear fixed quote
          after we walk through your workflow.
        </p>
        <div
          className="rise flex flex-col gap-3.5 pt-2 sm:flex-row"
          style={{ animationDelay: "0.24s" }}
        >
          <TrackedCtaLink
            href="/contact"
            label="Book a Walkthrough"
            location="services_hero"
            className="group bg-accent text-accent-ink flex h-[52px] items-center justify-center gap-2.5 rounded-full px-[26px] font-semibold transition-transform duration-300 hover:scale-[1.03]"
          >
            Book a Walkthrough
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </TrackedCtaLink>
          <Link
            href="/work"
            className="border-line-strong hover:border-subtle flex h-[52px] items-center justify-center rounded-full border px-6 transition-colors duration-300"
          >
            See shipped work
          </Link>
        </div>
      </header>

      <Reveal className="border-accent/30 bg-surface mt-12 flex flex-col gap-2 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 sm:py-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
          <span className="text-accent shrink-0 font-mono text-xs tracking-[0.08em] uppercase">
            {pricingPolicy.label}
          </span>
          <p className="text-fg text-[15px] leading-relaxed font-medium sm:text-base">
            {pricingPolicy.body}
          </p>
        </div>
        <span className="text-muted shrink-0 font-mono text-xs">
          Audit 100% credited within 30 days
        </span>
      </Reveal>

      <section aria-label="Service ladder" className="mt-10 flex flex-col gap-8">
        {serviceOfferings.map((service) => (
          <Reveal
            key={service.slug}
            as="section"
            id={service.slug}
            className="border-line bg-surface/50 grid scroll-mt-24 gap-8 rounded-3xl border p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
          >
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-accent font-mono text-[13px]">{service.index}</span>
                <span className="border-line text-subtle rounded-full border px-3 py-1 font-mono text-xs">
                  {service.format}
                </span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
                {service.title}
              </h2>
              <div className="border-line bg-bg/60 flex flex-col gap-1 rounded-2xl border px-4 py-3.5">
                <span className="text-accent text-xl font-semibold tracking-tight sm:text-2xl">
                  {service.price}
                </span>
                <span className="text-muted text-xs leading-relaxed sm:text-[13px]">
                  {service.priceNote}
                </span>
              </div>
              <p className="text-fg/90 text-base leading-relaxed">{service.summary}</p>
              <p className="text-muted text-[15px] leading-relaxed">{service.description}</p>
              <div className="border-line mt-auto border-t pt-4">
                <span className="text-subtle block font-mono text-xs uppercase">
                  Typical timeline
                </span>
                <span className="text-fg mt-1 block text-sm font-medium">{service.timeline}</span>
              </div>
            </div>

            <div className="grid items-start gap-6 sm:grid-cols-2 lg:col-span-7">
              <div className="border-line bg-bg/50 flex flex-col gap-3 rounded-2xl border p-6">
                <h3 className="text-subtle font-mono text-xs uppercase">Best for</h3>
                <ul className="flex flex-col gap-3">
                  {service.bestFor.map((item) => (
                    <li key={item} className="text-muted text-[15px] leading-relaxed">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-line bg-bg/50 flex flex-col gap-3 rounded-2xl border p-6">
                <h3 className="text-subtle font-mono text-xs uppercase">What&apos;s included</h3>
                <ul className="flex flex-col gap-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[15px] leading-relaxed">
                      <Check className="text-accent mt-1 size-4 shrink-0" />
                      <span className="text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}

        <Reveal
          as="section"
          id="monthly-care"
          className="border-line-strong bg-surface grid scroll-mt-24 gap-6 rounded-3xl border p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10"
        >
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="border-accent/40 text-accent rounded-full border px-3 py-1 font-mono text-xs uppercase">
                {monthlyCare.badge}
              </span>
              <span className="text-fg font-mono text-sm font-semibold">{monthlyCare.price}</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              {monthlyCare.title}
            </h2>
            <p className="text-subtle font-mono text-xs">{monthlyCare.priceNote}</p>
            <p className="text-muted text-[15px] leading-relaxed">{monthlyCare.summary}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {monthlyCare.deliverables.map((item) => (
              <div
                key={item}
                className="border-line bg-bg/50 flex gap-2.5 rounded-2xl border px-4 py-3.5 text-[15px] leading-relaxed"
              >
                <Check className="text-accent mt-1 size-4 shrink-0" />
                <span className="text-muted">{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Reveal as="section" className="mt-24 flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <span className="text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
            Cross-industry proof
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
            Built for small businesses, not just contractors.
          </h2>
          <p className="text-muted max-w-[680px] text-[15px] leading-relaxed sm:text-base">
            Every business has its own bottlenecks, paperwork, and tools. Existing hands-on work
            spans trades, manufacturing, specialty operations, and paid AI-app consulting.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industryProof.map((item) => (
            <div
              key={item.industry}
              className="border-line bg-surface/40 flex flex-col gap-2.5 rounded-2xl border p-6"
            >
              <span className="text-accent font-mono text-xs uppercase">{item.context}</span>
              <h3 className="text-lg font-semibold tracking-tight">{item.industry}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="mt-24 flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <span className="text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
            How engagements work
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
            Three steps from walkthrough to working tool.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {auditProcess.map((step) => (
            <div
              key={step.index}
              className="border-line flex flex-col gap-3 rounded-2xl border p-6"
            >
              <span className="text-accent font-mono text-xs">{step.index}</span>
              <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {verifiedTestimonials.length > 0 ? (
        <Reveal as="section" className="mt-24 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
              Client notes
            </span>
            <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-4xl">
              From local owners using these systems.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {verifiedTestimonials.map((item) => (
              <blockquote
                key={`${item.author}-${item.business}`}
                className="border-line bg-surface flex flex-col justify-between gap-6 rounded-2xl border p-7"
              >
                <p className="text-fg text-base leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
                <footer className="text-muted text-sm">
                  <span className="text-fg font-medium">{item.author}</span> · {item.role},{" "}
                  {item.business} ({item.city})
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      ) : null}

      <Reveal className="border-line bg-surface mt-24 flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 md:flex-row md:items-center md:p-11">
        <div className="flex max-w-[620px] flex-col gap-2">
          <span className="text-accent font-mono text-xs uppercase">First step</span>
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
            Not sure what is worth automating?
          </h2>
          <p className="text-muted text-[15px] leading-relaxed">
            Start with the $750 flat AI &amp; Workflow Audit (credited 100% toward any build started
            within 30 days). You will leave with your top 3 time-savers, estimated ROI, and fixed
            quotes—no surprise hourly bills.
          </p>
        </div>
        <TrackedCtaLink
          href="/contact"
          label="Request a Walkthrough"
          location="services_footer"
          className="group bg-accent text-accent-ink flex h-[52px] w-full shrink-0 items-center justify-center gap-2.5 rounded-full px-7 font-semibold transition-transform duration-300 hover:scale-[1.03] sm:w-auto"
        >
          Request a Walkthrough
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </TrackedCtaLink>
      </Reveal>
    </article>
  );
}

import Link from "next/link";
import { TrackedCtaLink, TrackedPhoneLink } from "@/components/analytics/TrackedLink";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { featuredProjects, moreWork, type FeaturedProject } from "@/content/projects";
import {
  auditProcess,
  industryProof,
  monthlyCare,
  pricingPolicy,
  serviceOfferings,
} from "@/content/services";
import { site, stats, strengths } from "@/content/site";
import { verifiedTestimonials } from "@/content/testimonials";
import { ContactForm } from "./ContactForm";
import { ProjectCard } from "./ProjectCard";
import { ProjectCover } from "./ProjectCover";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-accent font-mono text-xs tracking-[0.1em] uppercase">{children}</span>
  );
}

const spanClass: Record<FeaturedProject["span"], string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
};

const container = "mx-auto max-w-[1312px] px-4 sm:px-8";

export function ServicesSection() {
  return (
    <section id="services" className={`${container} scroll-mt-24 pt-14 pb-10 md:pt-20`}>
      <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3.5">
          <Eyebrow>Services &amp; pricing</Eyebrow>
          <h2 className="text-4xl leading-none font-semibold tracking-[-0.035em] md:text-[56px]">
            Clear starting anchors. Fixed quotes.
          </h2>
          <p className="text-muted max-w-[640px] text-base leading-relaxed">{pricingPolicy.body}</p>
        </div>
        <TrackedCtaLink
          href="/services"
          label="Full service details"
          location="home_services_header"
          className="link-u text-accent shrink-0 self-start text-sm md:self-auto"
        >
          Full service details →
        </TrackedCtaLink>
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2">
        {serviceOfferings.map((service, i) => (
          <Reveal
            key={service.slug}
            delay={(i % 2) * 0.08}
            className="border-line bg-surface/40 hover:border-line-strong flex h-full flex-col justify-between gap-6 rounded-[20px] border p-7 transition-colors duration-300"
          >
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-subtle font-mono text-xs">{service.index}</span>
                <span className="text-accent font-mono text-sm font-semibold">{service.price}</span>
              </div>
              <h3 className="text-[22px] font-semibold tracking-tight">{service.title}</h3>
              <p className="text-muted text-[15px] leading-relaxed">{service.summary}</p>
            </div>
            <div className="border-line flex flex-col gap-1 border-t pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <span className="text-subtle text-xs leading-relaxed">{service.priceNote}</span>
              <span className="text-fg/80 shrink-0 font-mono text-xs">{service.timeline}</span>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal
        delay={0.12}
        className="border-line-strong bg-surface mt-5 flex flex-col justify-between gap-5 rounded-[20px] border p-6 sm:p-7 md:flex-row md:items-center"
      >
        <div className="flex max-w-[740px] flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="border-accent/40 text-accent rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase">
              {monthlyCare.badge}
            </span>
            <h3 className="text-lg font-semibold tracking-tight">{monthlyCare.title}</h3>
            <span className="text-accent font-mono text-sm font-semibold">{monthlyCare.price}</span>
          </div>
          <p className="text-muted text-[15px] leading-relaxed">
            {monthlyCare.summary} {monthlyCare.priceNote}.
          </p>
        </div>
        <TrackedCtaLink
          href="/services"
          label="Compare scope"
          location="home_monthly_care"
          className="group text-accent flex shrink-0 items-center gap-2 text-sm font-semibold"
        >
          Compare scope
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </TrackedCtaLink>
      </Reveal>
    </section>
  );
}

export function WorkSection() {
  return (
    <section id="work" className={`${container} scroll-mt-24 pt-24 pb-10 md:pt-32`}>
      <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3.5">
          <Eyebrow>Proof across industries</Eyebrow>
          <h2 className="text-4xl leading-none font-semibold tracking-[-0.035em] md:text-[56px]">
            Real systems running real operations.
          </h2>
        </div>
        <Link href="/work" className="link-u text-accent shrink-0 self-start text-sm md:self-auto">
          All case studies →
        </Link>
      </Reveal>

      <Reveal className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industryProof.map((item) => (
          <div
            key={item.industry}
            className="border-line bg-surface/40 flex flex-col gap-1.5 rounded-2xl border p-5"
          >
            <span className="text-accent font-mono text-[11px] tracking-[0.06em] uppercase">
              {item.context}
            </span>
            <h3 className="text-base font-semibold tracking-tight">{item.industry}</h3>
            <p className="text-muted text-sm leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </Reveal>

      <div className="grid grid-cols-12 gap-5">
        {featuredProjects.map((project, i) => (
          <Reveal
            key={project.slug}
            delay={(i % 3) * 0.08}
            className={`col-span-12 grid ${spanClass[project.span]}`}
          >
            <ProjectCard project={project}>
              <ProjectCover project={project} />
            </ProjectCard>
          </Reveal>
        ))}

        <Reveal className="col-span-12 lg:col-span-5" delay={0.08}>
          <div className="border-line flex h-full flex-col gap-1.5 rounded-[22px] border p-7">
            <span className="text-subtle mb-2.5 text-sm">More work</span>
            <ul>
              {moreWork.map((item) => (
                <li
                  key={item.name}
                  className="border-line flex items-center justify-between gap-4 border-b py-3 last:border-b-0"
                >
                  <span>{item.name}</span>
                  <span className="text-subtle text-right font-mono text-xs">{item.kind}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProcessSection() {
  return (
    <section id="how-we-work" className={`${container} scroll-mt-24 pt-24 md:pt-32`}>
      <Reveal className="mb-12 flex flex-col gap-3.5">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="text-4xl leading-none font-semibold tracking-[-0.035em] md:text-[56px]">
          In-person first. Built to stay dependable.
        </h2>
      </Reveal>

      <div className="mb-16 grid gap-5 md:grid-cols-3">
        {auditProcess.map((step, i) => (
          <Reveal
            key={step.index}
            delay={i * 0.08}
            className="border-line bg-surface/40 flex flex-col gap-3 rounded-2xl border p-7"
          >
            <span className="text-accent font-mono text-xs">{step.index}</span>
            <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
            <p className="text-muted text-[15px] leading-relaxed">{step.body}</p>
          </Reveal>
        ))}
      </div>

      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {strengths.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 0.08} className="border-line border-t pt-6">
            <h3 className="mb-3 text-[21px] font-semibold tracking-tight">{item.title}</h3>
            <p className="text-muted leading-relaxed">{item.body}</p>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-20 grid gap-10 sm:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col gap-2">
            <span className="text-accent text-6xl leading-none font-semibold tracking-[-0.04em]">
              {stat.value}
            </span>
            <span className="text-muted max-w-[260px] leading-snug">{stat.label}</span>
          </div>
        ))}
      </Reveal>
      <p className="text-subtle mt-8 text-sm">
        Figures from the live AiProConstruct app, September 2026.
      </p>
    </section>
  );
}

export function ServiceAreaSection() {
  return (
    <section id="service-area" className={`${container} scroll-mt-24 pt-24 md:pt-28`}>
      <Reveal className="border-line bg-surface/50 flex flex-col gap-8 rounded-3xl border p-8 md:p-11 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex max-w-[680px] flex-col gap-4">
          <Eyebrow>Local Service-Area Business</Eyebrow>
          <h2 className="text-3xl leading-tight font-semibold tracking-[-0.03em] md:text-4xl">
            On-site walkthroughs across Southwest Riverside County.
          </h2>
          <p className="text-muted text-[15px] leading-relaxed sm:text-base">
            Available for in-person workflow visits at offices, shops, and clinics across Murrieta
            and Temecula—with virtual follow-ups whenever your schedule prefers.{" "}
            {site.hours.display}.
          </p>
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {site.serviceArea.map((area) => (
              <li
                key={area}
                className="border-line text-fg rounded-full border px-2.5 py-1 font-mono text-xs whitespace-nowrap"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/about" className="link-u text-accent shrink-0 self-start text-sm lg:self-end">
          About Aaron &amp; {site.name} →
        </Link>
      </Reveal>
    </section>
  );
}

export function TestimonialsSection() {
  if (verifiedTestimonials.length === 0) return null;

  return (
    <section className={`${container} pt-24 md:pt-28`}>
      <Reveal className="mb-10 flex flex-col gap-3.5">
        <Eyebrow>Client feedback</Eyebrow>
        <h2 className="text-3xl leading-none font-semibold tracking-[-0.035em] md:text-5xl">
          From local business owners.
        </h2>
      </Reveal>
      <div className="grid gap-5 md:grid-cols-2">
        {verifiedTestimonials.map((item) => (
          <Reveal
            key={`${item.author}-${item.business}`}
            className="border-line bg-surface flex flex-col justify-between gap-6 rounded-2xl border p-7"
          >
            <p className="text-fg text-base leading-relaxed">&ldquo;{item.quote}&rdquo;</p>
            <footer className="text-muted text-sm">
              <span className="text-fg font-medium">{item.author}</span> · {item.role},{" "}
              {item.business} ({item.city})
            </footer>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  const telHref = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : null;

  return (
    <section id="contact" className={`${container} scroll-mt-24 py-32 md:py-40`}>
      <Reveal className="flex flex-col items-center gap-7 text-center">
        <Eyebrow>Book a walkthrough</Eyebrow>
        <h2 className="text-5xl leading-none font-semibold tracking-[-0.045em] md:text-[88px]">
          Ready to save hours every <span className="text-accent">week?</span>
        </h2>
        <p className="text-muted max-w-[580px] text-lg leading-relaxed">
          Tell me where your team is losing time. You&apos;ll hear back within one business day.
        </p>
        <div className="mt-4 w-full max-w-[760px]">
          <ContactForm email={site.email} />
        </div>
        <p className="text-subtle flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
          {site.email ? (
            <>
              <a href={`mailto:${site.email}`} className="link-u text-fg">
                {site.email}
              </a>
              <span>·</span>
            </>
          ) : null}
          {site.phone && telHref ? (
            <>
              <TrackedPhoneLink
                href={telHref}
                location="home_contact_section"
                className="link-u text-fg"
              >
                {site.phone}
              </TrackedPhoneLink>
              <span>·</span>
            </>
          ) : null}
          <Link href="/contact" className="link-u text-fg">
            Full contact details
          </Link>
          <span>·</span>
          <a href={site.github} rel="noopener noreferrer" className="link-u text-fg">
            GitHub
          </a>
        </p>
      </Reveal>
    </section>
  );
}

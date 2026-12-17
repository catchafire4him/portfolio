import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Check } from "@/components/ui/icons";
import { auditProcess, serviceOfferings } from "@/content/services";
import { site } from "@/content/site";
import { verifiedTestimonials } from "@/content/testimonials";

const description =
  "In-person AI workflow audits, custom business automation, document and voice AI tools, and business software for small businesses in Murrieta, Temecula, and Southwest Riverside County.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
  openGraph: {
    url: "/services",
    title: `Services · ${site.name}`,
    description,
  },
};

export default function ServicesPage() {
  return (
    <article className="mx-auto flex max-w-[1312px] flex-col px-4 pt-16 pb-28 sm:px-8 md:pt-24">
      <header className="flex max-w-[900px] flex-col gap-6">
        <span className="rise text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
          Services · {site.location}
        </span>
        <h1
          className="rise text-5xl leading-[0.95] font-semibold tracking-[-0.045em] md:text-[84px]"
          style={{ animationDelay: "0.08s" }}
        >
          Practical AI and software around <span className="text-accent">real work.</span>
        </h1>
        <p
          className="rise text-muted max-w-[680px] text-xl leading-snug"
          style={{ animationDelay: "0.16s" }}
        >
          Start with an in-person walkthrough at your business in Murrieta or Temecula, then build
          only what actually saves hours or stops leads from slipping.
        </p>
        <div
          className="rise flex flex-col gap-3.5 pt-2 sm:flex-row"
          style={{ animationDelay: "0.24s" }}
        >
          <Link
            href="/contact"
            className="group bg-accent text-accent-ink flex h-[52px] items-center justify-center gap-2.5 rounded-full px-[26px] font-semibold transition-transform duration-300 hover:scale-[1.03]"
          >
            Book a Walkthrough
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/work"
            className="border-line-strong hover:border-subtle flex h-[52px] items-center justify-center rounded-full border px-6 transition-colors duration-300"
          >
            See shipped work
          </Link>
        </div>
      </header>

      <section className="mt-24 flex flex-col gap-10">
        {serviceOfferings.map((service) => (
          <Reveal
            key={service.slug}
            as="section"
            className="border-line bg-surface/50 grid gap-8 rounded-3xl border p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
          >
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="flex items-center justify-between gap-4">
                <span className="text-accent font-mono text-[13px]">{service.index}</span>
                <span className="border-line text-subtle rounded-full border px-3 py-1 font-mono text-xs">
                  {service.format}
                </span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{service.title}</h2>
              <p className="text-fg/90 text-base leading-relaxed">{service.summary}</p>
              <p className="text-muted text-[15px] leading-relaxed">{service.description}</p>
              <div className="border-line mt-2 border-t pt-4">
                <span className="text-subtle block font-mono text-xs uppercase">
                  Typical timeline
                </span>
                <span className="text-fg mt-1 block text-sm font-medium">{service.timeline}</span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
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
                <h3 className="text-subtle font-mono text-xs uppercase">What you get</h3>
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
      </section>

      <Reveal as="section" className="mt-24 flex flex-col gap-10">
        <div className="flex flex-col gap-3.5">
          <span className="text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
            How engagements work
          </span>
          <h2 className="text-3xl font-semibold tracking-[-0.035em] md:text-5xl">
            Three steps from walk-in to working tool.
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
        <div className="flex max-w-[600px] flex-col gap-2">
          <span className="text-accent font-mono text-xs uppercase">First step</span>
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
            Not sure what is worth automating?
          </h2>
          <p className="text-muted text-[15px] leading-relaxed">
            Book a straightforward walkthrough in Murrieta, Temecula, or nearby. You will get an
            honest assessment of what helps and what does not.
          </p>
        </div>
        <Link
          href="/contact"
          className="group bg-accent text-accent-ink flex h-[52px] shrink-0 items-center gap-2.5 rounded-full px-7 font-semibold transition-transform duration-300 hover:scale-[1.03]"
        >
          Request a Walkthrough
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </article>
  );
}

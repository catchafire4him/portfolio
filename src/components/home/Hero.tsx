import { TrackedCtaLink } from "@/components/analytics/TrackedLink";
import { site } from "@/content/site";
import { ArrowRight } from "@/components/ui/icons";

// Entrance runs in CSS (.rise in globals.css) so the headline paints on first
// frame without waiting for JavaScript. Each step is staggered by 100ms.
const step = (i: number) => ({ animationDelay: `${0.05 + i * 0.1}s` });

const coverageStrip = [
  "In-person walkthroughs",
  ...site.serviceCities,
  "Virtual follow-ups",
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[1312px] flex-col gap-8 px-4 pt-16 pb-16 sm:px-8 md:pt-28 md:pb-24">
        <p
          style={step(0)}
          className="rise text-accent font-mono text-xs tracking-[0.1em] uppercase sm:text-sm"
        >
          {site.tagline}
        </p>

        <h1 className="text-[46px] leading-[0.98] font-semibold tracking-[-0.045em] sm:text-7xl lg:text-[88px] xl:text-[104px]">
          <span style={step(1)} className="rise block">
            Practical AI systems
          </span>
          <span style={step(2)} className="rise block">
            for local <span className="text-accent">businesses.</span>
          </span>
        </h1>

        <p
          style={step(3)}
          className="rise text-muted max-w-[660px] text-lg leading-relaxed sm:text-xl"
        >
          Practical AI consulting and hands-on implementation for small businesses across
          industries. On-site walkthroughs in Murrieta &amp; Temecula or over Zoom—with transparent
          starting anchors and fixed quotes after the walkthrough.
        </p>

        <div style={step(4)} className="rise flex flex-col gap-3.5 sm:flex-row">
          <TrackedCtaLink
            href="/contact"
            label="Book a walkthrough"
            location="hero_primary"
            className="group bg-accent text-accent-ink flex h-[52px] items-center justify-center gap-2.5 rounded-full px-[26px] font-semibold transition-transform duration-300 hover:scale-[1.03]"
          >
            Book a walkthrough
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </TrackedCtaLink>
          <TrackedCtaLink
            href="/services"
            label="View services & pricing"
            location="hero_secondary"
            className="border-line-strong hover:border-subtle flex h-[52px] items-center justify-center rounded-full border px-6 transition-colors duration-300"
          >
            View services &amp; pricing
          </TrackedCtaLink>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1312px] px-4 sm:px-8">
        <ul
          aria-label="Service area"
          className="border-line text-subtle flex flex-wrap justify-between gap-x-6 gap-y-2 border-t pt-5 pb-6 font-mono text-xs"
        >
          {coverageStrip.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

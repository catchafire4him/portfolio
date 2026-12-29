import type { Metadata } from "next";
import Link from "next/link";
import { TrackedCtaLink } from "@/components/analytics/TrackedLink";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Check } from "@/components/ui/icons";
import { site } from "@/content/site";

const description =
  "About Chaos AI Systems and founder Aaron Tingler: local AI consulting and custom automation for Murrieta, Temecula, and Southwest Riverside County businesses.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: {
    url: "/about",
    title: `About · ${site.name}`,
    description,
  },
};

export default function AboutPage() {
  return (
    <article className="mx-auto flex max-w-[1312px] flex-col px-4 pt-16 pb-28 sm:px-8 md:pt-24">
      <header className="flex max-w-[900px] flex-col gap-6">
        <span className="rise text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
          About · {site.name}
        </span>
        <h1
          className="rise text-5xl leading-[0.95] font-semibold tracking-[-0.045em] md:text-[84px]"
          style={{ animationDelay: "0.08s" }}
        >
          Built in real shops, <span className="text-accent">not slide decks.</span>
        </h1>
        <p
          className="rise text-muted max-w-[700px] text-xl leading-snug"
          style={{ animationDelay: "0.16s" }}
        >
          Chaos AI Systems is a local AI consulting and custom software practice founded by{" "}
          {site.founder}, serving small businesses across Murrieta, Temecula, and Southwest
          Riverside County.
        </p>
      </header>

      <div className="mt-24 flex flex-col gap-20">
        <Reveal as="section" className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">01</span>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Background</h2>
          </div>
          <div className="text-muted flex flex-col gap-4 text-base leading-relaxed lg:col-span-8">
            <p>
              Before consulting for other businesses, I built{" "}
              <Link href="/work/aiproconstruct" className="link-u text-fg">
                AiProConstruct
              </Link>{" "}
              from the ground up for my family&apos;s electrical contracting company—handling
              estimates, AI blueprint takeoffs, job tracking, invoicing, Stripe payments, and
              QuickBooks sync across web, iOS, and Android.
            </p>
            <p>
              Working inside a real trade business taught me what owners actually care about: tools
              that save hours on Monday morning, never invent numbers behind your back, and fit how
              your crew and office already operate.
            </p>
            <p>
              That experience extends well beyond contractors—supporting small businesses across
              industries including precision machining (my uncle&apos;s shop workflows), aquaponics
              (a family friend&apos;s operational workflows), and paid Lovable website/app
              consulting and build work.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">02</span>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Why &ldquo;Chaos&rdquo;
            </h2>
          </div>
          <div className="text-muted flex flex-col gap-4 text-base leading-relaxed lg:col-span-8">
            <p>
              The name is a personal nod to my late dog, Chaos—and a fitting reminder of what most
              small-business workflows feel like before you organize them. Scattered quotes, missed
              callbacks, five spreadsheets that do not agree, and repetitive admin work after hours.
            </p>
            <p>
              The goal is straightforward: turn daily operational chaos into calm, dependable
              systems you own.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">03</span>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              In-person local first
            </h2>
          </div>
          <div className="text-muted flex flex-col gap-4 text-base leading-relaxed lg:col-span-8">
            <p>
              Instead of guessing over a generic questionnaire, I show up in person at your shop,
              office, or clinic in Murrieta or Temecula, watch where time and follow-ups get lost,
              and map out practical fixes. Follow-ups and build reviews can run virtually whenever
              that is easier for your schedule.
            </p>
            <p>
              If an existing off-the-shelf tool solves the problem better than custom AI, I will
              tell you that upfront.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">04</span>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Service area &amp; hours
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            <div className="border-line bg-surface/50 flex flex-col gap-3 rounded-2xl border p-6">
              <span className="text-subtle font-mono text-xs uppercase">Where we serve</span>
              <p className="text-muted text-sm leading-relaxed">
                Operating as a local Service-Area Business with on-site walkthroughs across:
              </p>
              <ul className="flex flex-wrap gap-1.5">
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
            <div className="border-line bg-surface/50 flex flex-col gap-3 rounded-2xl border p-6">
              <span className="text-subtle font-mono text-xs uppercase">Hours &amp; response</span>
              <p className="text-fg text-base font-medium">{site.hours.display}</p>
              <p className="text-muted text-sm leading-relaxed">
                Closed weekends. Inquiries submitted through the contact page receive a reply within
                one business day.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">05</span>
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Reliability &amp; security
            </h2>
          </div>
          <div className="flex flex-col gap-5 lg:col-span-8">
            <ul className="flex flex-col gap-3">
              {[
                "Human-in-the-loop review on estimates, takeoffs, and customer-facing outputs—never silent AI edits.",
                "Deterministic fallbacks so tools stay usable even if an AI provider is slow or offline.",
                "Strict handling of API keys, client blueprints, and business records.",
              ].map((line) => (
                <li key={line} className="flex gap-3">
                  <Check className="text-accent mt-1 size-4 shrink-0" />
                  <span className="text-muted leading-relaxed">{line}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-6 pt-1 text-sm">
              <Link href="/colophon" className="link-u text-accent">
                Read how this site is secured →
              </Link>
              <Link href="/privacy" className="link-u text-muted hover:text-fg">
                Privacy policy
              </Link>
            </div>
          </div>
        </Reveal>
      </div>

      <Reveal className="border-line bg-surface mt-24 flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 md:flex-row md:items-center md:p-11">
        <div className="flex max-w-[600px] flex-col gap-2">
          <span className="text-accent font-mono text-xs uppercase">Get started</span>
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
            Let&apos;s walk through how your business runs today.
          </h2>
          <p className="text-muted text-[15px] leading-relaxed">
            Available for on-site visits in Murrieta, Temecula, and neighboring Southwest Riverside
            County cities.
          </p>
        </div>
        <TrackedCtaLink
          href="/contact"
          label="Book a Walkthrough"
          location="about_footer"
          className="group bg-accent text-accent-ink flex h-[52px] shrink-0 items-center gap-2.5 rounded-full px-7 font-semibold transition-transform duration-300 hover:scale-[1.03]"
        >
          Book a Walkthrough
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </TrackedCtaLink>
      </Reveal>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/content/site";

const description =
  "Plain-English privacy policy for Chaos AI Systems: how contact form messages, cookie-less analytics, and client project data are handled.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    url: "/privacy",
    title: `Privacy Policy · ${site.name}`,
    description,
  },
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto flex max-w-[1312px] flex-col px-4 pt-16 pb-28 sm:px-8 md:pt-24">
      <header className="flex max-w-[860px] flex-col gap-6">
        <span className="rise text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
          Privacy Policy
        </span>
        <h1
          className="rise text-5xl leading-[0.95] font-semibold tracking-[-0.045em] md:text-[84px]"
          style={{ animationDelay: "0.08s" }}
        >
          Plain-English <span className="text-accent">privacy.</span>
        </h1>
        <p className="rise text-muted text-xl leading-snug" style={{ animationDelay: "0.16s" }}>
          Last updated December 2026. No legalese—just what this site collects, why it does not use
          tracking cookies, and how your inquiry details are handled.
        </p>
      </header>

      <div className="mt-20 flex flex-col gap-16">
        <Reveal as="section" className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">01</span>
            <h2 className="text-2xl font-semibold tracking-tight">Who runs this site</h2>
          </div>
          <p className="text-muted leading-relaxed lg:col-span-8">
            This website is operated by {site.name} ({site.founder}), serving businesses in{" "}
            {site.location} and {site.region}. You can reach us via the{" "}
            <Link href="/contact" className="link-u text-fg">
              contact page
            </Link>
            {site.email ? (
              <>
                {" "}
                or by emailing{" "}
                <a href={`mailto:${site.email}`} className="link-u text-fg">
                  {site.email}
                </a>
              </>
            ) : null}
            .
          </p>
        </Reveal>

        <Reveal as="section" className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">02</span>
            <h2 className="text-2xl font-semibold tracking-tight">Contact form inquiries</h2>
          </div>
          <div className="text-muted flex flex-col gap-4 leading-relaxed lg:col-span-8">
            <p>
              When you submit the contact form, the information you type (name, email, optional
              phone number and company, inquiry type, and message) is validated and sent directly to
              our inbox as a plain-text email through Resend.
            </p>
            <p>
              Inquiries are used solely to reply to your request and discuss potential work. We do
              not store contact form submissions in a website database, write visitor messages to
              application logs, or sell or share your information with data brokers or marketers.
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">03</span>
            <h2 className="text-2xl font-semibold tracking-tight">Cookie-less analytics</h2>
          </div>
          <div className="text-muted flex flex-col gap-4 leading-relaxed lg:col-span-8">
            <p>
              When configured in production, this site uses PostHog in memory-only mode (
              <code className="bg-surface-2 text-fg rounded-md px-1.5 py-0.5 font-mono text-[13px]">
                persistence: &quot;memory&quot;
              </code>
              ) to understand overall page traffic. Nothing is stored in browser cookies,{" "}
              <code className="bg-surface-2 text-fg rounded-md px-1.5 py-0.5 font-mono text-[13px]">
                localStorage
              </code>
              , or{" "}
              <code className="bg-surface-2 text-fg rounded-md px-1.5 py-0.5 font-mono text-[13px]">
                sessionStorage
              </code>
              .
            </p>
            <p>
              Session recording is turned off, Do Not Track (DNT) is honored, and requests are
              proxied through this site&apos;s own{" "}
              <code className="bg-surface-2 text-fg rounded-md px-1.5 py-0.5 font-mono text-[13px]">
                /ingest
              </code>{" "}
              path with no third-party tracking scripts. Technical verification lives on the{" "}
              <Link href="/colophon" className="link-u text-accent">
                colophon page
              </Link>
              .
            </p>
          </div>
        </Reveal>

        <Reveal as="section" className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">04</span>
            <h2 className="text-2xl font-semibold tracking-tight">Client confidentiality</h2>
          </div>
          <p className="text-muted leading-relaxed lg:col-span-8">
            Operational notes, blueprints, pricing sheets, and customer records reviewed during an
            in-person workflow audit or custom build are kept confidential and scoped to your
            engagement. Case studies published on this site never include private client files or
            unblurred customer identifiers.
          </p>
        </Reveal>

        <Reveal as="section" className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">05</span>
            <h2 className="text-2xl font-semibold tracking-tight">California privacy rights</h2>
          </div>
          <p className="text-muted leading-relaxed lg:col-span-8">
            If you are a California resident, you have the right to ask what inquiry information we
            hold from our email correspondence and to request deletion of that correspondence at any
            time, subject to basic legal or tax record-keeping obligations for active client
            engagements.
          </p>
        </Reveal>

        <Reveal as="section" className="grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-4">
            <span className="text-subtle font-mono text-[13px]">06</span>
            <h2 className="text-2xl font-semibold tracking-tight">
              Questions or deletion requests
            </h2>
          </div>
          <div className="text-muted flex flex-col gap-3 leading-relaxed lg:col-span-8">
            <p>
              To ask about your data or request deletion of past inquiry emails, reach out via the{" "}
              <Link href="/contact" className="link-u text-fg">
                contact form
              </Link>
              {site.email ? (
                <>
                  {" "}
                  or email{" "}
                  <a href={`mailto:${site.email}`} className="link-u text-accent">
                    {site.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

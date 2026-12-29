import type { Metadata } from "next";
import Link from "next/link";
import { TrackedPhoneLink } from "@/components/analytics/TrackedLink";
import { ContactForm } from "@/components/home/ContactForm";
import { site } from "@/content/site";

const description =
  "Book an in-person AI workflow walkthrough or request custom automation in Murrieta, Temecula, and Southwest Riverside County. Reply within one business day.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: {
    url: "/contact",
    title: `Contact · ${site.name}`,
    description,
  },
};

export default function ContactPage() {
  const telHref = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, "")}` : null;

  return (
    <article className="mx-auto flex max-w-[1312px] flex-col px-4 pt-16 pb-28 sm:px-8 md:pt-24">
      <header className="flex max-w-[820px] flex-col gap-6">
        <span className="rise text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
          Contact · {site.location}
        </span>
        <h1
          className="rise text-5xl leading-[0.95] font-semibold tracking-[-0.045em] md:text-[84px]"
          style={{ animationDelay: "0.08s" }}
        >
          Let&apos;s look at your <span className="text-accent">workflow.</span>
        </h1>
        <p
          className="rise text-muted max-w-[640px] text-xl leading-snug"
          style={{ animationDelay: "0.16s" }}
        >
          Tell me what is taking too much manual time or where leads are slipping. You will hear
          back within one business day.
        </p>
      </header>

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <ContactForm email={site.email} />
          <div className="border-line bg-surface/40 grid gap-5 rounded-3xl border p-6 sm:grid-cols-2 sm:p-7">
            <div className="flex flex-col gap-1.5">
              <span className="text-accent font-mono text-xs uppercase">Fixed quotes</span>
              <p className="text-muted text-sm leading-relaxed">
                Every build receives a fixed quote after the walkthrough—no surprise hourly bills or
                open-ended retainers.
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-accent font-mono text-xs uppercase">30-day audit credit</span>
              <p className="text-muted text-sm leading-relaxed">
                Start with the $750 flat AI &amp; Workflow Audit. It is 100% credited toward any
                build started within 30 days.
              </p>
            </div>
          </div>
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:col-span-5">
          <div className="border-line bg-surface/50 flex flex-col gap-3 rounded-3xl border p-5 sm:p-6">
            <span className="text-accent font-mono text-xs uppercase">Direct contact</span>
            <dl className="flex flex-col gap-3 text-sm">
              {site.email ? (
                <div className="flex flex-col gap-1">
                  <dt className="text-subtle font-mono text-xs uppercase">Email</dt>
                  <dd>
                    <a href={`mailto:${site.email}`} className="link-u text-fg text-base">
                      {site.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              {site.phone && telHref ? (
                <div className="flex flex-col gap-1">
                  <dt className="text-subtle font-mono text-xs uppercase">Phone</dt>
                  <dd>
                    <TrackedPhoneLink
                      href={telHref}
                      location="contact_page_direct"
                      className="link-u text-fg text-base"
                    >
                      {site.phone}
                    </TrackedPhoneLink>
                  </dd>
                </div>
              ) : null}
              <div className="flex flex-col gap-1">
                <dt className="text-subtle font-mono text-xs uppercase">Business hours</dt>
                <dd className="text-fg text-base">{site.hours.display}</dd>
              </div>
              <div className="flex flex-col gap-1">
                <dt className="text-subtle font-mono text-xs uppercase">Response time</dt>
                <dd className="text-muted">Within one business day</dd>
              </div>
            </dl>
          </div>

          <div className="border-line flex flex-col gap-3 rounded-3xl border p-5 sm:p-6">
            <span className="text-subtle font-mono text-xs uppercase">What happens next</span>
            <ol className="text-muted flex flex-col gap-2.5 text-[15px] leading-relaxed">
              <li>
                <span className="text-fg font-medium">1. Quick reply:</span> We pick a time for an
                on-site walkthrough at your Murrieta/Temecula location or a short call.
              </li>
              <li>
                <span className="text-fg font-medium">2. Workflow map:</span> We look at the real
                spreadsheets, inbox, or paperwork slowing your week down.
              </li>
              <li>
                <span className="text-fg font-medium">3. Fixed quotes:</span> You get a 1-page
                roadmap with your top 3 time-savers and fixed quotes for any build—no surprise
                hourly bills. The $750 audit is 100% credited toward any build started within 30
                days.
              </li>
            </ol>
          </div>

          <div className="border-line flex flex-col gap-3 rounded-3xl border p-5 sm:p-6">
            <span className="text-subtle font-mono text-xs uppercase">Service area</span>
            <p className="text-muted text-[15px] leading-relaxed">
              In-person visits available across {site.region} (virtual sessions available too):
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
            <p className="text-subtle pt-1 text-xs leading-relaxed">
              Inquiries go straight to email and are not stored in a database.{" "}
              <Link href="/privacy" className="link-u text-fg whitespace-nowrap">
                Read the privacy policy
              </Link>
              .
            </p>
          </div>
        </aside>
      </div>
    </article>
  );
}

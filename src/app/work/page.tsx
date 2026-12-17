import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ProjectCover } from "@/components/home/ProjectCover";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { featuredProjects, moreWork, type FeaturedProject } from "@/content/projects";
import { site } from "@/content/site";

const description =
  "Production case studies shipped by Chaos AI Systems: electrical contracting operations, AI blueprint takeoffs, private client platforms, voice tools, and local business websites.";

export const metadata: Metadata = {
  title: "Work",
  description,
  alternates: { canonical: "/work" },
  openGraph: {
    url: "/work",
    title: `Work · ${site.name}`,
    description,
  },
};

const spanClass: Record<FeaturedProject["span"], string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
};

const focusTags = ["AI Automation", "Custom Operations", "Client Platforms"] as const;

export default function WorkPage() {
  return (
    <article className="mx-auto flex max-w-[1312px] flex-col px-4 pt-16 pb-28 sm:px-8 md:pt-24">
      <header className="flex max-w-[900px] flex-col gap-6">
        <span className="rise text-accent font-mono text-[13px] tracking-[0.1em] uppercase">
          Shipped work
        </span>
        <h1
          className="rise text-5xl leading-[0.95] font-semibold tracking-[-0.045em] md:text-[84px]"
          style={{ animationDelay: "0.08s" }}
        >
          Real systems running <span className="text-accent">real operations.</span>
        </h1>
        <p
          className="rise text-muted max-w-[680px] text-xl leading-snug"
          style={{ animationDelay: "0.16s" }}
        >
          Every case study below uses real captures from live software—no staged mockups. Select any
          project to read the workflow problem, architecture, and human-in-the-loop safeguards.
        </p>
        <ul className="rise flex flex-wrap gap-2.5 pt-1" style={{ animationDelay: "0.24s" }}>
          {focusTags.map((tag) => (
            <li
              key={tag}
              className="border-line text-muted rounded-full border px-3.5 py-1.5 font-mono text-xs"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-16 grid grid-cols-12 gap-5">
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
      </section>

      <Reveal className="border-line bg-surface mt-24 flex flex-col items-start justify-between gap-6 rounded-3xl border p-8 md:flex-row md:items-center md:p-11">
        <div className="flex max-w-[600px] flex-col gap-2">
          <span className="text-accent font-mono text-xs uppercase">Your workflow</span>
          <h2 className="text-2xl font-semibold tracking-tight md:text-4xl">
            Want a system built around how your team works?
          </h2>
          <p className="text-muted text-[15px] leading-relaxed">
            Tell me what slows your week down, or explore how an in-person Murrieta &amp; Temecula
            workflow audit starts.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="group bg-accent text-accent-ink flex h-[52px] items-center gap-2.5 rounded-full px-7 font-semibold transition-transform duration-300 hover:scale-[1.03]"
          >
            Book a Walkthrough
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
          <Link
            href="/services"
            className="border-line-strong hover:border-subtle flex h-[52px] items-center rounded-full border px-6 transition-colors duration-300"
          >
            View services
          </Link>
        </div>
      </Reveal>
    </article>
  );
}

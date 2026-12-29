"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Menu, X } from "@/components/ui/icons";
import { site } from "@/content/site";
import { captureEvent } from "@/lib/analytics";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

/** Frosted header that hides while scrolling down and returns on scroll up. */
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(y > previous && y > 160);
  });

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <motion.header
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
      className="border-line bg-bg/70 sticky top-0 z-40 border-b backdrop-blur-xl"
    >
      <div className="mx-auto flex h-[72px] max-w-[1312px] items-center justify-between gap-4 px-4 sm:px-8">
        <Link
          href="/"
          onClick={() => setOpenPath(null)}
          className="flex items-center"
          aria-label={`${site.name}, home`}
        >
          <BrandMark variant="horizontal" size={34} />
        </Link>

        <nav aria-label="Primary" className="text-muted hidden gap-9 text-sm md:flex">
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`link-u hover:text-fg ${active ? "text-fg" : ""}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-muted hidden items-center gap-2 font-mono text-xs lg:flex">
            <span className="pulse-dot bg-ok size-2 rounded-full" aria-hidden="true" />
            Serving Murrieta &amp; Temecula
          </span>
          <Link
            href="/contact"
            onClick={() =>
              captureEvent("cta_click", {
                label: "Book a Walkthrough",
                destination: "/contact",
                location: "header_desktop",
              })
            }
            className="bg-fg text-bg hidden h-10 items-center rounded-full px-[18px] text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] sm:flex"
          >
            Book a Walkthrough
          </Link>
          <button
            type="button"
            onClick={() => setOpenPath(menuOpen ? null : pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="border-line-strong text-fg flex size-10 items-center justify-center rounded-full border md:hidden"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-nav" className="border-line bg-bg border-t px-4 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {[...links, { href: "/contact", label: "Contact" }].map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                    active ? "bg-surface text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-line mt-4 flex flex-col gap-4 border-t pt-4">
            <span className="text-muted flex items-center gap-2 font-mono text-xs">
              <span className="pulse-dot bg-ok size-2 rounded-full" aria-hidden="true" />
              Serving {site.location}
            </span>
            <Link
              href="/contact"
              onClick={() => {
                captureEvent("cta_click", {
                  label: "Book a Walkthrough",
                  destination: "/contact",
                  location: "header_mobile",
                });
                setOpenPath(null);
              }}
              className="bg-accent text-accent-ink flex h-11 w-full items-center justify-center rounded-full text-sm font-semibold"
            >
              Book a Walkthrough
            </Link>
          </div>
        </div>
      ) : null}
    </motion.header>
  );
}

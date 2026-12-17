import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { site } from "@/content/site";

const footerLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/colophon", label: "Colophon" },
] as const;

export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="text-subtle mx-auto flex max-w-[1312px] flex-col gap-5 px-4 py-8 text-sm sm:px-8 md:flex-row md:items-center md:justify-between">
        <span className="flex items-center gap-2.5">
          <BrandMark variant="icon" size={20} />
          <span>
            © {new Date().getFullYear()} {site.name} · {site.location}
          </span>
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {footerLinks.map((link) => (
            <Link key={link.href} className="link-u hover:text-fg" href={link.href}>
              {link.label}
            </Link>
          ))}
          <a className="link-u hover:text-fg" href={site.github} rel="noopener noreferrer">
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}

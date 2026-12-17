import { BrandMark } from "@/components/brand/BrandMark";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-line border-t">
      <div className="text-subtle mx-auto flex max-w-[1312px] flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="flex items-center gap-2.5">
          <BrandMark variant="icon" size={20} />
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
        </span>
        <nav aria-label="Footer" className="flex gap-7">
          <a className="link-u hover:text-fg" href={site.github} rel="noopener noreferrer">
            GitHub
          </a>
          <a className="link-u hover:text-fg" href="/colophon">
            Colophon
          </a>
        </nav>
      </div>
    </footer>
  );
}

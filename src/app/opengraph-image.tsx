import { ogSize, renderOgCard } from "@/lib/og";
import { site } from "@/content/site";

export const alt = `${site.name} — Local AI Consulting for Murrieta & Temecula`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgCard({
    eyebrow: site.tagline,
    title: "Practical AI systems for local businesses.",
    body: site.description,
  });
}

import { ImageResponse } from "next/og";
import { brandMarkPaths, brandPalette } from "@/components/brand/BrandMark";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

type Card = { eyebrow: string; title: string; body: string };

/** Link-preview image in the site's style: dark ground, Chaos AI Systems lockup, lime accent. */
export function renderOgCard({ eyebrow, title, body }: Card) {
  const palette = brandPalette.dark;
  const host = new URL(site.url).host;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: palette.bg,
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
        color: palette.primary,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width={56} height={56} viewBox="0 0 64 64" fill="none">
            <rect
              x="0.75"
              y="0.75"
              width="62.5"
              height="62.5"
              rx="13.5"
              fill={palette.bg}
              stroke={palette.tileBorder}
              strokeWidth={1.5}
            />
            <path
              d={brandMarkPaths.outer}
              stroke={palette.outer}
              strokeWidth={3.6}
              strokeLinejoin="miter"
              strokeLinecap="butt"
            />
            <path
              d={brandMarkPaths.center}
              stroke={palette.center}
              strokeWidth={3.6}
              strokeLinejoin="miter"
              strokeLinecap="butt"
            />
            <path
              d={brandMarkPaths.inner}
              stroke={palette.outer}
              strokeWidth={3.6}
              strokeLinejoin="miter"
              strokeLinecap="butt"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div
              style={{
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: 1.5,
                lineHeight: 1.05,
                color: palette.primary,
              }}
            >
              {site.wordmarkPrimary}
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 4.5,
                lineHeight: 1.2,
                color: palette.secondary,
              }}
            >
              {site.wordmarkSecondary}
            </div>
          </div>
        </div>
        <div style={{ fontSize: 20, letterSpacing: 0.5, color: palette.secondary }}>{host}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 20, letterSpacing: 3, color: palette.center }}>
          {eyebrow.toUpperCase()}
        </div>
        <div
          style={{
            fontSize: 74,
            fontWeight: 700,
            letterSpacing: -2.5,
            lineHeight: 1.04,
            color: palette.primary,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 28, color: palette.secondary, lineHeight: 1.35, maxWidth: 980 }}>
          {body}
        </div>
      </div>
    </div>,
    ogSize,
  );
}

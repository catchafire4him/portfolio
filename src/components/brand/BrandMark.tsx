import { site } from "@/content/site";

/**
 * Option 2 Geometric Three-Bar Octagonal "C" Monogram on a 64x64 coordinate grid.
 * Three concentric 7-facet octagonal rails with 45-degree chamfers, strokeWidth 3.6,
 * and a uniform 2.9-unit gap across horizontal, vertical, and diagonal edges.
 */
export const brandMarkPaths = {
  outer: "M 55 22.5 L 41.5 9 L 22.5 9 L 9 22.5 L 9 41.5 L 22.5 55 L 41.5 55 L 55 41.5",
  center:
    "M 48.5 25.2 L 38.8 15.5 L 25.2 15.5 L 15.5 25.2 L 15.5 38.8 L 25.2 48.5 L 38.8 48.5 L 48.5 38.8",
  inner: "M 42 27.9 L 36.1 22 L 27.9 22 L 22 27.9 L 22 36.1 L 27.9 42 L 36.1 42 L 42 36.1",
} as const;

export const brandPalette = {
  dark: {
    bg: "#0b0b0c",
    tileBorder: "#2a2a30",
    outer: "#ededec",
    center: "#d4ff3f",
    primary: "#ededec",
    secondary: "#a1a1a8",
  },
  light: {
    bg: "#ffffff",
    tileBorder: "#e4e4e7",
    outer: "#0b0b0c",
    center: "#84cc16",
    primary: "#0b0b0c",
    secondary: "#52525b",
  },
} as const;

export type BrandTheme = keyof typeof brandPalette;
export type BrandVariant = "icon" | "horizontal" | "stacked";

type BrandIconProps = {
  size?: number;
  theme?: BrandTheme;
  withTile?: boolean;
  className?: string;
};

/** Standalone geometric three-bar octagonal "C" monogram SVG. */
export function BrandIcon({
  size = 34,
  theme = "dark",
  withTile = true,
  className,
}: BrandIconProps) {
  const palette = brandPalette[theme];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className ? `shrink-0 ${className}` : "shrink-0"}
    >
      {withTile ? (
        <rect
          x="0.75"
          y="0.75"
          width="62.5"
          height="62.5"
          rx="13.5"
          fill={palette.bg}
          stroke={palette.tileBorder}
          strokeWidth="1.5"
        />
      ) : null}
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
  );
}

type BrandMarkProps = {
  variant?: BrandVariant;
  theme?: BrandTheme;
  size?: number;
  withTile?: boolean;
  className?: string;
};

/** Reusable Chaos AI Systems mark supporting icon-only, horizontal, and stacked lockups. */
export function BrandMark({
  variant = "horizontal",
  theme = "dark",
  size,
  withTile = true,
  className,
}: BrandMarkProps) {
  const resolvedSize = size ?? (variant === "stacked" ? 56 : 34);
  const icon = <BrandIcon size={resolvedSize} theme={theme} withTile={withTile} />;

  if (variant === "icon") {
    return className ? (
      <span className={`inline-flex items-center ${className}`}>{icon}</span>
    ) : (
      icon
    );
  }

  const primaryTone = theme === "dark" ? "text-fg" : "text-[#0b0b0c]";
  const secondaryTone = theme === "dark" ? "text-muted" : "text-[#52525b]";

  if (variant === "stacked") {
    return (
      <span className={`inline-flex flex-col items-center gap-3 text-center ${className ?? ""}`}>
        {icon}
        <span className="flex flex-col items-center gap-1">
          <span
            className={`font-sans text-lg leading-none font-semibold tracking-[0.12em] ${primaryTone}`}
          >
            {site.wordmarkPrimary}
          </span>
          <span
            className={`font-mono text-[11px] leading-none font-medium tracking-[0.24em] uppercase ${secondaryTone}`}
          >
            {site.wordmarkSecondary}
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      {icon}
      <span className="flex flex-col gap-1">
        <span
          className={`font-sans text-[15px] leading-none font-semibold tracking-[0.06em] ${primaryTone}`}
        >
          {site.wordmarkPrimary}
        </span>
        <span
          className={`font-mono text-[10px] leading-none font-medium tracking-[0.2em] uppercase ${secondaryTone}`}
        >
          {site.wordmarkSecondary}
        </span>
      </span>
    </span>
  );
}

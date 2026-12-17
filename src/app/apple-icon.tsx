import { ImageResponse } from "next/og";
import { brandMarkPaths, brandPalette } from "@/components/brand/BrandMark";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  const palette = brandPalette.dark;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: palette.bg,
      }}
    >
      <svg width={132} height={132} viewBox="0 0 64 64" fill="none">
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
    </div>,
    size,
  );
}

import { ImageResponse } from "next/og";

// Square raster logo for structured data (Organization.logo, Article
// publisher): Google wants a crawlable PNG/JPG of at least 112×112.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b6e4f",
          color: "#ffffff",
          fontSize: 200,
          fontWeight: 700,
          letterSpacing: -6,
          fontFamily: "serif",
        }}
      >
        POT
      </div>
    ),
    { width: 512, height: 512 }
  );
}

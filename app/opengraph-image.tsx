import { ImageResponse } from "next/og";
import { site } from "@/content/landing";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#0c0d10",
        color: "#ffffff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: 44,
          fontWeight: 800,
        }}
      >
        <span>Seats</span>
        <span style={{ color: "#f5b700" }}>IQ</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: -3,
        }}
      >
        <span>Find your next</span>
        <span style={{ color: "#f5b700" }}>live event.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 24,
          color: "rgba(255,255,255,0.65)",
        }}
      >
        Football · Concerts · Sports · Comedy
      </div>
    </div>,
    size,
  );
}

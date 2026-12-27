import { ImageResponse } from "next/og";
import { heroData } from "@/data/personal";
import { siteTitle } from "@/lib/site";

// The picture shown when the site is shared (also used for X/Twitter).
export const alt = siteTitle;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0e0f11";
const PAPER = "#e6e7e9";
const MUTED = "#8f9197";
const BRAND = "#ff4a3d";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: INK,
          color: PAPER,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: MUTED }}>
          <span>Portfolio</span>
          <span>{heroData.location}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 176, lineHeight: 0.95, letterSpacing: -7 }}>
          <span>{heroData.firstName}</span>
          <span style={{ color: BRAND }}>{heroData.lastName}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 40 }}>
          <div style={{ width: 20, height: 20, borderRadius: 10, marginRight: 20, background: BRAND }} />
          <span>{heroData.role}</span>
        </div>
      </div>
    ),
    size
  );
}

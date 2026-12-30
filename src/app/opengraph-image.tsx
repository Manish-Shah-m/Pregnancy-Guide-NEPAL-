import { ImageResponse } from "next/og";

export const alt = "Pregnancy Guide Nepal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b1330", color: "#f7f1e8", padding: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 34 }}>
          <div style={{ width: 64, height: 64, borderRadius: 32, background: "#ea7458", display: "flex" }} />Pregnancy Guide Nepal
        </div>
        <div style={{ fontSize: 78, lineHeight: 1.05, display: "flex", maxWidth: 940 }}>Every mother deserves the right guidance at every stage.</div>
        <div style={{ fontSize: 30, color: "#b7aadb", display: "flex" }}>Week by week · Nepali nutrition · Baby care · Care near you</div>
      </div>
    ),
    size,
  );
}

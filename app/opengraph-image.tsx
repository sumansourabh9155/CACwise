import { ImageResponse } from "next/og";

export const alt = "CACwise: Scale your ad spend. Not your CAC.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "linear-gradient(180deg,#faf9f6 0%,#d4e7e9 60%,#d5d591 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, color: "#171717", display: "flex" }}>
          CAC<span style={{ fontWeight: 500 }}>wise</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
          <span style={{ color: "#171717" }}>Scale your ad spend.</span>
          <span style={{ color: "#ff6a3a" }}>Not your CAC.</span>
        </div>
        <div style={{ fontSize: 30, color: "#45423d", display: "flex" }}>Free 20-point audit · cacwise.com</div>
      </div>
    ),
    size,
  );
}

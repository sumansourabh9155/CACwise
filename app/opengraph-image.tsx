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
          background: "#0d0d0d",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 800, color: "#f2f2f0", display: "flex" }}>
          CAC<span style={{ fontWeight: 500 }}>wise</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3 }}>
          <span style={{ color: "#f2f2f0" }}>Scale your ad spend.</span>
          <span style={{ color: "#fd7140" }}>Not your CAC.</span>
        </div>
        <div style={{ fontSize: 30, color: "#bdbbb5", display: "flex" }}>Free 20-point audit · cacwise.com</div>
      </div>
    ),
    size,
  );
}

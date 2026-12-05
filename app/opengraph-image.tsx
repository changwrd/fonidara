import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#0b0b0f",
        fontFamily: "system-ui",
      }}
    >
      <svg width="120" height="60" viewBox="0 0 160 80" fill="none">
        <path d="M0 12 L80 68" stroke="#3f3f46" strokeWidth="1.5" />
        <path d="M160 12 L80 68" stroke="#3f3f46" strokeWidth="1.5" />
        <circle cx="80" cy="68" r="3" fill="#f0b90b" />
        <circle
          cx="80"
          cy="68"
          r="8"
          stroke="#f0b90b"
          strokeOpacity="0.3"
          strokeWidth="1"
        />
      </svg>
      <div
        style={{
          color: "#f4f3f1",
          fontSize: 72,
          marginTop: 32,
          letterSpacing: "-0.03em",
        }}
      >
        Fonidara
      </div>
      <div style={{ color: "#a8a6a0", fontSize: 28, marginTop: 16 }}>
        The risk management layer for on-chain traders.
      </div>
    </div>,
    { ...size },
  );
}

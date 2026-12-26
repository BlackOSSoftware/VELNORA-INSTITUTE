import { ImageResponse } from "next/og";

export const alt = "Prime Market Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(135deg, #0a1729 0%, #10233d 55%, #12756d 100%)",
          color: "white",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#c6a14a",
          }}
        >
          Market research desk
        </div>
        <div style={{ marginTop: 24, fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>
          Prime Market Solutions
        </div>
        <div style={{ marginTop: 24, fontSize: 28, color: "rgba(255,255,255,0.78)" }}>
          Signals, learning, and market guidance with clarity over noise.
        </div>
      </div>
    ),
    size,
  );
}

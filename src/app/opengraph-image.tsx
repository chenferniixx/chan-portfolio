import { ImageResponse } from "next/og";

export const alt = "Chan Boonpituck — Frontend Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 90,
          background: "radial-gradient(circle at 20% 20%, #123a6b 0%, #05070a 60%)",
          color: "white",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#5eb0ff", display: "flex" }}>CHAN.DEV · AVAILABLE FOR WORK</div>
        <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1.05, marginTop: 28, display: "flex", flexWrap: "wrap" }}>
          I build interfaces people remember.
        </div>
        <div style={{ fontSize: 34, color: "#9dabb9", marginTop: 36, display: "flex" }}>
          Frontend Developer · React · Next.js · TypeScript
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const alt = "Doniyor — Full-stack engineer, Tashkent";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#f5f6f3",
          color: "#14171a",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, color: "#2a4cff", display: "flex" }}>
          FULL-STACK ENGINEER · TASHKENT
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
          <span>Doniyor</span>
          <span style={{ color: "#5b6169", fontSize: 44, fontWeight: 400, marginTop: 20 }}>
            Websites, web apps and Telegram bots
          </span>
        </div>
        <div style={{ fontSize: 28, color: "#5b6169", display: "flex" }}>
          React · Next.js · Node.js · Python
        </div>
      </div>
    ),
    size,
  );
}

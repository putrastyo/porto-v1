import { ImageResponse } from "next/og";

export const alt =
  "Putra Setyonugroho — Software Engineering Student, Backend & DevOps Engineer";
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
          backgroundColor: "#fafaf9",
          color: "#171717",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #e5e5e5",
            paddingBottom: "24px",
            fontSize: "18px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#737373",
          }}
        >
          <span>Putra Setyonugroho / Portfolio</span>
          <span>2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "18px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#3d7a4e",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: "#3d7a4e",
                display: "flex",
              }}
            />
            Backend &amp; DevOps
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "76px",
              lineHeight: 1.04,
              letterSpacing: "-0.04em",
              fontWeight: 600,
            }}
          >
            <span>Building systems.</span>
            <span>Solving problems.</span>
            <span style={{ color: "#737373" }}>Engineering software.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #e5e5e5",
            paddingTop: "24px",
            fontSize: "18px",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#737373",
          }}
        >
          <span>North Jakarta, Indonesia</span>
          <span>Backend · DevOps · Systems</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

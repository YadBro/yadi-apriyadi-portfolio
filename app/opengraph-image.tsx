import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — Full-Stack & Mobile Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#09090b",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.22), transparent 45%), radial-gradient(rgba(250, 250, 250, 0.06) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 28px 28px",
          padding: "72px",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px", fontSize: 24 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 9999,
              backgroundColor: "#10b981",
            }}
          />
          <span style={{ color: "#fafafa", fontWeight: 600 }}>yadi</span>
          <span style={{ color: "#10b981" }}>/</span>
          <span style={{ color: "#a1a1aa" }}>apriyadi</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 32, color: "#10b981", fontWeight: 500 }}>
            Full-Stack Developer · Mobile &amp; Cloud/AI-Assisted Builder
          </div>
          <div style={{ fontSize: 22, color: "#a1a1aa", maxWidth: "820px", lineHeight: 1.4 }}>
            3+ years building production web apps, cross-platform mobile apps, and internal
            systems. AWS AI Academy 2026.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #27272a",
            paddingTop: "24px",
            fontSize: 20,
            color: "#a1a1aa",
          }}
        >
          <span>{profile.location}</span>
          <span>yadi-apriyadi-portfolio.vercel.app</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

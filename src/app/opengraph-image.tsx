import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["C# / .NET", "SQL Server", "React · Next.js", "React Native"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#1c1b18",
          background:
            "radial-gradient(circle at 12% 15%, #c3dcd1 0%, transparent 45%), radial-gradient(circle at 90% 90%, #b3d1e6 0%, transparent 45%), radial-gradient(circle at 95% 10%, #f6cfa6 0%, transparent 40%), #f7f4ee",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#255a4a",
            fontWeight: 600,
          }}
        >
          Portafolio
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 92,
            fontWeight: 700,
            letterSpacing: -2,
            lineHeight: 1.05,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 16,
            fontSize: 48,
            fontWeight: 600,
            color: "#2f6f5c",
          }}
        >
          {profile.role}
        </div>
        <div style={{ display: "flex", marginTop: 56, gap: 16 }}>
          {chips.map((chip) => (
            <div
              key={chip}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.8)",
                border: "2px solid #c3dcd1",
                fontSize: 28,
                fontWeight: 600,
                color: "#1f493d",
              }}
            >
              {chip}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            position: "absolute",
            right: 80,
            bottom: 56,
            fontSize: 28,
            color: "#7a766b",
          }}
        >
          matiasruhl.com
        </div>
      </div>
    ),
    { ...size },
  );
}

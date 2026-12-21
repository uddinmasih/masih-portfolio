import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/profile";

export const alt = "Masih Uddin — Full Stack Developer & AI/LLM Enthusiast";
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
          padding: "64px 72px",
          backgroundColor: "#090B10",
          backgroundImage:
            "radial-gradient(circle at 82% 16%, rgba(139,92,246,0.42) 0%, rgba(9,11,16,0) 46%), radial-gradient(circle at 8% 96%, rgba(56,189,248,0.28) 0%, rgba(9,11,16,0) 42%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-90px",
            width: "460px",
            height: "460px",
            borderRadius: "50%",
            border: "1px solid rgba(167,139,250,0.28)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "-30px",
            top: "10px",
            width: "320px",
            height: "320px",
            borderRadius: "50%",
            border: "1px dashed rgba(56,189,248,0.3)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundImage: "linear-gradient(135deg, #A78BFA 0%, #8B5CF6 50%, #38BDF8 100%)",
                color: "#090B10",
                fontSize: "24px",
                fontWeight: 800,
                letterSpacing: "-1px",
              }}
            >
              MU
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.02em" }}>Masih Uddin</span>
              <span style={{ fontSize: "13px", letterSpacing: "3px", color: "#8F98AB", fontFamily: "monospace" }}>
                FULL STACK · AI / LLM
              </span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 18px",
              borderRadius: "999px",
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(255,255,255,0.04)",
              fontSize: "15px",
              color: "#C9D0DE",
              fontFamily: "monospace",
            }}
          >
            <span style={{ width: "9px", height: "9px", borderRadius: "50%", backgroundColor: "#34D399" }} />
            PORTFOLIO / 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "980px" }}>
          <span
            style={{
              fontSize: "15px",
              letterSpacing: "4px",
              color: "#A78BFA",
              fontFamily: "monospace",
              marginBottom: "22px",
            }}
          >
            FULL STACK DEVELOPER · AI &amp; LLM ENTHUSIAST
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "74px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-3px",
            }}
          >
            <span>Building intelligent solutions</span>
            <span>
              through <span style={{ color: "#A78BFA" }}>code &amp; AI.</span>
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px", fontFamily: "monospace", fontSize: "14px", color: "#B7BFCE" }}>
            <span
              style={{
                padding: "9px 16px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              LLM Training &amp; Evaluation
            </span>
            <span
              style={{
                padding: "9px 16px",
                borderRadius: "8px",
                border: "1px solid rgba(255,255,255,0.12)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              Full Stack Development
            </span>
          </div>
          <span style={{ fontSize: "17px", color: "#8F98AB", fontFamily: "monospace" }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/profile";

export const alt = "Masih Uddin — Full Stack Developer & AI/LLM Enthusiast";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PAPER = "#f7f3ea";
const SHEET = "#fbf8f1";
const INK = "#211c16";
const INK_SOFT = "#5a5147";
const MUTED = "#8a8072";
const RULE = "rgba(33,28,22,0.18)";
const ACCENT = "#b83a1e";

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
          padding: "56px 64px",
          backgroundColor: PAPER,
          color: INK,
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "10px",
                display: "flex",
                backgroundColor: INK,
              }}
            >
              <svg viewBox="0 0 64 64" width="52" height="52" fill="none">
                <path
                  d="M17 45V21.5L32 35.5L47 21.5V45"
                  stroke={PAPER}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M45.5 12.5 48 15.5 53 9"
                  stroke="#e88569"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "22px", fontWeight: 600 }}>Masih Uddin</span>
              <span style={{ fontSize: "15px", color: INK_SOFT }}>Full Stack Developer · AI / LLM enthusiast</span>
            </div>
          </div>
          <span style={{ fontSize: "15px", color: MUTED }}>Portfolio / 2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "1000px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "22px" }}>
            <span style={{ width: "22px", height: "20px", display: "flex" }}>
              <svg viewBox="0 0 14 14" width="22" height="20" fill="none">
                <path d="M1.8 8.1 5.3 11.5 12.3 2.4" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span style={{ fontSize: "16px", fontWeight: 600, letterSpacing: "1.6px", color: INK_SOFT }}>
              PROFILE REVIEW
            </span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "76px",
              fontWeight: 500,
              lineHeight: 1.04,
              letterSpacing: "-2px",
              fontFamily: "serif",
            }}
          >
            <span>I build full-stack software</span>
            <span style={{ display: "flex", gap: "14px" }}>
              <span>and</span>
              <span style={{ color: ACCENT }}>evaluate AI models.</span>
            </span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "12px", fontSize: "16px", color: INK_SOFT }}>
            <span style={{ padding: "9px 16px", borderRadius: "6px", border: `1px solid ${RULE}`, backgroundColor: SHEET }}>
              LLM Training &amp; Evaluation
            </span>
            <span style={{ padding: "9px 16px", borderRadius: "6px", border: `1px solid ${RULE}`, backgroundColor: SHEET }}>
              Full Stack Development
            </span>
          </div>
          <span style={{ fontSize: "17px", color: MUTED }}>
            {siteConfig.url.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}

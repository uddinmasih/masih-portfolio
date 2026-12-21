import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";

export const alt = "Masih Uddin — Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const PAPER = "#f7f3ea";
const SHEET = "#fbf8f1";
const INK = "#211c16";
const INK_SOFT = "#5a5147";
const MUTED = "#8a8072";
const RULE = "rgba(33,28,22,0.18)";
const ACCENT = "#b83a1e";

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const title = project?.title ?? "Project Case Study";
  const category = project?.category ?? "Portfolio";
  const summary = project?.summary ?? "A project case study by Masih Uddin.";
  const tech = project?.tech.slice(0, 3) ?? [];
  const titleSize = title.length > 34 ? 58 : 70;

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
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ width: "20px", height: "20px", display: "flex" }}>
              <svg viewBox="0 0 14 14" width="20" height="20" fill="none">
                <path d="M1.8 8.1 5.3 11.5 12.3 2.4" stroke={ACCENT} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "1.4px", color: INK_SOFT }}>
              CASE STUDY · {category.toUpperCase()}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "17px", fontWeight: 600 }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                display: "flex",
                backgroundColor: INK,
              }}
            >
              <svg viewBox="0 0 64 64" width="40" height="40" fill="none">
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
            Masih Uddin
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "1020px" }}>
          <span style={{ fontSize: "15px", fontWeight: 600, letterSpacing: "1.2px", color: ACCENT, marginBottom: "18px" }}>
            {project?.status ?? "Case study"} · {project?.period ?? "2026"}
          </span>
          <div
            style={{
              display: "flex",
              fontSize: `${titleSize}px`,
              fontWeight: 500,
              lineHeight: 1.06,
              letterSpacing: "-1.8px",
              fontFamily: "serif",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: "23px", lineHeight: 1.45, color: INK_SOFT, marginTop: "22px" }}>
            {summary.length > 150 ? `${summary.slice(0, 147)}…` : summary}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "10px", fontSize: "15px", color: INK_SOFT }}>
            {tech.map((item) => (
              <span
                key={item}
                style={{
                  padding: "9px 15px",
                  borderRadius: "6px",
                  border: `1px solid ${RULE}`,
                  backgroundColor: SHEET,
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <span style={{ fontSize: "17px", color: MUTED }}>masihuddin.dev</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

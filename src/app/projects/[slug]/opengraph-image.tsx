import { ImageResponse } from "next/og";
import { getProject, projects } from "@/content/projects";

export const alt = "Masih Uddin — Project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const accentMap: Record<string, string> = {
  violet: "#A78BFA",
  cyan: "#7DD3FC",
  emerald: "#6EE7B7",
  sky: "#7DD3FC",
  amber: "#FCD34D",
};

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const accent = project ? accentMap[project.accent] : "#A78BFA";
  const title = project?.title ?? "Project Case Study";
  const category = project?.category ?? "Portfolio";
  const summary = project?.summary ?? "A project case study by Masih Uddin.";
  const tech = project?.tech.slice(0, 3) ?? [];
  const titleSize = title.length > 34 ? 58 : 72;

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
            "radial-gradient(circle at 86% 10%, rgba(139,92,246,0.34) 0%, rgba(9,11,16,0) 44%), radial-gradient(circle at 6% 100%, rgba(56,189,248,0.24) 0%, rgba(9,11,16,0) 42%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "15px", letterSpacing: "4px", color: "#8F98AB", fontFamily: "monospace" }}>
            CASE STUDY · {category.toUpperCase()}
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "17px",
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundImage: "linear-gradient(135deg, #A78BFA 0%, #8B5CF6 50%, #38BDF8 100%)",
                color: "#090B10",
                fontSize: "17px",
                fontWeight: 800,
              }}
            >
              MU
            </div>
            Masih Uddin
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "1000px" }}>
          <span style={{ fontSize: "15px", letterSpacing: "4px", color: accent, fontFamily: "monospace", marginBottom: "20px" }}>
            {project?.status.toUpperCase() ?? "CASE STUDY"} · {project?.period.toUpperCase() ?? "2026"}
          </span>
          <div
            style={{
              display: "flex",
              fontSize: `${titleSize}px`,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-2.5px",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", fontSize: "24px", lineHeight: 1.45, color: "#B7BFCE", marginTop: "24px" }}>
            {summary.length > 150 ? `${summary.slice(0, 147)}…` : summary}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: "10px", fontFamily: "monospace", fontSize: "14px", color: "#C9D0DE" }}>
            {tech.map((item) => (
              <span
                key={item}
                style={{
                  padding: "9px 15px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.12)",
                  backgroundColor: "rgba(255,255,255,0.03)",
                }}
              >
                {item}
              </span>
            ))}
          </div>
          <span style={{ fontSize: "17px", color: "#8F98AB", fontFamily: "monospace" }}>masihuddin.dev</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

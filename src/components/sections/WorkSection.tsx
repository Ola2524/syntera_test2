"use client";

import { Project } from "@/data/projects";

interface WorkSectionProps {
  projects: Project[];
  theme: {
    bg: string;
    muted: string;
    accent: string;
    border: string;
  };
  hoveredProject: number | null;
  setHoveredProject: (id: number | null) => void;
}

export function WorkSection({ projects, theme, hoveredProject, setHoveredProject }: WorkSectionProps) {
  const { bg, muted, accent, border } = theme;

  return (
    <div style={{ paddingTop: "80px", paddingBottom: "80px" }}>
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "11px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: accent,
          marginBottom: "24px",
        }}
      >
        [ Work — {projects.length} projects ]
      </div>

      <h2
        style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: "48px",
          letterSpacing: "-0.03em",
          marginBottom: "56px",
        }}
      >
        Selected
        <br />
        Projects
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: border }}>
        {projects.map((p) => (
          <div
            key={p.id}
            className="project-card"
            style={{
              background: bg,
              padding: "40px",
              display: "grid",
              gridTemplateColumns: "80px 1fr 1fr auto",
              gap: "32px",
              alignItems: "center",
              borderColor: hoveredProject === p.id ? p.color : "transparent",
            }}
            onMouseEnter={() => setHoveredProject(p.id)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                color: muted,
              }}
            >
              0{p.id}
            </div>

            <div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "24px",
                  letterSpacing: "-0.01em",
                  marginBottom: "6px",
                }}
              >
                {p.title}
              </h3>
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: p.color,
                }}
              >
                {p.tag}
              </div>
            </div>

            <p
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                lineHeight: 1.75,
                color: muted,
              }}
            >
              {p.desc}
            </p>

            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "12px",
                color: muted,
                textAlign: "right",
                whiteSpace: "nowrap",
              }}
            >
              {p.year}
              <div style={{ color: p.color, marginTop: "4px", fontSize: "16px" }}>→</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


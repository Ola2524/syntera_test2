"use client";

import { Project } from "@/data/projects";
import { Stat } from "@/data/stats";

interface HomeSectionProps {
  projects: Project[];
  stats: Stat[];
  theme: {
    bg: string;
    fg: string;
    muted: string;
    accent: string;
    border: string;
  };
  hoveredProject: number | null;
  setHoveredProject: (id: number | null) => void;
  setActiveTab: (tab: "home" | "about" | "work" | "contact") => void;
}

export function HomeSection({
  projects,
  stats,
  theme,
  hoveredProject,
  setHoveredProject,
  setActiveTab,
}: HomeSectionProps) {
  const { bg, fg, muted, accent, border } = theme;

  return (
    <div>
      {/* Hero */}
      <section
        style={{
          paddingTop: "96px",
          paddingBottom: "80px",
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: accent,
            marginBottom: "32px",
          }}
        >
          [ Portfolio — 2024 ]
        </div>

        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(48px, 8vw, 96px)",
            lineHeight: 0.95,
            letterSpacing: "-0.03em",
            marginBottom: "40px",
          }}
        >
          Michal
          <br />
          Kowalski
          <span style={{ color: accent }}>.</span>
        </h1>

        <div style={{ display: "flex", gap: "40px", alignItems: "flex-start", flexWrap: "wrap" }}>
          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "14px",
              lineHeight: 1.8,
              color: muted,
              maxWidth: "480px",
              flex: "1 1 320px",
            }}
          >
            Designer &amp; developer crafting interfaces where aesthetics and function are
            indistinguishable. Specialising in data-heavy applications, immersive 3D
            experiences, and systems that scale.
          </p>

          <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
            <button className="cta-btn" onClick={() => setActiveTab("work")}>
              View Work
            </button>
            <button className="ghost-btn" style={{ color: fg }} onClick={() => setActiveTab("contact")}>
              Get in Touch
            </button>
          </div>
        </div>
      </section>

      {/* Stats row */}
      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          borderBottom: `1px solid ${border}`,
        }}
      >
        {stats.map((stat, i) => (
          <div
            key={i}
            style={{
              padding: "40px 24px",
              borderRight: i < stats.length - 1 ? `1px solid ${border}` : "none",
            }}
          >
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "40px",
                color: accent,
                lineHeight: 1,
                marginBottom: "8px",
              }}
            >
              {stat.value}
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "11px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: muted,
              }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </section>

      {/* Featured Projects preview */}
      <section style={{ paddingTop: "64px", paddingBottom: "64px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: "40px",
          }}
        >
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "32px",
              letterSpacing: "-0.02em",
            }}
          >
            Selected Work
          </h2>
          <button className="nav-link" style={{ color: muted }} onClick={() => setActiveTab("work")}>
            All projects →
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", background: border }}>
          {projects.slice(0, 2).map((p) => (
            <div
              key={p.id}
              style={{
                background: bg,
                padding: "40px",
                cursor: "pointer",
              }}
              onMouseEnter={() => setHoveredProject(p.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => setActiveTab("work")}
            >
              {/* Colour swatch */}
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  background: hoveredProject === p.id ? p.color : "transparent",
                  border: `2px solid ${p.color}`,
                  marginBottom: "24px",
                  transition: "background 0.25s",
                }}
              />
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: p.color,
                  marginBottom: "10px",
                }}
              >
                {p.tag} · {p.year}
              </div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  fontSize: "22px",
                  marginBottom: "12px",
                  letterSpacing: "-0.01em",
                }}
              >
                {p.title}
              </h3>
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
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


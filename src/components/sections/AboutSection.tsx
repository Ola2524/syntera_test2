"use client";

import { skills } from "@/data/skills";
import { experience } from "@/data/experience";

interface AboutSectionProps {
  theme: {
    bg: string;
    fg: string;
    muted: string;
    accent: string;
    border: string;
  };
  count: number;
}

export function AboutSection({ theme, count }: AboutSectionProps) {
  const { muted, accent, border } = theme;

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
        [ About ]
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "start" }}>
        <div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "48px",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              marginBottom: "32px",
            }}
          >
            Craft over
            <br />
            <span style={{ color: accent }}>everything.</span>
          </h2>

          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "13px",
              lineHeight: 1.9,
              color: muted,
              marginBottom: "20px",
            }}
          >
            I started building websites at 14, which means I&apos;ve spent more time wrestling
            with CSS than sleeping. That obsession eventually turned into a career spanning
            product design, frontend engineering, and creative direction.
          </p>

          <p
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "13px",
              lineHeight: 1.9,
              color: muted,
              marginBottom: "32px",
            }}
          >
            I believe interfaces should be invisible — tools that amplify human capability
            without demanding attention. When they work, nobody notices. That invisibility is
            the hardest thing to build and the thing I chase most.
          </p>

          {/* Live counter */}
          <div
            style={{
              border: `1px solid ${border}`,
              padding: "24px",
              display: "inline-block",
            }}
          >
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: "10px",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: muted,
                marginBottom: "8px",
              }}
            >
              Cups of coffee today
            </div>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontWeight: 800,
                fontSize: "48px",
                color: accent,
                lineHeight: 1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {count < 10 ? `0${count}` : count}
              <span
                style={{
                  display: "inline-block",
                  width: "2px",
                  height: "36px",
                  background: accent,
                  marginLeft: "4px",
                  verticalAlign: "middle",
                  animation: "blink 1s step-end infinite",
                }}
              />
            </div>
          </div>
        </div>

        {/* Skills */}
        <div>
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: muted,
              marginBottom: "20px",
              borderBottom: `1px solid ${border}`,
              paddingBottom: "12px",
            }}
          >
            Tools &amp; Technologies
          </div>

          <div style={{ marginBottom: "48px" }}>
            {skills.map((s) => (
              <span key={s} className="skill-pill" style={{ color: muted, borderColor: border }}>
                {s}
              </span>
            ))}
          </div>

          {/* Timeline */}
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: "11px",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: muted,
              marginBottom: "20px",
              borderBottom: `1px solid ${border}`,
              paddingBottom: "12px",
            }}
          >
            Experience
          </div>

          {experience.map((job, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                gap: "24px",
                padding: "16px 0",
                borderBottom: `1px solid ${border}`,
              }}
            >
              <div
                style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "11px",
                  color: muted,
                  whiteSpace: "nowrap",
                  flex: "0 0 72px",
                }}
              >
                {job.year}
              </div>
              <div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "14px" }}>
                  {job.role}
                </div>
                <div style={{ fontFamily: "'Space Mono', monospace", fontSize: "11px", color: accent }}>
                  {job.company}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


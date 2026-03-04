"use client";

import { useState, useEffect, useRef } from "react";

export default function Page() {
  const [activeTab, setActiveTab] = useState<"home" | "about" | "work" | "contact">("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [count, setCount] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCount((c) => (c >= 100 ? 0 : c + 1));
    }, 60);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "Orbital Dashboard",
      tag: "Product Design",
      year: "2024",
      desc: "A real-time analytics interface for satellite telemetry data. Built with WebGL and custom shader pipelines.",
      color: "#c8ff00",
    },
    {
      id: 2,
      title: "Resonance",
      tag: "Web App",
      year: "2023",
      desc: "Audio-reactive visual synthesizer. Users compose generative art through sound input.",
      color: "#ff6b35",
    },
    {
      id: 3,
      title: "Meridian OS",
      tag: "UI System",
      year: "2023",
      desc: "A design system and component library for embedded Linux interfaces on industrial hardware.",
      color: "#a78bfa",
    },
    {
      id: 4,
      title: "Stratum",
      tag: "3D / WebGL",
      year: "2022",
      desc: "Geological data visualization tool for mining engineers. Interactive cross-sections and drill path planning.",
      color: "#38bdf8",
    },
  ];

  const skills = [
    "Next.js", "TypeScript", "WebGL", "Three.js",
    "Framer Motion", "PostgreSQL", "Rust", "WASM",
    "Figma", "Blender", "GLSL", "Docker",
  ];

  function handleEmailSubmit() {
    if (!email.includes("@") || !email.includes(".")) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setEmailError("Message must be at least 10 characters.");
      return;
    }
    setEmailError("");
    setEmailSent(true);
    setEmail("");
    setMessage("");
    setName("");
  }

  const bg = darkMode ? "#0a0a0a" : "#f5f0e8";
  const fg = darkMode ? "#f0ece0" : "#1a1208";
  const muted = darkMode ? "#666" : "#999";
  const accent = "#c8ff00";
  const border = darkMode ? "#1e1e1e" : "#ddd";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: bg,
        color: fg,
        fontFamily: "'Courier New', Courier, monospace",
        transition: "background 0.3s, color 0.3s",
        overflowX: "hidden",
      }}
    >
      {/* ─── GLOBAL STYLES ────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { overflow-x: hidden; }

        ::selection { background: #c8ff00; color: #0a0a0a; }

        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 6px 0;
          transition: color 0.2s;
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0;
          height: 1px;
          width: 0;
          background: #c8ff00;
          transition: width 0.25s ease;
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 100%;
        }

        .project-card {
          border: 1px solid transparent;
          transition: border-color 0.2s, transform 0.2s;
          cursor: pointer;
        }

        .project-card:hover {
          transform: translateY(-2px);
        }

        .skill-pill {
          display: inline-block;
          border: 1px solid;
          font-size: 11px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 12px;
          margin: 4px;
          transition: background 0.2s, color 0.2s;
          cursor: default;
          font-family: 'Space Mono', monospace;
        }

        .skill-pill:hover {
          background: #c8ff00 !important;
          color: #0a0a0a !important;
          border-color: #c8ff00 !important;
        }

        .cta-btn {
          display: inline-block;
          background: #c8ff00;
          color: #0a0a0a;
          border: none;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 14px 32px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }

        .cta-btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .cta-btn:active { transform: translateY(0); }

        .ghost-btn {
          display: inline-block;
          background: transparent;
          border: 1px solid currentColor;
          font-family: 'Space Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          padding: 13px 32px;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }

        .ghost-btn:hover {
          background: #c8ff00;
          border-color: #c8ff00;
          color: #0a0a0a;
        }

        input, textarea {
          background: transparent;
          border: 1px solid;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          padding: 12px 16px;
          outline: none;
          width: 100%;
          transition: border-color 0.2s;
          resize: vertical;
        }

        input:focus, textarea:focus {
          border-color: #c8ff00;
        }

        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>

      {/* ─── TICKER BAR ───────────────────────────────────────────── */}
      <div
        style={{
          background: accent,
          color: "#0a0a0a",
          overflow: "hidden",
          height: "32px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            whiteSpace: "nowrap",
            animation: "ticker 18s linear infinite",
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {Array(6).fill("Available for freelance  ·  Open to collaboration  ·  Based in Lisbon  ·  ").join("")}
        </div>
      </div>

      {/* ─── NAVBAR ───────────────────────────────────────────────── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: darkMode
            ? `rgba(10,10,10,${Math.min(0.97, 0.7 + scrollY / 300)})`
            : `rgba(245,240,232,${Math.min(0.97, 0.7 + scrollY / 300)})`,
          borderBottom: `1px solid ${border}`,
          backdropFilter: "blur(12px)",
          padding: "0 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "60px",
          transition: "background 0.3s",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "20px",
            letterSpacing: "-0.02em",
            cursor: "pointer",
          }}
          onClick={() => setActiveTab("home")}
        >
          MK<span style={{ color: accent }}>.</span>
        </div>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
          }}
        >
          {(["home", "about", "work", "contact"] as const).map((tab) => (
            <button
              key={tab}
              className={`nav-link ${activeTab === tab ? "active" : ""}`}
              style={{ color: activeTab === tab ? accent : fg }}
              onClick={() => { setActiveTab(tab); setMenuOpen(false); }}
            >
              {tab}
            </button>
          ))}

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: "none",
              border: `1px solid ${border}`,
              cursor: "pointer",
              color: fg,
              width: "36px",
              height: "36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              transition: "border-color 0.2s",
            }}
            title="Toggle theme"
          >
            {darkMode ? "☀" : "◐"}
          </button>
        </div>
      </nav>

      {/* ─── PAGE CONTENT ─────────────────────────────────────────── */}
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px" }}>

        {/* ═══════════════ HOME ═══════════════ */}
        {activeTab === "home" && (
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
                  Designer &amp; developer crafting interfaces where aesthetics
                  and function are indistinguishable. Specialising in
                  data-heavy applications, immersive 3D experiences, and systems
                  that scale.
                </p>

                <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <button className="cta-btn" onClick={() => setActiveTab("work")}>
                    View Work
                  </button>
                  <button
                    className="ghost-btn"
                    style={{ color: fg }}
                    onClick={() => setActiveTab("contact")}
                  >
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
              {[
                { label: "Years experience", value: "7+" },
                { label: "Projects shipped", value: "40+" },
                { label: "Countries", value: "12" },
                { label: "Uptime guarantee", value: "99.9%" },
              ].map((stat, i) => (
                <div
                  key={i}
                  style={{
                    padding: "40px 24px",
                    borderRight: i < 3 ? `1px solid ${border}` : "none",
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
                <button
                  className="nav-link"
                  style={{ color: muted }}
                  onClick={() => setActiveTab("work")}
                >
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
        )}

        {/* ═══════════════ ABOUT ═══════════════ */}
        {activeTab === "about" && (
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
                  I started building websites at 14, which means I&apos;ve spent
                  more time wrestling with CSS than sleeping. That obsession
                  eventually turned into a career spanning product design,
                  frontend engineering, and creative direction.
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
                  I believe interfaces should be invisible — tools that amplify
                  human capability without demanding attention. When they work,
                  nobody notices. That invisibility is the hardest thing to build
                  and the thing I chase most.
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
                    <span
                      key={s}
                      className="skill-pill"
                      style={{ color: muted, borderColor: border }}
                    >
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

                {[
                  { year: "2023–", role: "Senior Product Designer", company: "Helix Labs" },
                  { year: "2021–23", role: "Frontend Engineer", company: "Carta" },
                  { year: "2019–21", role: "UI/UX Designer", company: "Freelance" },
                  { year: "2017–19", role: "Web Developer", company: "Agency X" },
                ].map((job, i) => (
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
        )}

        {/* ═══════════════ WORK ═══════════════ */}
        {activeTab === "work" && (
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
        )}

        {/* ═══════════════ CONTACT ═══════════════ */}
        {activeTab === "contact" && (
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
              [ Contact ]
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
                    marginBottom: "24px",
                  }}
                >
                  Let&apos;s build
                  <br />
                  <span style={{ color: accent }}>something.</span>
                </h2>

                <p
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "13px",
                    lineHeight: 1.8,
                    color: muted,
                    marginBottom: "48px",
                  }}
                >
                  Open to full-time roles, contract work, and interesting
                  collaborations. I respond within 24 hours.
                </p>

                {[
                  { label: "Email", value: "hello@kowalski.design" },
                  { label: "Twitter", value: "@mkowalski" },
                  { label: "LinkedIn", value: "in/michalkowalski" },
                  { label: "GitHub", value: "github.com/mkowalski" },
                ].map((link) => (
                  <div
                    key={link.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "14px 0",
                      borderBottom: `1px solid ${border}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "11px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: muted,
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "12px",
                        color: fg,
                      }}
                    >
                      {link.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Contact form */}
              <div
                style={{
                  border: `1px solid ${border}`,
                  padding: "40px",
                }}
              >
                {emailSent ? (
                  <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <div
                      style={{
                        fontFamily: "'Syne', sans-serif",
                        fontWeight: 800,
                        fontSize: "32px",
                        color: accent,
                        marginBottom: "16px",
                      }}
                    >
                      Sent!
                    </div>
                    <p
                      style={{
                        fontFamily: "'Space Mono', monospace",
                        fontSize: "12px",
                        color: muted,
                        lineHeight: 1.8,
                      }}
                    >
                      Thanks for reaching out. I&apos;ll be in touch shortly.
                    </p>
                    <button
                      className="ghost-btn"
                      style={{ color: fg, marginTop: "32px" }}
                      onClick={() => setEmailSent(false)}
                    >
                      Send another
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "10px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: muted,
                          marginBottom: "8px",
                        }}
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        style={{ color: fg, borderColor: border }}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "10px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: muted,
                          marginBottom: "8px",
                        }}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                        placeholder="your@email.com"
                        style={{ color: fg, borderColor: emailError ? "#ff4444" : border }}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "10px",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: muted,
                          marginBottom: "8px",
                        }}
                      >
                        Message
                      </label>
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => { setMessage(e.target.value); setEmailError(""); }}
                        placeholder="Tell me about your project..."
                        style={{ color: fg, borderColor: emailError ? "#ff4444" : border }}
                      />
                    </div>

                    {emailError && (
                      <div
                        style={{
                          fontFamily: "'Space Mono', monospace",
                          fontSize: "11px",
                          color: "#ff4444",
                        }}
                      >
                        {emailError}
                      </div>
                    )}

                    <button className="cta-btn" onClick={handleEmailSubmit} style={{ alignSelf: "flex-start" }}>
                      Send Message
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ─── FOOTER ───────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: `1px solid ${border}`,
          padding: "32px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: muted,
          }}
        >
          © 2024 Michal Kowalski — All rights reserved
        </div>
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "11px",
            letterSpacing: "0.1em",
            color: muted,
          }}
        >
          Lisbon, PT · UTC+0
        </div>
      </footer>
    </div>
  );
}
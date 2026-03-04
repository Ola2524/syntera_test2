"use client";

import { useState, useEffect, useRef } from "react";

export default function Page() {
  const [activeTab, setActiveTab] = useState<"home" | "about" | "work" | "contact">("home");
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
      color: "#6366f1",
    },
    {
      id: 2,
      title: "Resonance",
      tag: "Web App",
      year: "2023",
      desc: "Audio-reactive visual synthesizer. Users compose generative art through sound input.",
      color: "#f43f5e",
    },
    {
      id: 3,
      title: "Meridian OS",
      tag: "UI System",
      year: "2023",
      desc: "A design system and component library for embedded Linux interfaces on industrial hardware.",
      color: "#8b5cf6",
    },
    {
      id: 4,
      title: "Stratum",
      tag: "3D / WebGL",
      year: "2022",
      desc: "Geological data visualization tool for mining engineers. Interactive cross-sections and drill path planning.",
      color: "#06b6d4",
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

  const bg = darkMode ? "#0a0a0a" : "#fafafa";
  const fg = darkMode ? "#fafafa" : "#171717";
  const muted = darkMode ? "#a3a3a3" : "#737373";
  const accent = "#6366f1";
  const border = darkMode ? "#262626" : "#e5e5e5";

  return (
    <div
      style={{
        minHeight: "100vh",
        background: bg,
        color: fg,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        transition: "background 0.4s ease, color 0.4s ease",
        overflowX: "hidden",
      }}
    >
      {/* ─── GLOBAL STYLES ────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { overflow-x: hidden; }

        ::selection { background: ${accent}; color: #fff; }

        .nav-link {
          background: none;
          border: none;
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
          letter-spacing: -0.01em;
          padding: 8px 16px;
          border-radius: 8px;
          transition: all 0.2s ease;
          position: relative;
        }

        .nav-link:hover {
          background: ${darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"};
        }

        .nav-link.active {
          color: ${accent};
          background: ${darkMode ? "rgba(99,102,241,0.1)" : "rgba(99,102,241,0.08)"};
        }

        .project-card {
          border: 1px solid transparent;
          border-radius: 16px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          background: ${darkMode ? "rgba(255,255,255,0.02)" : "#fff"};
        }

        .project-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px -12px ${darkMode ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.1)"};
          border-color: ${border};
        }

        .skill-pill {
          display: inline-flex;
          align-items: center;
          border: 1px solid ${border};
          background: ${darkMode ? "rgba(255,255,255,0.03)" : "#fff"};
          font-size: 13px;
          font-weight: 500;
          padding: 8px 16px;
          margin: 4px;
          border-radius: 9999px;
          transition: all 0.2s ease;
          cursor: default;
          font-family: 'Inter', sans-serif;
        }

        .skill-pill:hover {
          background: ${accent};
          color: #fff;
          border-color: ${accent};
          transform: scale(1.05);
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: ${accent};
          color: #fff;
          border: none;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px 0 ${accent}40;
        }

        .cta-btn:hover { 
          transform: translateY(-2px);
          box-shadow: 0 6px 20px 0 ${accent}60;
        }
        .cta-btn:active { transform: translateY(0); }

        .ghost-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: transparent;
          border: 1px solid ${border};
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          font-weight: 500;
          padding: 14px 28px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .ghost-btn:hover {
          background: ${darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)"};
          border-color: ${muted};
        }

        input, textarea {
          background: ${darkMode ? "rgba(255,255,255,0.03)" : "#fff"};
          border: 1px solid ${border};
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          padding: 14px 18px;
          outline: none;
          width: 100%;
          border-radius: 12px;
          transition: all 0.2s ease;
          resize: vertical;
        }

        input:focus, textarea:focus {
          border-color: ${accent};
          box-shadow: 0 0 0 3px ${accent}20;
        }

        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .gradient-text {
          background: linear-gradient(135deg, ${accent} 0%, #a855f7 50%, #ec4899 100%);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradient 4s ease infinite;
        }

        .stat-card {
          background: ${darkMode ? "rgba(255,255,255,0.02)" : "#fff"};
          border: 1px solid ${border};
          border-radius: 16px;
          padding: 32px 24px;
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          border-color: ${accent}40;
          transform: translateY(-2px);
        }

        .fade-in {
          animation: fadeIn 0.4s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* ─── TICKER BAR ───────────────────────────────────────────── */}
      <div
        style={{
          background: `linear-gradient(90deg, ${accent}, #a855f7)`,
          color: "#fff",
          overflow: "hidden",
          height: "36px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            whiteSpace: "nowrap",
            animation: "ticker 20s linear infinite",
            fontSize: "12px",
            fontWeight: 500,
            letterSpacing: "0.02em",
          }}
        >
          {Array(6).fill("✦ Available for freelance  ·  Open to collaboration  ·  Based in Lisbon  ·  ").join("")}
        </div>
      </div>

      {/* ─── NAVBAR ───────────────────────────────────────────────── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: darkMode
            ? `rgba(10,10,10,${Math.min(0.98, 0.8 + scrollY / 300)})`
            : `rgba(250,250,250,${Math.min(0.98, 0.8 + scrollY / 300)})`,
          borderBottom: `1px solid ${border}`,
          backdropFilter: "blur(20px)",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "72px",
          transition: "background 0.3s ease",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontWeight: 800,
            fontSize: "24px",
            letterSpacing: "-0.03em",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "transform 0.2s ease",
          }}
          onClick={() => setActiveTab("home")}
          onMouseEnter={(e) => (e.currentTarget as HTMLDivElement).style.transform = "scale(1.02)"}
          onMouseLeave={(e) => (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "10px",
              background: `linear-gradient(135deg, ${accent}, #a855f7)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              color: "#fff",
            }}
          >
            MK
          </div>
        </div>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            alignItems: "center",
          }}
        >
          {(["home", "about", "work", "contact"] as const).map((tab) => (
            <button
              key={tab}
              className={`nav-link ${activeTab === tab ? "active" : ""}`}
              style={{ color: activeTab === tab ? accent : muted }}
              onClick={() => { setActiveTab(tab); }}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}

          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
              border: `1px solid ${border}`,
              cursor: "pointer",
              color: fg,
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
              borderRadius: "10px",
              marginLeft: "8px",
              transition: "all 0.2s ease",
            }}
            title="Toggle theme"
          >
            {darkMode ? "☀" : "🌙"}
          </button>
        </div>
      </nav>

      {/* ─── PAGE CONTENT ─────────────────────────────────────────── */}
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* ═══════════════ HOME ═══════════════ */}
        {activeTab === "home" && (
          <div className="fade-in">
            {/* Hero */}
            <section
              style={{
                paddingTop: "80px",
                paddingBottom: "80px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    color: accent,
                    marginBottom: "24px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent }} />
                  Portfolio 2024
                </div>

                <h1
                  style={{
                    fontWeight: 800,
                    fontSize: "clamp(48px, 10vw, 96px)",
                    lineHeight: 0.95,
                    letterSpacing: "-0.04em",
                    marginBottom: "32px",
                  }}
                >
                  Michal
                  <br />
                  <span className="gradient-text">Kowalski</span>
                </h1>

                <div style={{ display: "flex", gap: "48px", alignItems: "flex-start", flexWrap: "wrap" }}>
                  <p
                    style={{
                      fontSize: "18px",
                      lineHeight: 1.7,
                      color: muted,
                      maxWidth: "520px",
                      flex: "1 1 320px",
                      fontWeight: 400,
                    }}
                  >
                    Designer & developer crafting interfaces where aesthetics
                    and function are indistinguishable. Specialising in
                    data-heavy applications, immersive 3D experiences, and systems
                    that scale.
                  </p>

                  <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", gap: "12px" }}>
                    <button className="cta-btn" onClick={() => setActiveTab("work")}>
                      View Work
                      <span>→</span>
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
              </div>
            </section>

            {/* Stats row */}
            <section
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
                marginBottom: "80px",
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
                  className="stat-card"
                  style={{
                    opacity: 0,
                    animation: `fadeIn 0.4s ease-out ${i * 0.1}s forwards`,
                  }}
                >
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: "48px",
                      color: accent,
                      lineHeight: 1,
                      marginBottom: "8px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: muted,
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </section>

            {/* Featured Projects preview */}
            <section style={{ paddingBottom: "80px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "32px",
                }}
              >
                <h2
                  style={{
                    fontWeight: 700,
                    fontSize: "28px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  Selected Work
                </h2>
                <button
                  className="ghost-btn"
                  style={{ color: muted, padding: "10px 20px", fontSize: "13px" }}
                  onClick={() => setActiveTab("work")}
                >
                  View all projects →
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "24px" }}>
                {projects.slice(0, 2).map((p, i) => (
                  <div
                    key={p.id}
                    className="project-card"
                    style={{
                      padding: "32px",
                      opacity: 0,
                      animation: `fadeIn 0.4s ease-out ${i * 0.1}s forwards`,
                    }}
                    onMouseEnter={() => setHoveredProject(p.id)}
                    onMouseLeave={() => setHoveredProject(null)}
                    onClick={() => setActiveTab("work")}
                  >
                    {/* Colour swatch */}
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        background: hoveredProject === p.id ? p.color : "transparent",
                        border: `2px solid ${p.color}`,
                        borderRadius: "14px",
                        marginBottom: "24px",
                        transition: "all 0.3s ease",
                      }}
                    />
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                        color: p.color,
                        marginBottom: "12px",
                      }}
                    >
                      {p.tag} · {p.year}
                    </div>
                    <h3
                      style={{
                        fontWeight: 700,
                        fontSize: "24px",
                        marginBottom: "12px",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "15px",
                        lineHeight: 1.6,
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
          <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px" }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: accent,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent }} />
              About
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>
              <div>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: "clamp(36px, 5vw, 56px)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                    marginBottom: "32px",
                  }}
                >
                  Craft over
                  <br />
                  <span className="gradient-text">everything.</span>
                </h2>

                <p
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.8,
                    color: muted,
                    marginBottom: "24px",
                  }}
                >
                  I started building websites at 14, which means I&apos;ve spent
                  more time wrestling with CSS than sleeping. That obsession
                  eventually turned into a career spanning product design,
                  frontend engineering, and creative direction.
                </p>

                <p
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.8,
                    color: muted,
                    marginBottom: "40px",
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
                    borderRadius: "16px",
                    padding: "28px",
                    background: darkMode ? "rgba(255,255,255,0.02)" : "#fff",
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      color: muted,
                      marginBottom: "12px",
                    }}
                  >
                    Cups of coffee today
                  </div>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: "56px",
                      color: accent,
                      lineHeight: 1,
                      fontVariantNumeric: "tabular-nums",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {count < 10 ? `0${count}` : count}
                    <span
                      style={{
                        display: "inline-block",
                        width: "3px",
                        height: "44px",
                        background: accent,
                        marginLeft: "8px",
                        verticalAlign: "middle",
                        borderRadius: "2px",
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
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    color: muted,
                    marginBottom: "20px",
                    paddingBottom: "16px",
                    borderBottom: `1px solid ${border}`,
                  }}
                >
                  Tools & Technologies
                </div>

                <div style={{ marginBottom: "48px" }}>
                  {skills.map((s) => (
                    <span
                      key={s}
                      className="skill-pill"
                      style={{ color: fg }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Timeline */}
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    color: muted,
                    marginBottom: "20px",
                    paddingBottom: "16px",
                    borderBottom: `1px solid ${border}`,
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
                      padding: "20px 0",
                      borderBottom: `1px solid ${border}`,
                    }}
                  >
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: muted,
                        whiteSpace: "nowrap",
                        flex: "0 0 80px",
                      }}
                    >
                      {job.year}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: "15px", marginBottom: "4px" }}>
                        {job.role}
                      </div>
                      <div style={{ fontSize: "13px", fontWeight: 500, color: accent }}>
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
          <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px" }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: accent,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent }} />
              Work — {projects.length} projects
            </div>

            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(36px, 5vw, 56px)",
                letterSpacing: "-0.03em",
                marginBottom: "48px",
                lineHeight: 1.1,
              }}
            >
              Selected
              <br />
              <span className="gradient-text">Projects</span>
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {projects.map((p, i) => (
                <div
                  key={p.id}
                  className="project-card"
                  style={{
                    padding: "32px",
                    display: "grid",
                    gridTemplateColumns: "60px 1fr 1fr auto",
                    gap: "32px",
                    alignItems: "center",
                    borderColor: hoveredProject === p.id ? p.color : border,
                    opacity: 0,
                    animation: `fadeIn 0.4s ease-out ${i * 0.1}s forwards`,
                  }}
                  onMouseEnter={() => setHoveredProject(p.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: muted,
                    }}
                  >
                    0{p.id}
                  </div>

                  <div>
                    <h3
                      style={{
                        fontWeight: 700,
                        fontSize: "22px",
                        letterSpacing: "-0.02em",
                        marginBottom: "6px",
                      }}
                    >
                      {p.title}
                    </h3>
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                        color: p.color,
                      }}
                    >
                      {p.tag}
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.6,
                      color: muted,
                    }}
                  >
                    {p.desc}
                  </p>

                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 500,
                      color: muted,
                      textAlign: "right",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {p.year}
                    <div style={{ color: p.color, marginTop: "8px", fontSize: "20px" }}>→</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ═══════════════ CONTACT ═══════════════ */}
        {activeTab === "contact" && (
          <div className="fade-in" style={{ paddingTop: "64px", paddingBottom: "80px" }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: accent,
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: accent }} />
              Contact
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "start" }}>
              <div>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: "clamp(36px, 5vw, 56px)",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.1,
                    marginBottom: "24px",
                  }}
                >
                  Let&apos;s build
                  <br />
                  <span className="gradient-text">something.</span>
                </h2>

                <p
                  style={{
                    fontSize: "16px",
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
                      padding: "16px 0",
                      borderBottom: `1px solid ${border}`,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        letterSpacing: "0.02em",
                        textTransform: "uppercase",
                        color: muted,
                      }}
                    >
                      {link.label}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 500,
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
                  borderRadius: "20px",
                  padding: "40px",
                  background: darkMode ? "rgba(255,255,255,0.02)" : "#fff",
                }}
              >
                {emailSent ? (
                  <div style={{ textAlign: "center", padding: "40px 0" }}>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: "36px",
                        color: accent,
                        marginBottom: "16px",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      Sent!
                    </div>
                    <p
                      style={{
                        fontSize: "15px",
                        color: muted,
                        lineHeight: 1.7,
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
                  <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "13px",
                          fontWeight: 600,
                          letterSpacing: "0.02em",
                          textTransform: "uppercase",
                          color: muted,
                          marginBottom: "10px",
                        }}
                      >
                        Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        style={{ color: fg }}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "13px",
                          fontWeight: 600,
                          letterSpacing: "0.02em",
                          textTransform: "uppercase",
                          color: muted,
                          marginBottom: "10px",
                        }}
                      >
                        Email
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setEmailError(""); }}
                        placeholder="your@email.com"
                        style={{ color: fg, borderColor: emailError ? "#ef4444" : border }}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "13px",
                          fontWeight: 600,
                          letterSpacing: "0.02em",
                          textTransform: "uppercase",
                          color: muted,
                          marginBottom: "10px",
                        }}
                      >
                        Message
                      </label>
                      <textarea
                        rows={5}
                        value={message}
                        onChange={(e) => { setMessage(e.target.value); setEmailError(""); }}
                        placeholder="Tell me about your project..."
                        style={{ color: fg, borderColor: emailError ? "#ef4444" : border }}
                      />
                    </div>

                    {emailError && (
                      <div
                        style={{
                          fontSize: "13px",
                          fontWeight: 500,
                          color: "#ef4444",
                          padding: "8px 12px",
                          background: "rgba(239,68,68,0.1)",
                          borderRadius: "8px",
                        }}
                      >
                        {emailError}
                      </div>
                    )}

                    <button className="cta-btn" onClick={handleEmailSubmit} style={{ alignSelf: "flex-start", marginTop: "8px" }}>
                      Send Message
                      <span>→</span>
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
          padding: "32px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: muted,
          }}
        >
          © 2024 Michal Kowalski — All rights reserved
        </div>
        <div
          style={{
            fontSize: "13px",
            fontWeight: 500,
            letterSpacing: "0.02em",
            color: muted,
          }}
        >
          Lisbon, PT · UTC+0
        </div>
      </footer>
    </div>
  );
}

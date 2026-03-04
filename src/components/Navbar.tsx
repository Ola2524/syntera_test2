"use client";

import { Tab } from "@/hooks/use-navigation";

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  darkMode: boolean;
  toggleTheme: () => void;
  scrollY: number;
  theme: {
    bg: string;
    fg: string;
    accent: string;
    border: string;
  };
}

const tabs: Tab[] = ["home", "about", "work", "contact"];

export function Navbar({
  activeTab,
  setActiveTab,
  darkMode,
  toggleTheme,
  scrollY,
  theme,
}: NavbarProps) {
  const { fg, accent, border } = theme;

  return (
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
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`nav-link ${activeTab === tab ? "active" : ""}`}
            style={{ color: activeTab === tab ? accent : fg }}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}

        {/* Dark mode toggle */}
        <button
          onClick={toggleTheme}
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
  );
}


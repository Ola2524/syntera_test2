"use client";

interface FooterProps {
  theme: {
    muted: string;
    border: string;
  };
}

export function Footer({ theme }: FooterProps) {
  const { muted, border } = theme;

  return (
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
  );
}


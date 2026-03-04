"use client";

interface TickerBarProps {
  accent: string;
}

export function TickerBar({ accent }: TickerBarProps) {
  return (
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
        {Array(6)
          .fill("Available for freelance  ·  Open to collaboration  ·  Based in Lisbon  ·  ")
          .join("")}
      </div>
    </div>
  );
}


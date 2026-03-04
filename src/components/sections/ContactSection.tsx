"use client";

import { contactLinks } from "@/data/contact";

interface ContactSectionProps {
  theme: {
    bg: string;
    fg: string;
    muted: string;
    accent: string;
    border: string;
  };
  formState: {
    name: string;
    email: string;
    message: string;
    emailError: string;
    emailSent: boolean;
  };
  formActions: {
    setName: (value: string) => void;
    setEmail: (value: string) => void;
    setMessage: (value: string) => void;
    clearError: () => void;
    handleSubmit: () => boolean;
    reset: () => void;
  };
}

export function ContactSection({ theme, formState, formActions }: ContactSectionProps) {
  const { fg, muted, accent, border } = theme;
  const { name, email, message, emailError, emailSent } = formState;
  const { setName, setEmail, setMessage, clearError, handleSubmit, reset } = formActions;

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
            Open to full-time roles, contract work, and interesting collaborations. I respond
            within 24 hours.
          </p>

          {contactLinks.map((link) => (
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
              <button className="ghost-btn" style={{ color: fg, marginTop: "32px" }} onClick={reset}>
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
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError();
                  }}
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
                  onChange={(e) => {
                    setMessage(e.target.value);
                    clearError();
                  }}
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

              <button className="cta-btn" onClick={handleSubmit} style={{ alignSelf: "flex-start" }}>
                Send Message
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


"use client";

export function GlobalStyles() {
  return (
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
  );
}


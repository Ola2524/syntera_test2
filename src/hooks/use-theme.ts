"use client";

import { useState, useEffect } from "react";

export function useTheme() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    // Check for saved preference or system preference
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      setDarkMode(saved === "true");
    } else if (window.matchMedia) {
      setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  const theme = {
    bg: darkMode ? "#0a0a0a" : "#f5f0e8",
    fg: darkMode ? "#f0ece0" : "#1a1208",
    muted: darkMode ? "#666" : "#999",
    accent: "#c8ff00",
    border: darkMode ? "#1e1e1e" : "#ddd",
  };

  return { darkMode, toggleTheme, theme };
}


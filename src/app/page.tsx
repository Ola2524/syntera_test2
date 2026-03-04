"use client";

import { useState } from "react";
import { useTheme } from "@/hooks/use-theme";
import { useScroll } from "@/hooks/use-scroll";
import { useCounter } from "@/hooks/use-counter";
import { useContactForm } from "@/hooks/use-contact-form";
import { useNavigation, Tab } from "@/hooks/use-navigation";

import { GlobalStyles } from "@/components/GlobalStyles";
import { TickerBar } from "@/components/TickerBar";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

import { HomeSection } from "@/components/sections/HomeSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ContactSection } from "@/components/sections/ContactSection";

import { projects } from "@/data/projects";
import { stats } from "@/data/stats";

export default function Page() {
  const { darkMode, toggleTheme, theme } = useTheme();
  const scrollY = useScroll();
  const count = useCounter(100, 60);
  const [formState, formActions] = useContactForm();
  const { activeTab, setActiveTab } = useNavigation("home");
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const { bg, fg } = theme;

  const renderSection = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeSection
            projects={projects}
            stats={stats}
            theme={theme}
            hoveredProject={hoveredProject}
            setHoveredProject={setHoveredProject}
            setActiveTab={setActiveTab}
          />
        );
      case "about":
        return <AboutSection theme={theme} count={count} />;
      case "work":
        return (
          <WorkSection
            projects={projects}
            theme={theme}
            hoveredProject={hoveredProject}
            setHoveredProject={setHoveredProject}
          />
        );
      case "contact":
        return <ContactSection theme={theme} formState={formState} formActions={formActions} />;
      default:
        return null;
    }
  };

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
      <GlobalStyles />
      <TickerBar accent={theme.accent} />
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        toggleTheme={toggleTheme}
        scrollY={scrollY}
        theme={theme}
      />
      <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 40px" }}>
        {renderSection()}
      </main>
      <Footer theme={theme} />
    </div>
  );
}

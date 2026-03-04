"use client";

import { useState } from "react";

export type Tab = "home" | "about" | "work" | "contact";

export function useNavigation(initialTab: Tab = "home") {
  const [activeTab, setActiveTab] = useState<Tab>(initialTab);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigateTo = (tab: Tab) => {
    setActiveTab(tab);
    setMenuOpen(false);
  };

  const tabs: Tab[] = ["home", "about", "work", "contact"];

  return {
    activeTab,
    menuOpen,
    tabs,
    setActiveTab: navigateTo,
    setMenuOpen,
  };
}


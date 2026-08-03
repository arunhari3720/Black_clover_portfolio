import { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

const themes = {
  asta: {
    name: "Asta",

    primary: "#dc2626",
    secondary: "#991b1b",

    background: "#050505",
    text: "#ffffff",

    subtitle: "ANTI MAGIC DEVELOPER",
    heroTitle: "HARRY",
    glow: "rgba(220,38,38,0.6)",

    buttonBorder: "border-red-500",
    buttonText: "text-red-400",
    ringBorder: "border-red-500/10",
    particleColor: "#dc2626",

    icon: "⚡",
    logoIcon: "⚡",

    // ── Navbar tokens ──────────────────────────
    navBg: "rgba(5,5,5,0.80)",
    navBorder: "rgba(220,38,38,0.20)",
    navText: "rgba(255,255,255,0.70)",
    navCtaTextHover: "#ffffff",
    drawerBg: "rgba(5,5,5,0.97)",
  },

  yuno: {
    name: "Yuno",

    primary: "#16a34a",
    secondary: "#22c55e",

    background: "#f8fafc",
    text: "#166534",

    subtitle: "WIND MAGIC DEVELOPER",
    heroTitle: "HARRY",
    glow: "rgba(34,197,94,0.6)",

    buttonBorder: "border-green-500",
    buttonText: "text-green-500",
    ringBorder: "border-green-500/10",
    particleColor: "#22c55e",

    icon: "🍃",
    logoIcon: "🍃",

    // ── Navbar tokens ──────────────────────────
    navBg: "rgba(248,250,252,0.85)",
    navBorder: "rgba(22,163,74,0.20)",
    navText: "#374151",
    navCtaTextHover: "#ffffff",
    drawerBg: "rgba(240,253,244,0.98)",
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("asta");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "asta" ? "yuno" : "asta"));
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        currentTheme: themes[theme],
        themes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }
  return context;
}
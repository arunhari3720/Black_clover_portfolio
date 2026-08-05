
// src/App.jsx

import { useEffect, useState } from "react";

// Pages
import Home from "./pages/Home";

// Global Effects
import Cursor from "./components/effects/Cursor";
import ScrollProgress from "./components/effects/scrollprogress";
import Particles from "./components/effects/particles";
import Lightning from "./components/effects/lightning";
import Background from "../src/animations/effects/background";

// Loader
import LoadingScreen from "./components/loader/loadingscreen";

// Theme
import ThemeSwitcher from "./themeswitcher/themeswitcher";
import { ThemeProvider } from "./context/themecontext";

// Animation System
import { initializeGSAP } from "./animations/config/gsapConig";

function App() {
  const [loading, setLoading] = useState(true);

  // --------------------------------
  // INITIALIZE ANIMATION SYSTEM
  // --------------------------------

  useEffect(() => {
    initializeGSAP();

    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <ThemeProvider>
      {loading ? (
        <LoadingScreen />
      ) : (
        <>
          {/* ================================= */}
          {/* THEME TRANSITION OVERLAY */}
          {/* ================================= */}

          <div
            id="theme-transition"
            className="
              pointer-events-none
              fixed
              inset-0
              z-[9999]
              hidden
            "
          />

          {/* ================================= */}
          {/* GLOBAL EFFECTS */}
          {/* ================================= */}

          <ScrollProgress />

          <Cursor />

          <Particles />

          <Lightning />

          <Background />

          {/* ================================= */}
          {/* THEME CONTROLLER */}
          {/* ================================= */}

          <ThemeSwitcher />

          {/* ================================= */}
          {/* MAIN WEBSITE */}
          {/* ================================= */}

          <Home />
        </>
      )}
    </ThemeProvider>
  );
}

export default App;

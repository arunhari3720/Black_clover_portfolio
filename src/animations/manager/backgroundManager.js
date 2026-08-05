// src/animations/manager/backgroundManager.js

import { gsap } from "../config/gsapConig";

class BackgroundManager {
  constructor() {
    this.element = null;

    this.currentTheme = "asta";

    this.themes = {
      asta: {
        background:
          "radial-gradient(circle at center, #7f1d1d 0%, #050505 70%)",

        glow:
          "rgba(220, 38, 38, 0.25)",
      },

      yuno: {
        background:
          "radial-gradient(circle at center, #064e3b 0%, #020b07 70%)",

        glow:
          "rgba(34, 197, 94, 0.25)",
      },
    };
  }

  // --------------------------------
  // INITIALIZE
  // --------------------------------

  initialize(element) {
    if (!element) {
      console.warn(
        "BackgroundManager: element not found"
      );

      return;
    }

    this.element = element;

    this.applyTheme(
      this.currentTheme,
      false
    );
  }

  // --------------------------------
  // CHANGE THEME
  // --------------------------------

  changeTheme(theme) {
    if (!this.themes[theme]) {
      console.warn(
        `BackgroundManager: Unknown theme "${theme}"`
      );

      return;
    }

    if (theme === this.currentTheme) return;

    this.currentTheme = theme;

    this.applyTheme(theme, true);
  }

  // --------------------------------
  // APPLY THEME
  // --------------------------------

  applyTheme(theme, animate = true) {
    if (!this.element) return;

    const config =
      this.themes[theme];

    if (!animate) {
      this.element.style.background =
        config.background;

      return;
    }

    gsap.to(this.element, {
      duration: 1.2,

      ease: "power2.inOut",

      onStart: () => {
        this.element.style.background =
          config.background;
      },
    });
  }

  // --------------------------------
  // SET CUSTOM GLOW
  // --------------------------------

  setGlow(theme) {
    if (!this.element) return;

    const config =
      this.themes[theme];

    this.element.style.setProperty(
      "--theme-glow",
      config.glow
    );
  }

  // --------------------------------
  // RESET
  // --------------------------------

  reset() {
    if (!this.element) return;

    this.applyTheme(
      "asta",
      true
    );

    this.currentTheme = "asta";
  }

  // --------------------------------
  // DESTROY
  // --------------------------------

  destroy() {
    this.element = null;
  }
}

export default new BackgroundManager();
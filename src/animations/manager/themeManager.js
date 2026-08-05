// src/animations/manager/themeManager.js

import { playThemeTransition } from "../Timeline/themeTimeline";
import particleManager from "./particleManager";
import backgroundManager from "./backgroundManager";
class ThemeManager {
  constructor() {
    this.currentTheme = "asta";
    this.isTransitioning = false;

    this.listeners = new Set();
  }

  // --------------------------------
  // GET CURRENT THEME
  // --------------------------------

  getTheme() {
    return this.currentTheme;
  }

  // --------------------------------
  // SUBSCRIBE
  // --------------------------------

  subscribe(callback) {
    this.listeners.add(callback);

    return () => {
      this.listeners.delete(callback);
    };
  }

  // --------------------------------
  // NOTIFY
  // --------------------------------

  notify(theme) {
    this.listeners.forEach((callback) => {
      callback(theme);
    });
  }

  // --------------------------------
  // CHANGE THEME
  // --------------------------------

  changeTheme(theme) {
    // Prevent double click
    if (this.isTransitioning) return;

    // Same theme
    if (theme === this.currentTheme) return;

    // Validate theme
    if (!["asta", "yuno"].includes(theme)) {
      console.warn(`Unknown theme: ${theme}`);
      return;
    }

    this.isTransitioning = true;

    // --------------------------------
    // DOM ELEMENTS
    // --------------------------------

    const overlay = document.querySelector("#theme-transition");

    const smoke = document.querySelector("#theme-smoke");

    const fairy = document.querySelector("#theme-fairy");

    const previousTheme = this.currentTheme;

    // --------------------------------
    // PLAY TRANSITION
    // --------------------------------

    const timeline = playThemeTransition({
      overlay,
      smoke,
      fairy,

      fromTheme: previousTheme,

      toTheme: theme,

     onMidpoint: () => {
  this.currentTheme = theme;

  particleManager.changeMode(theme);

  backgroundManager.changeTheme(theme);

  this.notify(theme);
},

      // Animation finished
      onComplete: () => {
        this.isTransitioning = false;
      },
    });

    timeline.play();
  }
}

export default new ThemeManager();

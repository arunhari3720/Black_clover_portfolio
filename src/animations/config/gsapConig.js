// src/animations/config/gsapConfig.js

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let initialized = false;

// --------------------------------
// INITIALIZE GSAP
// --------------------------------

export function initializeGSAP() {
  if (initialized) return;

  // Register plugins only once
  gsap.registerPlugin(ScrollTrigger);

  // Global defaults
  gsap.defaults({
    duration: 0.8,
    ease: "power3.out",
  });

  // ScrollTrigger configuration
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents:
      "visibilitychange,DOMContentLoaded,load",
  });

  initialized = true;
}

// --------------------------------
// REFRESH SCROLL TRIGGER
// --------------------------------

export function refreshGSAP() {
  if (!initialized) return;

  ScrollTrigger.refresh();
}

// --------------------------------
// KILL ALL ANIMATIONS
// --------------------------------

export function killAllGSAP() {
  if (!initialized) return;

  ScrollTrigger.getAll().forEach(
    (trigger) => trigger.kill()
  );

  gsap.killTweensOf("*");
}

// --------------------------------
// EXPORT
// --------------------------------

export {
  gsap,
  ScrollTrigger,
};
// src/animations/config/particlePresets.js

export const particlePresets = {
  asta: {
    count: 40,

    colors: [
      "#ef4444",
      "#dc2626",
      "#991b1b",
      "#450a0a",
    ],

    size: {
      min: 2,
      max: 5,
    },

    opacity: {
      min: 0.2,
      max: 0.8,
    },

    movement: {
      x: 80,
      y: 250,
    },

    duration: {
      min: 2,
      max: 4,
    },

    direction: "up",

    glow: true,

    shape: "circle",
  },

  yuno: {
    count: 35,

    colors: [
      "#22c55e",
      "#4ade80",
      "#86efac",
      "#166534",
    ],

    size: {
      min: 2,
      max: 6,
    },

    opacity: {
      min: 0.2,
      max: 0.7,
    },

    movement: {
      x: 180,
      y: 180,
    },

    duration: {
      min: 3,
      max: 6,
    },

    direction: "wind",

    glow: true,

    shape: "leaf",
  },
};
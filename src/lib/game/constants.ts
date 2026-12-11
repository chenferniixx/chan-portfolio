/** Logical resolution — the canvas is scaled to fit its container with CSS. */
export const WIDTH = 960;
export const HEIGHT = 540;

export const COLORS = {
  pink: "#f48fc7",
  blue: "#5aaeff",
  lavender: "#c9a8ff",
  white: "#ffffff",
  panel: "rgba(10, 13, 24, 0.88)",
} as const;

export const TUNING = {
  startLives: 3,
  playerRadius: 14,
  followSmoothing: 14, // higher = snappier ship
  fireInterval: 0.16,
  bulletSpeed: 900,
  invulnerableFor: 1.6,
  killsPerLevel: 10,
  maxDt: 0.033,
} as const;

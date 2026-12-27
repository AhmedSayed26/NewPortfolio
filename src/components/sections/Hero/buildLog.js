// The "Live Build" log: each line prints as the name builds (at progress `at`, 0..1).
export const BUILD_LOG = [
  { at: 0, text: "$ next build --hero" },
  { at: 0.15, text: "▲ compiling Hero.jsx" },
  { at: 0.4, text: "✓ font · Mona Sans 80%" },
  { at: 0.65, text: "✓ glyphs · 10 rendered" },
  { at: 1, text: "✓ ready — open to work" },
];

const CELLS = 14; // cells in the progress bar

/** Text progress bar at p (0..1): "███░░░". */
export const progressBar = (p) => {
  const filled = Math.round(p * CELLS);
  return "█".repeat(filled) + "░".repeat(CELLS - filled);
};

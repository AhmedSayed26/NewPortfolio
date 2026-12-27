// Section tones. When a section takes over, ScrollSpy eases from the current
// palette to the section's one (in OKLab) and writes it as inline token variables on <html>, so every token-based
// colour on the page (background, text, lines, brand) moves together.
// Base palettes mirror the [data-theme] tokens in app/globals.css.

// "Swiss Poster": steel + ink base, signal red accent; cobalt, yellow,
// graphite and signal-red section takeovers (data-tone on sections).
const dark = {
  "--bg": "#0e0f11",
  "--surface": "#18191c",
  "--fg": "#e6e7e9",
  "--muted-fg": "#8f9197",
  "--line": "rgb(230 231 233 / 0.1)",
  "--brand": "#ff4a3d",
  "--brand-ink": "#0e0f11",
  "--brand-text": "#ff4a3d",
};

const light = {
  "--bg": "#e6e7e9",
  "--surface": "#f2f3f4",
  "--fg": "#111214",
  "--muted-fg": "#55575c",
  "--line": "rgb(17 18 20 / 0.12)",
  "--brand": "#c20500",
  "--brand-ink": "#ffffff",
  "--brand-text": "#c20500",
};

const cobalt = {
  "--bg": "#2430d6",
  "--surface": "#2c39e4",
  "--fg": "#ffffff",
  "--muted-fg": "#c8ccf5",
  "--line": "rgb(255 255 255 / 0.18)",
  "--brand": "#ffd400",
  "--brand-ink": "#111214",
  "--brand-text": "#ffd400",
};

const yellow = {
  "--bg": "#ffd400",
  "--surface": "#f5cb00",
  "--fg": "#111214",
  "--muted-fg": "#4d4300",
  "--line": "rgb(17 18 20 / 0.2)",
  "--brand": "#2430d6",
  "--brand-ink": "#ffffff",
  "--brand-text": "#2430d6",
};

const graphite = {
  "--bg": "#24262b",
  "--surface": "#2c2f35",
  "--fg": "#e6e7e9",
  "--muted-fg": "#9ea1a8",
  "--line": "rgb(230 231 233 / 0.12)",
  "--brand": "#ffd400",
  "--brand-ink": "#111214",
  "--brand-text": "#ffd400",
};

const signal = {
  "--bg": "#c20500",
  "--surface": "#b00400",
  "--fg": "#ffffff",
  "--muted-fg": "#ffd9d5",
  "--line": "rgb(255 255 255 / 0.2)",
  "--brand": "#ffe45c",
  "--brand-ink": "#111214",
  "--brand-text": "#ffe45c",
};

const tones = { cobalt, yellow, graphite, signal };
const raw = {
  dark: { base: dark, invert: light, ...tones },
  light: { base: light, invert: dark, ...tones },
};

function parse(color) {
  if (color.startsWith("#")) {
    const n = parseInt(color.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
  return [r, g, b, a];
}

// sRGB 0-255 -> OKLab, so blends stay clean (RGB mixes of saturated tones go muddy).
function toOklab(color) {
  const [r, g, b, alpha] = parse(color);
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    alpha,
  ];
}

// theme -> tone -> token -> [L, a, b, alpha] (OKLab)
const palettes = Object.fromEntries(
  Object.entries(raw).map(([theme, tones]) => [
    theme,
    Object.fromEntries(
      Object.entries(tones).map(([tone, tokens]) => [
        tone,
        Object.fromEntries(Object.entries(tokens).map(([k, v]) => [k, toOklab(v)])),
      ])
    ),
  ])
);

export const TONE_TOKENS = Object.keys(dark);

// Surfaces blend across the whole zone; ink (text, lines, brand) flips in the
// middle of it, so text never fades into a half-way background.
const SURFACES = new Set(["--bg", "--surface"]);
const inkT = (t) => {
  const x = Math.min(1, Math.max(0, (t - 0.35) / 0.3));
  return x * x * (3 - 2 * x);
};

/** OKLab palette ({token: [L, a, b, alpha]}) for a theme + tone. */
export function getPalette(theme, tone) {
  const set = palettes[theme] ?? palettes.dark;
  return set[tone] ?? set.base;
}

/** Palette `a` moved towards `b` by t (0..1); ink flips in the middle. */
export function mixPalettes(a, b, t) {
  const out = {};
  for (const key of TONE_TOKENS) {
    const k = SURFACES.has(key) ? t : inkT(t);
    out[key] = a[key].map((v, i) => v + (b[key][i] - v) * k);
  }
  return out;
}

export function paletteToCss(palette) {
  const out = {};
  for (const key of TONE_TOKENS) {
    const [L, A, B, al] = palette[key];
    out[key] = `oklab(${L.toFixed(4)} ${A.toFixed(4)} ${B.toFixed(4)} / ${al.toFixed(3)})`;
  }
  return out;
}

// ScrollSpy registers its updater; ThemeToggle calls syncTone() right after
// switching theme so the view-transition snapshot already has the new colours.
let updater = null;

export function registerToneUpdater(fn) {
  updater = fn;
  return () => {
    if (updater === fn) updater = null;
  };
}

export function syncTone() {
  updater?.();
}

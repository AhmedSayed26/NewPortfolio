// Theme lives on <html data-theme>. The inline script in app/layout.js sets it
// before first paint; this module reads, writes and subscribes to it.

export const THEME_KEY = "theme";
export const DEFAULT_THEME = "dark";

// Runs inline in <head>: saved choice, else the default (dark), whatever the OS prefers.
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t="${DEFAULT_THEME}"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function getTheme() {
  return document.documentElement.getAttribute("data-theme") || DEFAULT_THEME;
}

export function getServerTheme() {
  return DEFAULT_THEME;
}

export function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}

export function subscribeTheme(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  return () => observer.disconnect();
}

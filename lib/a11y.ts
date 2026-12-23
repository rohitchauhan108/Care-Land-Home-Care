/**
 * Visitor-controlled accessibility settings.
 *
 * Every setting becomes a class (or data attribute) on <html>, and the CSS in
 * globals.css ("Accessibility panel") does the rest:
 *   boolean  key: true        -> .a11y-<key>
 *   contrast "high" | "dark"  -> .a11y-contrast-high / .a11y-contrast-dark
 *   text     -1..3            -> [data-a11y-text="<n>"]
 *
 * Don't give a widget element a class named a11y-<setting key> (e.g. a11y-guide):
 * it would collide with the class put on <html>.
 */
export type Contrast = "default" | "high" | "dark";

export type A11ySettings = {
  text: number;
  contrast: Contrast;
  gray: boolean;
  links: boolean;
  font: boolean;
  spacing: boolean;
  cursor: boolean;
  still: boolean;
  noimg: boolean;
  focus: boolean;
  guide: boolean;
};

export const A11Y_KEY = "careland-a11y";
export const A11Y_EVENT = "careland-a11y-change";
export const TEXT_MIN = -1;
export const TEXT_MAX = 3;
export const TEXT_LABELS: Record<number, string> = { [-1]: "90%", 0: "100%", 1: "115%", 2: "130%", 3: "150%" };

export const A11Y_DEFAULTS: A11ySettings = {
  text: 0,
  contrast: "default",
  gray: false,
  links: false,
  font: false,
  spacing: false,
  cursor: false,
  still: false,
  noimg: false,
  focus: false,
  guide: false,
};

export function loadA11y(): A11ySettings {
  try {
    const saved = JSON.parse(localStorage.getItem(A11Y_KEY) || "null");
    return saved && typeof saved === "object" ? { ...A11Y_DEFAULTS, ...saved } : A11Y_DEFAULTS;
  } catch {
    return A11Y_DEFAULTS;
  }
}

export function saveA11y(s: A11ySettings) {
  try {
    localStorage.setItem(A11Y_KEY, JSON.stringify(s));
  } catch {
    /* private mode / storage full — settings just won't persist */
  }
}

/** Mirror settings onto <html>. Keep in sync with A11Y_INLINE_SCRIPT below. */
export function applyA11y(s: A11ySettings) {
  const html = document.documentElement;
  [...html.classList].filter((c) => c.startsWith("a11y-")).forEach((c) => html.classList.remove(c));
  for (const [key, value] of Object.entries(s)) {
    if (value === true) html.classList.add(`a11y-${key}`);
  }
  if (s.contrast !== "default") html.classList.add(`a11y-contrast-${s.contrast}`);
  if (s.text) html.setAttribute("data-a11y-text", String(s.text));
  else html.removeAttribute("data-a11y-text");
  window.dispatchEvent(new CustomEvent(A11Y_EVENT, { detail: s }));
}

/**
 * Runs synchronously during HTML parsing so saved settings apply before the
 * first paint (no flash of the default look on reload). Same rules as applyA11y.
 */
export const A11Y_INLINE_SCRIPT = `try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(A11Y_KEY)})||"null");if(s&&typeof s==="object"){var h=document.documentElement;for(var k in s){if(s[k]===true)h.classList.add("a11y-"+k)}if(s.contrast&&s.contrast!=="default")h.classList.add("a11y-contrast-"+s.contrast);if(s.text)h.setAttribute("data-a11y-text",String(s.text))}}catch(e){}`;

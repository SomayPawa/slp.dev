// User-selectable accent colour. Sets the CSS variables index.css derives everything from.
export const ACCENTS = {
  green: { a1: "#0f9d74", a2: "#14b88a", a3: "#0b7a5a", rgb: "15, 157, 116" },
  indigo: { a1: "#6366f1", a2: "#818cf8", a3: "#4338ca", rgb: "99, 102, 241" },
  blue: { a1: "#2f80ed", a2: "#56a0f5", a3: "#1c5fb8", rgb: "47, 128, 237" },
  rose: { a1: "#e11d63", a2: "#f43f7f", a3: "#a8134a", rgb: "225, 29, 99" },
  orange: { a1: "#ea6a0a", a2: "#f78a2f", a3: "#b54f06", rgb: "234, 106, 10" },
  violet: { a1: "#8b3fe0", a2: "#a566ee", a3: "#6a28b3", rgb: "139, 63, 224" },
};

const KEY = "accent";

export const getAccent = () => {
  try {
    const saved = localStorage.getItem(KEY);
    return ACCENTS[saved] ? saved : "green";
  } catch {
    return "green";
  }
};

export function applyAccent(name = getAccent()) {
  const a = ACCENTS[name] || ACCENTS.green;
  const s = document.documentElement.style;
  s.setProperty("--a1", a.a1);
  s.setProperty("--a2", a.a2);
  s.setProperty("--a3", a.a3);
  s.setProperty("--a-rgb", a.rgb);
  try {
    localStorage.setItem(KEY, name);
  } catch {
    // ponytail: choice just won't persist if storage is blocked
  }
}

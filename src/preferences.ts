export type ThemeMode = "light" | "dark" | "colorblind";

export const THEME_MODES: ThemeMode[] = ["light", "dark", "colorblind"];

export const TEXT_SCALES = [100, 125, 150, 175, 200];

export const MODE_BACKGROUNDS: Record<ThemeMode, string> = {
  light: "#f5efe3",
  dark: "#0f172a",
  colorblind: "#11161c",
};

export const MODE_KEY = "theme-mode";
export const SCALE_KEY = "text-scale";
export const FONT_KEY = "dyslexic-font";

export const preferencesScript = `(function () {
  try {
    var root = document.documentElement;
    var modes = ${JSON.stringify(THEME_MODES)};
    var backgrounds = ${JSON.stringify(MODE_BACKGROUNDS)};
    var scales = ${JSON.stringify(TEXT_SCALES)};
    var mode = localStorage.getItem("${MODE_KEY}");
    var scale = Number(localStorage.getItem("${SCALE_KEY}"));
    var dyslexic = localStorage.getItem("${FONT_KEY}") === "true";
    if (modes.indexOf(mode) === -1) mode = "dark";
    if (scales.indexOf(scale) !== -1) root.style.fontSize = scale + "%";
    if (mode !== "dark" || dyslexic) {
      root.style.setProperty("--saved-background", backgrounds[mode]);
      root.dataset.pendingPreferences = dyslexic ? "dyslexic" : "standard";
    }
  } catch (error) {}
})();`;

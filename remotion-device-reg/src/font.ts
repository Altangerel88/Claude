import { staticFile, continueRender, delayRender } from "remotion";

// Load Manrope (the exact typeface used in the Figma design) from local
// woff2 files in public/fonts. This avoids any network dependency during
// rendering (fonts.gstatic.com is not reachable from the render browser
// in this environment).

const handle = delayRender("Loading Manrope fonts");

const subsets: Record<string, string> = {
  latin:
    "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  "latin-ext":
    "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
  cyrillic: "U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116",
  "cyrillic-ext":
    "U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F",
};

const weights = [500, 600, 700] as const;

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  let css = "";
  for (const weight of weights) {
    for (const [subset, unicodeRange] of Object.entries(subsets)) {
      const url = staticFile(`fonts/manrope-${subset}-${weight}.woff2`);
      css += `
@font-face {
  font-family: 'Manrope';
  font-style: normal;
  font-weight: ${weight};
  font-display: block;
  src: url('${url}') format('woff2');
  unicode-range: ${unicodeRange};
}`;
    }
  }
  style.textContent = css;
  document.head.appendChild(style);

  // Wait for fonts to actually load, then continue rendering.
  const check = async () => {
    try {
      await Promise.all([
        (document as any).fonts.load("500 16px Manrope"),
        (document as any).fonts.load("600 16px Manrope"),
        (document as any).fonts.load("700 16px Manrope"),
      ]);
    } catch {
      /* noop — still continue */
    }
    continueRender(handle);
  };
  check();
} else {
  continueRender(handle);
}

export const MANROPE = "Manrope, system-ui, sans-serif";

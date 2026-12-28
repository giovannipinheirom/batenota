import localFont from "next/font/local";

/**
 * Gabarito (titles, the letter of the logo), Figtree (text) and JetBrains Mono (code), served by the site itself (no
 * request to Google, at build or in the browser). Variable weight, latin and latin-ext subsets, licensed under
 * the SIL OFL 1.1 (the license files are next to the woff2).
 * next/font only accepts literal values, so the latin-ext unicode-range is written out each time.
 */
const sans = localFont({
  src: "./figtree-latin-wght-normal.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-figtree",
  adjustFontFallback: "Arial",
});

const sansExt = localFont({
  src: "./figtree-latin-ext-wght-normal.woff2",
  weight: "300 900",
  display: "swap",
  variable: "--font-figtree-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

const display = localFont({
  src: "./gabarito-latin-wght-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--font-gabarito",
  adjustFontFallback: "Arial",
});

const displayExt = localFont({
  src: "./gabarito-latin-ext-wght-normal.woff2",
  weight: "400 900",
  display: "swap",
  variable: "--font-gabarito-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

const mono = localFont({
  src: "./jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains",
  preload: false,
  adjustFontFallback: false,
});

const monoExt = localFont({
  src: "./jetbrains-mono-latin-ext-wght-normal.woff2",
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains-ext",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF" }],
});

/** Classes for <html>: `public-fonts` (app/globals.css) puts these families first in the font stacks. */
export const publicFonts = `public-fonts ${sans.variable} ${sansExt.variable} ${display.variable} ${displayExt.variable} ${mono.variable} ${monoExt.variable}`;

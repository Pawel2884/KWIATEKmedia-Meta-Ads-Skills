import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Montserrat (licencja SIL OFL) z plików lokalnych w public/fonts.
// Podzbiór latin-ext zawiera polskie znaki.
export const FONT = "Montserrat KM";

const fontsReady = Promise.all([
  loadFont({
    family: FONT,
    url: staticFile("fonts/montserrat-latin-wght-normal.woff2"),
    weight: "100 900",
    unicodeRange:
      "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  }),
  loadFont({
    family: FONT,
    url: staticFile("fonts/montserrat-latin-ext-wght-normal.woff2"),
    weight: "100 900",
    unicodeRange:
      "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
  }),
]);

fontsReady.catch((err) => {
  console.error("Nie udało się załadować fontu", err);
});

export const COLORS = {
  bg: "#070708",
  orange: "#ff7a1a",
  orangeDeep: "#e2530a",
  orangeSoft: "#ffb066",
  white: "#ffffff",
  gray: "#a9a9b2",
  glass: "#141417",
};

export const ORANGE_GRADIENT = `linear-gradient(135deg, ${COLORS.orangeSoft} 0%, ${COLORS.orange} 45%, ${COLORS.orangeDeep} 100%)`;

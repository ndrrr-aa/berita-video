import { loadFont as loadDisplayFont } from "@remotion/google-fonts/InstrumentSerif";
import { loadFont as loadSansFont } from "@remotion/google-fonts/Inter";
import { loadFont as loadMonoFont } from "@remotion/google-fonts/JetBrainsMono";

const display = loadDisplayFont("normal", { weights: ["400"], subsets: ["latin-ext"] });
const sans = loadSansFont("normal", { weights: ["400", "500", "600"], subsets: ["latin-ext"] });
const mono = loadMonoFont("normal", { weights: ["400", "500"], subsets: ["latin-ext"] });

export const fonts = { display: display.fontFamily, sans: sans.fontFamily, mono: mono.fontFamily };
export const colors = {
  paper: "#F4F0E6",
  paperDeep: "#E8E2D4",
  ink: "#141310",
  inkSoft: "#45403A",
  muted: "#8A8272",
  accent: "#D0342C",
};
export const canvas = { margin: 96, width: 1728, safe: 80 };

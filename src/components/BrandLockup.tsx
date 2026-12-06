import { colors, fonts } from "../theme";

export const BrandLockup = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 22, color: colors.ink }}>
    <span style={{ width: 26, height: 26, backgroundColor: colors.accent, display: "block" }} />
    <span style={{ fontFamily: fonts.display, fontSize: 92, lineHeight: 1 }}>BERITA VIDEO</span>
  </div>
);
import { formatTanggal } from "../article";
import { colors, fonts } from "../theme";

export const Masthead: React.FC<{ date: string }> = ({ date }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontFamily: fonts.mono,
      fontSize: 20,
      color: colors.muted,
      letterSpacing: "0.08em",
    }}
  >
    <span style={{ color: colors.ink, fontWeight: 500 }}>BERITA VIDEO</span>
    <span>{formatTanggal(date)}</span>
  </div>
);

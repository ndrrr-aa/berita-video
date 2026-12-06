import { colors, fonts } from "../theme";

export const KickerChip: React.FC<{ children: string }> = ({ children }) => (
  <div
    style={{
      display: "inline-block",
      backgroundColor: colors.ink,
      color: colors.paper,
      borderRadius: 2,
      padding: "10px 18px 8px",
      fontFamily: fonts.mono,
      fontSize: 20,
      letterSpacing: "0.14em",
      fontWeight: 500,
    }}
  >
    {children.toUpperCase()}
  </div>
);

import { colors } from "../theme";

type Props = { width?: number; color?: string; height?: number };

export const Rule: React.FC<Props> = ({ width = 420, color = colors.accent, height = 10 }) => (
  <div style={{ width, height, backgroundColor: color }} />
);
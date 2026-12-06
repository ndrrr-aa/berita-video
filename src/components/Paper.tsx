import { AbsoluteFill } from "remotion";
import { colors } from "../theme";

export const Paper: React.FC<React.PropsWithChildren> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: colors.paper, color: colors.ink, overflow: "hidden" }}>
    <svg
      width="100%"
      height="100%"
      style={{ position: "absolute", opacity: 0.06, pointerEvents: "none" }}
    >
      <filter id="paper-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="3" seed="17" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paper-grain)" opacity="0.55" />
    </svg>
    {children}
  </AbsoluteFill>
);

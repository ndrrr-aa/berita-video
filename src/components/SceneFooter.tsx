import { interpolate } from "remotion";
import { colors, fonts } from "../theme";

type Props = { source: string; index: string; frame: number };

export const SceneFooter: React.FC<Props> = ({ source, index, frame }) => {
  const opacity = interpolate(frame, [40, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 120,
          width: 1728,
          height: 1,
          backgroundColor: colors.ink,
          opacity: 0.18,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 96,
          bottom: 84,
          width: 1728,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: fonts.mono,
          fontSize: 18,
          color: colors.muted,
        }}
      >
        <span>{source}</span>
        <span style={{ letterSpacing: "0.12em" }}>{index}</span>
      </div>
    </div>
  );
};

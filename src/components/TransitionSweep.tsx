import { interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

type Props = {
  at: number;
  // jarak (frame) sebelum dan sesudah titik potong
  spread?: number;
};

// Lembar kertas meluncur menutupi potongan antar-scene, jadi pergantian
// gambar terasa fisik, bukan cut mati.
export const TransitionSweep: React.FC<Props> = ({ at, spread = 11 }) => {
  const frame = useCurrentFrame();
  if (frame < at - spread || frame > at + spread) return null;

  const p = interpolate(frame, [at - spread, at, at + spread], [0, 0.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const left = interpolate(p, [0, 0.5, 1], [112, -18, -148]);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: -60,
          bottom: -60,
          width: "140%",
          left: `${left}%`,
          backgroundColor: colors.paperDeep,
          borderLeft: `12px solid ${colors.accent}`,
          boxShadow: "0 30px 90px rgba(20,19,16,0.35)",
          transform: `rotate(${interpolate(p, [0, 0.5, 1], [3.2, -1.4, -4])}deg)`,
        }}
      />
    </div>
  );
};

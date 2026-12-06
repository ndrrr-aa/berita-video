import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { BrandLockup } from "../components/BrandLockup";

export const Scene5Outro: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = interpolate(frame, [0, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const button = spring({ frame: frame - 120, fps, config: { damping: 14 } });
  const sweep = interpolate(frame, [210, 240], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        padding: "0 96px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <div style={{ opacity: intro, transform: `translateY(${(1 - intro) * 16}px)` }}>
        <BrandLockup />
      </div>
      <div
        style={{
          marginTop: 42,
          fontFamily: fonts.mono,
          fontSize: 22,
          letterSpacing: "0.2em",
          color: colors.muted,
        }}
      >
        DARI ARTIKEL JADI VIDEO
      </div>
      <div
        style={{
          marginTop: 58,
          width: 1728,
          height: 2,
          backgroundColor: colors.ink,
          transform: `scaleX(${interpolate(frame, [60, 90], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
          transformOrigin: "left",
        }}
      />
      <div style={{ marginTop: 36, fontFamily: fonts.mono, fontSize: 26, color: colors.inkSoft }}>
        {article.source.url}
      </div>
      <div
        style={{
          marginTop: 42,
          display: "inline-block",
          padding: "16px 22px",
          backgroundColor: colors.ink,
          color: colors.paper,
          borderRadius: 4,
          fontFamily: fonts.sans,
          fontSize: 28,
          fontWeight: 600,
          transform: `scale(${Math.max(0, Math.min(1, button))})`,
          transformOrigin: "left",
        }}
      >
        Baca selengkapnya →
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: colors.accent,
          transform: `scaleX(${sweep})`,
          transformOrigin: "left",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          opacity: interpolate(frame, [222, 244], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 132,
            lineHeight: 1,
            color: colors.paper,
            letterSpacing: "-0.02em",
          }}
        >
          Berita Video
        </div>
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 24,
            letterSpacing: "0.18em",
            color: colors.paper,
            opacity: 0.85,
          }}
        >
          {article.source.name}
        </div>
      </div>
    </div>
  );
};

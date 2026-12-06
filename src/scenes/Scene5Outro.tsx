import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { clamp01, rise, springAt, wordIn } from "../components/anim";

export const Scene5Outro: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const brand = springAt(frame, fps, 0, { damping: 17, mass: 0.7 });
  const url = springAt(frame, fps, 30, { damping: 18, mass: 0.7 });
  const cta = springAt(frame, fps, 62, { damping: 12, mass: 0.6, stiffness: 140 });
  const sweep = interpolate(frame, [150, 190], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const glow = 0.5 + 0.5 * Math.sin(frame / 16);

  return (
    <>
      {/* blok merah naik dari bawah menutupi layar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: `${sweep * 100}%`,
          backgroundColor: colors.accent,
        }}
      />

      {/* kartu putih yang tetap terlihat sampai blok merah menutupinya */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 160px",
          opacity: 1 - clamp01((sweep - 0.55) / 0.45),
        }}
      >
        <div
          style={{
            fontFamily: fonts.mono,
            fontSize: 22,
            letterSpacing: "0.2em",
            color: colors.muted,
            ...rise(brand, 14),
          }}
        >
          {article.kicker}
        </div>

        <div
          style={{
            marginTop: 26,
            fontFamily: fonts.display,
            fontSize: 128,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            maxWidth: 1500,
          }}
        >
          {["Baca", "selengkapnya"].map((word, index) => (
            <span
              key={word}
              style={{
                display: "inline-block",
                marginRight: index === 0 ? "0.22em" : 0,
                ...wordIn(
                  springAt(frame, fps, 8 + index * 4, {
                    damping: 16,
                    mass: 0.6,
                    stiffness: 130,
                  }),
                  56,
                ),
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: 40,
            display: "flex",
            alignItems: "center",
            gap: 28,
            ...rise(url, 16),
          }}
        >
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 40,
              color: colors.ink,
              borderBottom: `4px solid ${colors.accent}`,
              paddingBottom: 6,
            }}
          >
            {article.source.url}
          </div>
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 20,
              letterSpacing: "0.16em",
              color: colors.muted,
              opacity: 0.6 + 0.4 * glow,
            }}
          >
            {article.source.name.toUpperCase()}
          </div>
        </div>

        <div
          style={{
            marginTop: 54,
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 16,
            padding: "22px 40px",
            backgroundColor: colors.ink,
            color: colors.paper,
            fontFamily: fonts.sans,
            fontSize: 26,
            fontWeight: 600,
            transform: `scale(${0.9 + 0.1 * clamp01(cta)})`,
            opacity: clamp01(cta),
            transformOrigin: "left center",
          }}
        >
          BACA ARTIKEL
          <span style={{ fontSize: 30 }}>→</span>
        </div>
      </div>

      {/* kartu penutup merah: merek + kanal */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 26,
          opacity: interpolate(frame, [186, 206], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          transform: `translateY(${interpolate(frame, [186, 206], [26, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px)`,
        }}
      >
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 148,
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
            letterSpacing: "0.2em",
            color: colors.paper,
            opacity: 0.86,
          }}
        >
          {article.source.name.toUpperCase()}
        </div>
      </div>
    </>
  );
};

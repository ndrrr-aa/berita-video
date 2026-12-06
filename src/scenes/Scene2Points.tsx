import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { SceneFooter } from "../components/SceneFooter";
import { clamp01, rise, springAt } from "../components/anim";

export const Scene2Points: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const label = springAt(frame, fps, 0, { damping: 18, mass: 0.7 });
  const blink = 0.35 + 0.65 * (0.5 + 0.5 * Math.cos(frame / 7));
  const drift = interpolate(frame, [0, 360], [0, -70], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      {/* garis-garis latar yang bergerak pelan memberi kedalaman */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 150 + i * 300 + drift,
              top: 0,
              bottom: 0,
              width: 1,
              backgroundColor: colors.ink,
              opacity: 0.05,
            }}
          />
        ))}
      </div>

      <div style={{ position: "absolute", inset: 96 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            ...rise(label, 12),
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              backgroundColor: colors.accent,
              opacity: blink,
            }}
          />
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 20,
              letterSpacing: "0.18em",
              color: colors.inkSoft,
            }}
          >
            POIN KUNCI
          </div>
        </div>

        <div style={{ marginTop: 54 }}>
          {article.bullets.map((bullet, index) => {
            const start = 12 + index * 78;
            const enter = springAt(frame, fps, start, {
              damping: 16,
              mass: 0.62,
              stiffness: 120,
            });
            const line = interpolate(frame, [start + 8, start + 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const p = clamp01(enter);

            return (
              <div key={`${bullet}-${index}`} style={{ paddingTop: index === 0 ? 0 : 46 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 52 }}>
                  <div
                    style={{
                      fontFamily: fonts.display,
                      fontSize: 152,
                      lineHeight: 0.78,
                      color: colors.accent,
                      opacity: p,
                      transform: `translateY(${(1 - p) * 34}px)`,
                      minWidth: 170,
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div
                    style={{
                      flex: 1,
                      fontFamily: fonts.sans,
                      fontSize: 44,
                      fontWeight: 500,
                      lineHeight: 1.34,
                      color: colors.ink,
                      opacity: p,
                      transform: `translateY(${(1 - p) * 26}px)`,
                    }}
                  >
                    {bullet}
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 34,
                    height: 2,
                    width: `${line * 100}%`,
                    backgroundColor: colors.ink,
                    opacity: 0.22,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <SceneFooter source={article.source.name} index="02 / 04" frame={frame} />
    </>
  );
};

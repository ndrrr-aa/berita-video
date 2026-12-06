import { interpolate, useCurrentFrame } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { Rule } from "../components/Rule";
import { SceneFooter } from "../components/SceneFooter";

export const Scene2Points: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const jumlah = article.bullets.length;
  const tinggiBaris = jumlah === 3 ? 200 : jumlah === 2 ? 250 : undefined;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 140,
          width: 1728,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: fonts.mono,
          fontSize: 20,
          color: colors.muted,
          letterSpacing: "0.12em",
        }}
      >
        <span>POIN KUNCI</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 96,
          top: 300,
          width: 1728,
          height: 580,
          display: "flex",
          flexDirection: "column",
          justifyContent: jumlah === 1 ? "center" : "flex-start",
        }}
      >
        {article.bullets.map((bullet, i) => {
          const start = 8 + i * 70;
          const progress = interpolate(frame, [start, start + 34], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const line = interpolate(frame, [start + 30, start + 60], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div key={bullet} style={{ height: tinggiBaris }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 32,
                  opacity: progress,
                  transform: `translateX(${(1 - progress) * -36}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: fonts.display,
                    fontSize: 128,
                    color: colors.accent,
                    lineHeight: 0.8,
                    transform: `scale(${0.9 + progress * 0.1})`,
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  style={{
                    paddingTop: 12,
                    width: 1150,
                    fontFamily: fonts.sans,
                    fontSize: 44,
                    fontWeight: 600,
                    lineHeight: 1.28,
                  }}
                >
                  {bullet}
                  <div
                    style={{
                      marginTop: 28,
                      transform: `scaleX(${line})`,
                      transformOrigin: "left",
                      width: 1020,
                    }}
                  >
                    <Rule width={1020} height={3} color={colors.paperDeep} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <SceneFooter source={article.source.name} index="02 / 04" frame={frame} />
    </div>
  );
};

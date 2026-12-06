import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { Rule } from "../components/Rule";
import { SceneFooter } from "../components/SceneFooter";
import { clamp01, rise, springAt, wordIn } from "../components/anim";

export const Scene3Quote: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!article.quote) {
    return (
      <>
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 230,
            width: 1500,
            borderLeft: `6px solid ${colors.accent}`,
            padding: "18px 0 18px 42px",
            fontFamily: fonts.sans,
            fontSize: 52,
            fontWeight: 500,
            lineHeight: 1.35,
            ...rise(springAt(frame, fps, 0, { damping: 18, mass: 0.7 }), 20),
          }}
        >
          {article.summary}
        </div>
        <SceneFooter source={article.source.name} index="03 / 04" frame={frame} />
      </>
    );
  }

  const mark = springAt(frame, fps, 0, { damping: 10, mass: 0.9, stiffness: 90 });
  const attr = springAt(frame, fps, 92, { damping: 17, mass: 0.7 });
  const words = article.quote.text.split(" ");

  return (
    <>
      {/* pita merah miring sebagai latar, bergerak pelan */}
      <div
        style={{
          position: "absolute",
          left: -140,
          top: 700,
          width: 2400,
          height: 260,
          backgroundColor: colors.accent,
          opacity: 0.07,
          transform: `rotate(-6deg) translateX(${interpolate(frame, [0, 300], [-40, 60], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px)`,
        }}
      />

      <div style={{ position: "absolute", inset: 0, padding: "110px 160px" }}>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 320,
            color: colors.accent,
            lineHeight: 0.42,
            opacity: clamp01(mark),
            transform: `scale(${0.55 + 0.45 * clamp01(mark)}) rotate(${(1 - clamp01(mark)) * -8}deg)`,
            transformOrigin: "left top",
          }}
        >
          &quot;
        </div>

        <div
          style={{
            marginTop: 48,
            fontSize: 74,
            lineHeight: 1.22,
            maxWidth: 1560,
            letterSpacing: "-0.02em",
            fontFamily: fonts.display,
          }}
        >
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              style={{
                display: "inline-block",
                marginRight: index === words.length - 1 ? 0 : "0.24em",
                ...wordIn(
                  springAt(frame, fps, 14 + index * 2.6, {
                    damping: 17,
                    mass: 0.55,
                    stiffness: 130,
                  }),
                  40,
                ),
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: 46,
            display: "flex",
            alignItems: "center",
            gap: 22,
            ...rise(attr, 14),
          }}
        >
          <Rule width={60} height={6} />
          <div>
            <div style={{ fontFamily: fonts.sans, fontSize: 34, fontWeight: 600 }}>
              {article.quote.speaker}
            </div>
            <div style={{ fontFamily: fonts.sans, fontSize: 26, color: colors.muted }}>
              {article.quote.role}
            </div>
          </div>
        </div>
      </div>

      <SceneFooter source={article.source.name} index="03 / 04" frame={frame} />
    </>
  );
};

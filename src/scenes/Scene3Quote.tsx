import { interpolate, useCurrentFrame } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { Rule } from "../components/Rule";
import { SceneFooter } from "../components/SceneFooter";
import { WordReveal } from "../components/WordReveal";

export const Scene3Quote: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();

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
          }}
        >
          {article.summary}
        </div>
        <SceneFooter source={article.source.name} index="03 / 04" frame={frame} />
      </>
    );
  }

  return (
    <>
      <div style={{ position: "absolute", inset: 0, padding: "120px 160px" }}>
        <div
          style={{
            fontFamily: fonts.display,
            fontSize: 300,
            color: colors.accent,
            lineHeight: 0.45,
            opacity: interpolate(frame, [0, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `scale(${interpolate(frame, [0, 22], [0.7, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            transformOrigin: "left top",
          }}
        >
          &quot;
        </div>
        <div style={{ marginTop: 55, fontSize: 76, lineHeight: 1.2, maxWidth: 1500 }}>
          <WordReveal text={article.quote.text} frame={frame} start={18} stagger={2} />
        </div>
        <div
          style={{
            marginTop: 45,
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: interpolate(frame, [96, 126], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(frame, [96, 126], [10, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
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

import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { SceneFooter } from "../components/SceneFooter";
import { clamp01, rise, springAt } from "../components/anim";

export const Scene4Media: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reveal = springAt(frame, fps, 0, { damping: 20, mass: 0.9, stiffness: 80 });
  const side = springAt(frame, fps, 26, { damping: 17, mass: 0.7 });
  const p = clamp01(reveal);

  if (!article.image) {
    return (
      <>
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 120,
            width: 1728,
            height: 760,
            backgroundColor: colors.paperDeep,
            display: "flex",
            alignItems: "center",
            padding: 72,
            border: `2px solid ${colors.ink}`,
            ...rise(p, 22),
          }}
        >
          <div
            style={{
              borderLeft: `8px solid ${colors.accent}`,
              paddingLeft: 38,
              fontFamily: fonts.sans,
              fontSize: 46,
              fontWeight: 500,
              lineHeight: 1.4,
              maxWidth: 1500,
            }}
          >
            {article.summary}
          </div>
        </div>
        <SceneFooter source={article.source.name} index="04 / 04" frame={frame} />
      </>
    );
  }

  return (
    <>
      <div style={{ position: "absolute", inset: 0 }}>
        <div
          style={{
            position: "absolute",
            left: 96,
            top: 120,
            width: 1120,
            height: 760,
            overflow: "hidden",
            border: `2px solid ${colors.ink}`,
            clipPath: `inset(${(1 - p) * 100}% 0 0 0)`,
            boxShadow: `24px 24px 0 ${colors.paperDeep}`,
          }}
        >
          <Img
            src={staticFile(article.image)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 240], [1.05, 1.16], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateY(${interpolate(frame, [0, 240], [-10, 14], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          />
        </div>

        <div style={{ position: "absolute", left: 1290, top: 150, width: 530, ...rise(side, 20) }}>
          <div
            style={{
              fontFamily: fonts.mono,
              fontSize: 20,
              color: colors.muted,
              letterSpacing: "0.12em",
            }}
          >
            SUMBER
          </div>
          <div style={{ marginTop: 22, fontFamily: fonts.sans, fontSize: 40, fontWeight: 600 }}>
            {article.source.name}
          </div>
          <div
            style={{
              marginTop: 36,
              fontFamily: fonts.mono,
              fontSize: 18,
              color: colors.muted,
              lineHeight: 1.5,
            }}
          >
            {article.caption}
          </div>
        </div>
      </div>

      <SceneFooter source={article.source.name} index="04 / 04" frame={frame} />
    </>
  );
};

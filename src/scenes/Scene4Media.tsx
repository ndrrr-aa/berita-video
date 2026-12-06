import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { SceneFooter } from "../components/SceneFooter";

export const Scene4Media: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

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
            clipPath: `inset(${(1 - reveal) * 100}% 0 0 0)`,
            opacity: reveal,
          }}
        >
          <Img
            src={staticFile(article.image)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${interpolate(frame, [0, 240], [1.06, 1.14], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}) translateY(${interpolate(frame, [0, 240], [-12, 12], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })}px)`,
            }}
          />
        </div>
        <div style={{ position: "absolute", left: 1290, top: 150, width: 530 }}>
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

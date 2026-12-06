import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { KickerChip } from "../components/KickerChip";
import { Masthead } from "../components/Masthead";
import { Rule } from "../components/Rule";
import { SceneFooter } from "../components/SceneFooter";
import { WordReveal } from "../components/WordReveal";

const ukuranJudul = (length: number): number => {
  if (length <= 42) return 120;
  if (length <= 68) return 100;
  return 88;
};

export const Scene1Headline: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const chip = spring({ frame: frame - 12, fps, config: { damping: 14 } });
  const source = interpolate(frame, [78, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: 96,
          transform: `scale(${interpolate(frame, [0, 180], [1, 1.025], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
        }}
      >
        <div style={{ opacity: intro, transform: `translateY(${(1 - intro) * 8}px)` }}>
          <Masthead date={article.publishedAt} />
        </div>
        <div
          style={{
            marginTop: 82,
            opacity: Math.max(0, Math.min(1, chip)),
            transform: `scale(${0.86 + Math.max(0, Math.min(1, chip)) * 0.14})`,
            transformOrigin: "left center",
          }}
        >
          <KickerChip>{article.kicker}</KickerChip>
        </div>
        <div
          style={{
            marginTop: 34,
            fontSize: ukuranJudul(article.title.length),
            lineHeight: 1.02,
            maxWidth: 1500,
            letterSpacing: "-0.025em",
          }}
        >
          <WordReveal text={article.title} frame={frame} start={26} />
        </div>
        <div style={{ marginTop: 28 }}>
          <Rule
            width={interpolate(frame, [70, 100], [0, 420], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </div>
        <div
          style={{
            marginTop: 42,
            maxWidth: 1180,
            fontFamily: fonts.sans,
            fontSize: 32,
            lineHeight: 1.55,
            color: colors.inkSoft,
            opacity: source,
            transform: `translateY(${(1 - source) * 10}px)`,
          }}
        >
          {article.summary}
        </div>
      </div>
      <SceneFooter source={article.source.name} index="01 / 04" frame={frame} />
    </>
  );
};

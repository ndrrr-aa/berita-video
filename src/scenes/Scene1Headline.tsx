import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Article } from "../article";
import { colors, fonts } from "../theme";
import { KickerChip } from "../components/KickerChip";
import { Masthead } from "../components/Masthead";
import { SceneFooter } from "../components/SceneFooter";
import { clamp01, rise, springAt, wordIn } from "../components/anim";

const ukuranJudul = (length: number): number => {
  if (length <= 42) return 120;
  if (length <= 68) return 100;
  return 88;
};

export const Scene1Headline: React.FC<{ article: Article }> = ({ article }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mast = springAt(frame, fps, 0, { damping: 18, mass: 0.7 });
  const chip = springAt(frame, fps, 6, { damping: 11, mass: 0.5, stiffness: 150 });
  const rule = springAt(frame, fps, 56, { damping: 20, mass: 0.8 });
  const deck = springAt(frame, fps, 88, { damping: 18, mass: 0.7 });

  const words = article.title.split(" ");
  const watermark = interpolate(frame, [0, 180], [24, -36], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          right: -70,
          top: -110,
          fontFamily: fonts.display,
          fontSize: 640,
          lineHeight: 1,
          color: colors.ink,
          opacity: 0.04,
          transform: `translateY(${watermark}px)`,
        }}
      >
        01
      </div>

      <div
        style={{
          position: "absolute",
          inset: 96,
          display: "flex",
          flexDirection: "column",
          transform: `scale(${interpolate(frame, [0, 180], [1, 1.03], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
        }}
      >
        <div style={rise(mast, 18)}>
          <Masthead date={article.publishedAt} />
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            paddingBottom: 40,
          }}
        >
        <div
          style={{
            marginTop: 78,
            transformOrigin: "left center",
            transform: `scale(${1.25 - 0.25 * clamp01(chip)}) rotate(${(1 - clamp01(chip)) * -4}deg)`,
            opacity: clamp01(chip),
          }}
        >
          <KickerChip>{article.kicker}</KickerChip>
        </div>

        <div
          style={{
            marginTop: 30,
            fontSize: ukuranJudul(article.title.length),
            lineHeight: 1.02,
            maxWidth: 1520,
            letterSpacing: "-0.028em",
            fontFamily: fonts.display,
          }}
        >
          {words.map((word, index) => (
            <span
              key={`${word}-${index}`}
              style={{
                display: "inline-block",
                marginRight: index === words.length - 1 ? 0 : "0.22em",
                ...wordIn(
                  springAt(frame, fps, 14 + index * 2.1, {
                    damping: 16,
                    mass: 0.55,
                    stiffness: 135,
                  }),
                  52,
                ),
              }}
            >
              {word}
            </span>
          ))}
        </div>

        <div
          style={{
            marginTop: 26,
            width: clamp01(rule) * 460,
            height: 9,
            backgroundColor: colors.accent,
          }}
        />

        <div
          style={{
            marginTop: 40,
            maxWidth: 1160,
            fontFamily: fonts.sans,
            fontSize: 32,
            lineHeight: 1.55,
            color: colors.inkSoft,
            ...rise(deck, 16),
          }}
        >
          {article.summary}
        </div>
        </div>
      </div>

      <SceneFooter source={article.source.name} index="01 / 04" frame={frame} />
    </>
  );
};
